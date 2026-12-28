import { centDeviation, frequencyToNearestNote, midiToNoteInfo, type NoteInfo } from './musicTheory';

export type AcousticVerdict =
  | 'SILENCE'
  | 'UNVOICED_NOISE'
  | 'SHOUTING_STRAIN'
  | 'OFF_PITCH'
  | 'MINOR_DRIFT'
  | 'UNSTABLE'
  | 'IN_TUNE';

export interface AcousticFrame {
  timestamp: number;
  pitchHz: number | null;
  confidence: number; // 0..1 (1 - YIN CMNDF minimum)
  rms: number;
  dbfs: number;
  clippingRatio: number;
  zcr: number;
  hnrDb: number;
  spectralCentroidHz: number;
  highBandRatio: number; // energy above 2200 Hz / total energy
  detectedNote: NoteInfo | null;
  centsFromNearest: number;
  centsFromTarget: number | null;
  stabilityStdCents: number;
  jitterCents: number;
  vibratoRateHz: number | null;
  verdict: AcousticVerdict;
  spectrum: Float32Array; // normalized 0..1 magnitudes for compact visualizer
}

/**
 * Real Cooley-Tukey iterative radix-2 FFT (in-place).
 * Frame length must be a power of 2 (e.g. 1024 or 2048).
 */
function fftRadix2(re: Float32Array, im: Float32Array): void {
  const n = re.length;
  // Bit-reversal permutation
  for (let i = 1, j = 0; i < n; i++) {
    let bit = n >> 1;
    for (; j & bit; bit >>= 1) {
      j ^= bit;
    }
    j ^= bit;
    if (i < j) {
      const tr = re[i];
      re[i] = re[j];
      re[j] = tr;
      const ti = im[i];
      im[i] = im[j];
      im[j] = ti;
    }
  }

  for (let len = 2; len <= n; len <<= 1) {
    const half = len >> 1;
    const angle = (-2 * Math.PI) / len;
    const wLenRe = Math.cos(angle);
    const wLenIm = Math.sin(angle);
    for (let i = 0; i < n; i += len) {
      let wRe = 1;
      let wIm = 0;
      for (let j = 0; j < half; j++) {
        const uRe = re[i + j];
        const uIm = im[i + j];
        const vRe = re[i + j + half] * wRe - im[i + j + half] * wIm;
        const vIm = re[i + j + half] * wIm + im[i + j + half] * wRe;
        re[i + j] = uRe + vRe;
        im[i + j] = uIm + vIm;
        re[i + j + half] = uRe - vRe;
        im[i + j + half] = uIm - vIm;
        const nextWRe = wRe * wLenRe - wIm * wLenIm;
        wIm = wRe * wLenIm + wIm * wLenRe;
        wRe = nextWRe;
      }
    }
  }
}

/**
 * YIN Pitch Estimation with Cumulative Mean Normalized Difference Function (CMNDF)
 * and parabolic interpolation for sub-sample frequency precision.
 * Reference: de Cheveigné & Kawahara (2002), J. Acoust. Soc. Am.
 */
function yinPitchDetect(
  buffer: Float32Array,
  sampleRate: number,
  threshold = 0.14,
  minFreq = 65,   // C2
  maxFreq = 1100, // C6+
): { pitchHz: number | null; confidence: number; periodSamples: number } {
  const halfLen = Math.floor(buffer.length / 2);
  const tauMin = Math.max(2, Math.floor(sampleRate / maxFreq));
  const tauMax = Math.min(halfLen - 1, Math.floor(sampleRate / minFreq));

  if (tauMax <= tauMin) {
    return { pitchHz: null, confidence: 0, periodSamples: 0 };
  }

  const diff = new Float32Array(tauMax + 1);
  const cmndf = new Float32Array(tauMax + 1);
  cmndf[0] = 1;

  // Difference function d(tau)
  for (let tau = 1; tau <= tauMax; tau++) {
    let sum = 0;
    for (let i = 0; i < halfLen; i++) {
      const delta = buffer[i] - buffer[i + tau];
      sum += delta * delta;
    }
    diff[tau] = sum;
  }

  // Cumulative mean normalized difference d'(tau)
  let runningSum = 0;
  for (let tau = 1; tau <= tauMax; tau++) {
    runningSum += diff[tau];
    cmndf[tau] = runningSum > 0 ? (diff[tau] * tau) / runningSum : 1;
  }

  // Absolute threshold: pick first local minimum below threshold
  let tauEstimate = -1;
  for (let tau = tauMin; tau <= tauMax; tau++) {
    if (cmndf[tau] < threshold) {
      while (tau + 1 <= tauMax && cmndf[tau + 1] < cmndf[tau]) {
        tau++;
      }
      tauEstimate = tau;
      break;
    }
  }

  // Fallback to global minimum inside search range for noisy / strained vocals
  let bestVal = 1;
  let globalMinTau = tauMin;
  for (let tau = tauMin; tau <= tauMax; tau++) {
    if (cmndf[tau] < bestVal) {
      bestVal = cmndf[tau];
      globalMinTau = tau;
    }
  }

  if (tauEstimate === -1) {
    if (bestVal < 0.36) {
      tauEstimate = globalMinTau;
    } else {
      return { pitchHz: null, confidence: Math.max(0, 1 - bestVal), periodSamples: 0 };
    }
  }

  // Parabolic interpolation around tauEstimate
  let betterTau = tauEstimate;
  if (tauEstimate > 1 && tauEstimate < tauMax) {
    const s0 = cmndf[tauEstimate - 1];
    const s1 = cmndf[tauEstimate];
    const s2 = cmndf[tauEstimate + 1];
    const denom = 2 * (s0 - 2 * s1 + s2);
    if (Math.abs(denom) > 1e-12) {
      betterTau = tauEstimate + (s0 - s2) / denom;
    }
  }

  const minCmndf = cmndf[tauEstimate];
  const confidence = Math.max(0, Math.min(1, 1 - minCmndf));
  const pitchHz = sampleRate / betterTau;

  if (!Number.isFinite(pitchHz) || pitchHz < minFreq || pitchHz > maxFreq) {
    return { pitchHz: null, confidence: 0, periodSamples: 0 };
  }

  return { pitchHz, confidence, periodSamples: betterTau };
}

/**
 * Normalized autocorrelation peak at estimated pitch period -> HNR (dB).
 */
function estimateHnrDb(buffer: Float32Array, periodSamples: number): number {
  const lag = Math.round(periodSamples);
  if (lag <= 1 || lag >= buffer.length / 2) return 0;

  let num = 0;
  let denA = 0;
  let denB = 0;
  const count = buffer.length - lag;
  for (let i = 0; i < count; i++) {
    const a = buffer[i];
    const b = buffer[i + lag];
    num += a * b;
    denA += a * a;
    denB += b * b;
  }
  const denom = Math.sqrt(denA * denB);
  if (denom < 1e-10) return 0;
  const r = Math.max(0.01, Math.min(0.999, num / denom));
  return 10 * Math.log10(r / (1 - r));
}

export class VocalDspAnalyzer {
  private readonly centHistory: { t: number; cents: number }[] = [];
  private readonly maxHistoryMs = 1100;
  private readonly spectrumBins = 48;

  private reBuf: Float32Array;
  private imBuf: Float32Array;
  private windowBuf: Float32Array;
  private lastFftSize = 0;

  constructor() {
    this.reBuf = new Float32Array(2048);
    this.imBuf = new Float32Array(2048);
    this.windowBuf = new Float32Array(2048);
    this.ensureFftBuffers(2048);
  }

  private ensureFftBuffers(size: number): void {
    if (this.lastFftSize === size) return;
    this.reBuf = new Float32Array(size);
    this.imBuf = new Float32Array(size);
    this.windowBuf = new Float32Array(size);
    for (let i = 0; i < size; i++) {
      this.windowBuf[i] = 0.5 * (1 - Math.cos((2 * Math.PI * i) / (size - 1)));
    }
    this.lastFftSize = size;
  }

  public resetHistory(): void {
    this.centHistory.length = 0;
  }

  public analyze(
    samples: Float32Array,
    sampleRate: number,
    options?: {
      targetMidi?: number | null;
      concertA4?: number;
      toleranceCents?: number;
      timestamp?: number;
    },
  ): AcousticFrame {
    const now = options?.timestamp ?? performance.now();
    const concertA4 = options?.concertA4 ?? 440;
    const toleranceCents = options?.toleranceCents ?? 25;
    const targetMidi = options?.targetMidi ?? null;

    // 1. Time-domain energy, clipping, zero-crossing rate
    let sumSq = 0;
    let clipCount = 0;
    let zcCount = 0;
    for (let i = 0; i < samples.length; i++) {
      const s = samples[i];
      sumSq += s * s;
      if (Math.abs(s) >= 0.96) clipCount++;
      if (i > 0 && ((s >= 0 && samples[i - 1] < 0) || (s < 0 && samples[i - 1] >= 0))) {
        zcCount++;
      }
    }
    const rms = Math.sqrt(sumSq / samples.length);
    const dbfs = rms > 1e-6 ? 20 * Math.log10(rms) : -96;
    const clippingRatio = clipCount / samples.length;
    const zcr = zcCount / samples.length;

    // 2. FFT spectral centroid & high-frequency energy ratio
    const fftSize = samples.length >= 2048 ? 2048 : 1024;
    this.ensureFftBuffers(fftSize);
    for (let i = 0; i < fftSize; i++) {
      this.reBuf[i] = samples[i] * this.windowBuf[i];
      this.imBuf[i] = 0;
    }
    fftRadix2(this.reBuf, this.imBuf);

    const half = fftSize >> 1;
    const binHz = sampleRate / fftSize;
    let weightedSum = 0;
    let magSum = 0;
    let highEnergy = 0;
    let totalEnergy = 0;

    const spectrum = new Float32Array(this.spectrumBins);
    const maxDisplayHz = 4800;
    let maxSpecMag = 1e-6;

    for (let k = 1; k < half; k++) {
      const freq = k * binHz;
      const mag = Math.hypot(this.reBuf[k], this.imBuf[k]);
      const pwr = mag * mag;
      if (freq <= 8000) {
        weightedSum += freq * mag;
        magSum += mag;
        totalEnergy += pwr;
        if (freq >= 2200) highEnergy += pwr;
      }
      if (freq <= maxDisplayHz) {
        const logNorm = Math.log10(1 + (freq / maxDisplayHz) * 9);
        const binIdx = Math.min(this.spectrumBins - 1, Math.floor(logNorm * this.spectrumBins));
        if (mag > spectrum[binIdx]) spectrum[binIdx] = mag;
        if (mag > maxSpecMag) maxSpecMag = mag;
      }
    }

    for (let i = 0; i < this.spectrumBins; i++) {
      // Compress slightly for readable linear meter height
      spectrum[i] = Math.min(1, Math.pow(spectrum[i] / maxSpecMag, 0.7));
    }

    const spectralCentroidHz = magSum > 1e-8 ? weightedSum / magSum : 0;
    const highBandRatio = totalEnergy > 1e-10 ? highEnergy / totalEnergy : 0;

    // 3. Silence gate
    if (dbfs < -46) {
      this.pruneHistory(now);
      return {
        timestamp: now,
        pitchHz: null,
        confidence: 0,
        rms,
        dbfs,
        clippingRatio,
        zcr,
        hnrDb: 0,
        spectralCentroidHz,
        highBandRatio,
        detectedNote: null,
        centsFromNearest: 0,
        centsFromTarget: null,
        stabilityStdCents: 0,
        jitterCents: 0,
        vibratoRateHz: null,
        verdict: 'SILENCE',
        spectrum,
      };
    }

    // 4. Pitch detection (YIN + CMNDF + parabolic interpolation)
    const yin = yinPitchDetect(samples, sampleRate, 0.14);
    const hnrDb = yin.periodSamples > 0 ? estimateHnrDb(samples, yin.periodSamples) : 0;

    if (!yin.pitchHz) {
      this.pruneHistory(now);
      // Shouting / screaming noise with no stable pitch
      const loudNoisy = dbfs > -14 || clippingRatio > 0.008 || (dbfs > -20 && highBandRatio > 0.25);
      return {
        timestamp: now,
        pitchHz: null,
        confidence: yin.confidence,
        rms,
        dbfs,
        clippingRatio,
        zcr,
        hnrDb,
        spectralCentroidHz,
        highBandRatio,
        detectedNote: null,
        centsFromNearest: 0,
        centsFromTarget: null,
        stabilityStdCents: 0,
        jitterCents: 0,
        vibratoRateHz: null,
        verdict: loudNoisy ? 'SHOUTING_STRAIN' : 'UNVOICED_NOISE',
        spectrum,
      };
    }

    const nearest = frequencyToNearestNote(yin.pitchHz, concertA4);
    const centsFromTarget =
      targetMidi !== null
        ? centDeviation(yin.pitchHz, midiToNoteInfo(targetMidi, concertA4).frequency)
        : null;

    // 5. Rolling stability / jitter / vibrato rate
    const trackedCents = centsFromTarget !== null ? centsFromTarget : nearest.cents;
    this.centHistory.push({ t: now, cents: trackedCents });
    this.pruneHistory(now);

    const { stdCents, jitterCents, vibratoRateHz } = this.computeStability();

    // 6. Anti-sycophancy verdict classifier
    const isShouting =
      clippingRatio > 0.005 ||
      (dbfs > -11.5 && (hnrDb < 12 || spectralCentroidHz > 1850)) ||
      (dbfs > -15 && highBandRatio > 0.28 && hnrDb < 13);

    const activeError = Math.abs(centsFromTarget !== null ? centsFromTarget : nearest.cents);
    const isControlledVibrato = vibratoRateHz !== null && vibratoRateHz >= 4.5 && vibratoRateHz <= 7.2 && stdCents <= 45;

    let verdict: AcousticVerdict;
    if (isShouting) {
      verdict = 'SHOUTING_STRAIN';
    } else if (activeError >= 50) {
      verdict = 'OFF_PITCH';
    } else if (stdCents > 34 && !isControlledVibrato && this.centHistory.length >= 6) {
      verdict = 'UNSTABLE';
    } else if (activeError > toleranceCents) {
      verdict = 'MINOR_DRIFT';
    } else {
      verdict = 'IN_TUNE';
    }

    return {
      timestamp: now,
      pitchHz: yin.pitchHz,
      confidence: yin.confidence,
      rms,
      dbfs,
      clippingRatio,
      zcr,
      hnrDb,
      spectralCentroidHz,
      highBandRatio,
      detectedNote: nearest.note,
      centsFromNearest: nearest.cents,
      centsFromTarget,
      stabilityStdCents: stdCents,
      jitterCents,
      vibratoRateHz,
      verdict,
      spectrum,
    };
  }

  private pruneHistory(now: number): void {
    while (this.centHistory.length > 0 && now - this.centHistory[0].t > this.maxHistoryMs) {
      this.centHistory.shift();
    }
  }

  private computeStability(): {
    stdCents: number;
    jitterCents: number;
    vibratoRateHz: number | null;
  } {
    const n = this.centHistory.length;
    if (n < 3) {
      return { stdCents: 0, jitterCents: 0, vibratoRateHz: null };
    }
    let sum = 0;
    for (let i = 0; i < n; i++) sum += this.centHistory[i].cents;
    const mean = sum / n;

    let varSum = 0;
    let jitterSum = 0;
    let crossings = 0;
    for (let i = 0; i < n; i++) {
      const diff = this.centHistory[i].cents - mean;
      varSum += diff * diff;
      if (i > 0) {
        const prevDiff = this.centHistory[i - 1].cents - mean;
        jitterSum += Math.abs(this.centHistory[i].cents - this.centHistory[i - 1].cents);
        if ((diff >= 0 && prevDiff < 0) || (diff < 0 && prevDiff >= 0)) {
          crossings++;
        }
      }
    }

    const stdCents = Math.sqrt(varSum / n);
    const jitterCents = jitterSum / (n - 1);
    const durationSec = (this.centHistory[n - 1].t - this.centHistory[0].t) / 1000;
    const vibratoRateHz =
      durationSec >= 0.45 && stdCents >= 10 && crossings >= 3
        ? crossings / (2 * durationSec)
        : null;

    return { stdCents, jitterCents, vibratoRateHz };
  }
}
