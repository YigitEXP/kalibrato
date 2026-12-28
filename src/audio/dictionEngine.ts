import type { AcousticFrame } from './dspEngine';

export type DictionVerdict =
  | 'SILENCE'
  | 'RUSHED'
  | 'MONOTONE'
  | 'MUFFLED'
  | 'BALANCED'
  | 'CHOPPY';

export interface DictionFrame {
  timestamp: number;
  syllablesPerMin: number;
  pitchRangeSt: number;
  articulationIndex: number; // 0..100 ratio of consonant definition (high band) vs vowel core
  pauseRatio: number; // 0..1 within rolling window
  longestRunSec: number;
  dbfs: number;
  verdict: DictionVerdict;
}

export interface DictionDrill {
  id: 'pacing' | 'consonants' | 'prosody' | 'twister';
  targetSpmMin: number;
  targetSpmMax: number;
  tr: {
    title: string;
    focus: string;
    text: string;
  };
  en: {
    title: string;
    focus: string;
    text: string;
  };
}

export const DICTION_DRILLS: DictionDrill[] = [
  {
    id: 'pacing',
    targetSpmMin: 185,
    targetSpmMax: 270,
    tr: {
      title: 'Dengeli Nefes ve Tempo',
      focus: 'Noktalama duraklamalarını koruyarak sabit hızda oku.',
      text: 'Sabahın erken saatlerinde pencereyi araladığında serin hava odaya doldu. Acele etmeden derin bir nefes aldı, omuzlarını gevşetti ve söyleyeceği ilk cümleyi zihninde kurdu.',
    },
    en: {
      title: 'Balanced Breath & Pacing',
      focus: 'Keep punctuation pauses crisp and hold a steady syllable rate.',
      text: 'When she opened the window early in the morning, cool air filled the room. Without rushing, she took a calm breath, lowered her shoulders, and shaped the opening sentence clearly.',
    },
  },
  {
    id: 'consonants',
    targetSpmMin: 170,
    targetSpmMax: 260,
    tr: {
      title: 'Ünsüz Netliği ve Boğumlama',
      focus: 'Son heceleri yutmadan özellikle s, ş, t, k ve p seslerini net çıkar.',
      text: 'Şemsipaşa pasajında sesi büzüşesiceler. Kırk kırık küp, kırkının da kulpu kırık kara küp. Keskin bıçak kağıdı takır tukur keserken sessizliği bozdu.',
    },
    en: {
      title: 'Consonant Definition',
      focus: 'Release final t, k, p, and s consonants cleanly without swallowing endings.',
      text: 'Crisp consonants carry meaning across a quiet hall. Six slick slim sycamore saplings stood steadily along the stone steps beside the station.',
    },
  },
  {
    id: 'prosody',
    targetSpmMin: 180,
    targetSpmMax: 265,
    tr: {
      title: 'Tonlama ve Monotonluk Kırma',
      focus: 'Önemli kelimelerde perdeyi hafifçe yükseltip düşür; tekdüze okuma.',
      text: 'Neden bazı sesler birkaç saniye içinde dikkatimizi çekerken diğerleri hemen unutulur? Çünkü anlam yalnızca kelimelerde değil, vurgunun ve sessizliğin dengesindedir.',
    },
    en: {
      title: 'Pitch Variation & Prosody',
      focus: 'Avoid flat monotone reading; lift and land key ideas with natural pitch range.',
      text: 'Why do some voices hold our attention within seconds while others fade away? Because meaning lives not only in the words, but in the contrast between emphasis and pause.',
    },
  },
  {
    id: 'twister',
    targetSpmMin: 200,
    targetSpmMax: 290,
    tr: {
      title: 'Hız Kontrol Tekerlemesi',
      focus: 'Hızlanırken heceleri yuvarlamadan anlaşılırlığı koru.',
      text: 'Bir berber bir berbere gel beraber bir berber dükkanı açalım demiş. Al bu takatukaları takatukacıya takatukalatmaya götür.',
    },
    en: {
      title: 'Articulation Control Drill',
      focus: 'Hold clear separation between syllables as tempo rises.',
      text: 'Red leather, yellow leather. Unique New York, you know you need unique New York. Proper copper coffee pot.',
    },
  },
];

export type DictionDemoPreset = 'balanced' | 'rushed' | 'monotone' | 'muffled';

/**
 * Generates synthetic speech-like telemetry directly feeding the diction analyzer
 * so users can inspect how tempo, monotony, and muffled articulation are flagged.
 */
export function generateDemoDictionMetrics(
  preset: DictionDemoPreset,
  timeSec: number,
): DictionFrame {
  const wobble = Math.sin(timeSec * 1.4) * 0.5 + Math.cos(timeSec * 0.7) * 0.5;

  if (preset === 'balanced') {
    return {
      timestamp: timeSec * 1000,
      syllablesPerMin: Math.round(224 + wobble * 12),
      pitchRangeSt: Number((7.4 + wobble * 0.6).toFixed(1)),
      articulationIndex: Math.round(64 + wobble * 5),
      pauseRatio: Number((0.18 + Math.abs(wobble) * 0.04).toFixed(2)),
      longestRunSec: Number((3.8 + Math.abs(wobble) * 0.5).toFixed(1)),
      dbfs: Number((-19.5 + wobble * 2.1).toFixed(1)),
      verdict: 'BALANCED',
    };
  }
  if (preset === 'rushed') {
    return {
      timestamp: timeSec * 1000,
      syllablesPerMin: Math.round(338 + wobble * 18),
      pitchRangeSt: Number((5.2 + wobble * 0.5).toFixed(1)),
      articulationIndex: Math.round(44 + wobble * 4),
      pauseRatio: Number((0.03 + Math.abs(wobble) * 0.02).toFixed(2)),
      longestRunSec: Number((9.4 + Math.abs(wobble) * 0.9).toFixed(1)),
      dbfs: Number((-15.2 + wobble * 1.8).toFixed(1)),
      verdict: 'RUSHED',
    };
  }
  if (preset === 'monotone') {
    return {
      timestamp: timeSec * 1000,
      syllablesPerMin: Math.round(208 + wobble * 8),
      pitchRangeSt: Number((1.9 + Math.abs(wobble) * 0.3).toFixed(1)),
      articulationIndex: Math.round(58 + wobble * 3),
      pauseRatio: Number((0.16 + Math.abs(wobble) * 0.03).toFixed(2)),
      longestRunSec: Number((4.6 + Math.abs(wobble) * 0.4).toFixed(1)),
      dbfs: Number((-21.0 + wobble * 1.1).toFixed(1)),
      verdict: 'MONOTONE',
    };
  }
  // muffled
  return {
    timestamp: timeSec * 1000,
    syllablesPerMin: Math.round(215 + wobble * 10),
    pitchRangeSt: Number((4.8 + wobble * 0.4).toFixed(1)),
    articulationIndex: Math.round(21 + wobble * 4),
    pauseRatio: Number((0.24 + Math.abs(wobble) * 0.05).toFixed(2)),
    longestRunSec: Number((3.2 + Math.abs(wobble) * 0.4).toFixed(1)),
    dbfs: Number((-26.8 + wobble * 2.0).toFixed(1)),
    verdict: 'MUFFLED',
  };
}

/**
 * Real-time client-side diction / speech acoustics analyzer derived from AcousticFrame data.
 * Tracks syllable onsets, F0 dynamic range (monotony), consonant definition (high-band ratio),
 * and breathing pause ratio over an 8-second rolling window.
 */
export class DictionAnalyzer {
  private readonly windowMs = 8000;
  private readonly onsetTimes: number[] = [];
  private readonly pitchHistory: { t: number; midi: number }[] = [];
  private readonly frameHistory: { t: number; voiced: boolean; artIdx: number }[] = [];
  private lastAboveThreshold = false;
  private lastOnsetTime = 0;
  private runStartTime: number | null = null;
  private longestRunSec = 0;

  public reset(): void {
    this.onsetTimes.length = 0;
    this.pitchHistory.length = 0;
    this.frameHistory.length = 0;
    this.lastAboveThreshold = false;
    this.lastOnsetTime = 0;
    this.runStartTime = null;
    this.longestRunSec = 0;
  }

  public analyzeFromAcoustic(frame: AcousticFrame): DictionFrame {
    const now = frame.timestamp;
    const isSpeaking = frame.dbfs > -38;

    // 1. Syllable nucleus onset detector with 110ms refractory period
    const aboveOnset = frame.dbfs > -31;
    if (aboveOnset && !this.lastAboveThreshold && now - this.lastOnsetTime > 110) {
      this.onsetTimes.push(now);
      this.lastOnsetTime = now;
    }
    this.lastAboveThreshold = aboveOnset;

    // 2. Continuous breath-run tracker
    if (isSpeaking) {
      if (this.runStartTime === null) this.runStartTime = now;
      const runSec = (now - this.runStartTime) / 1000;
      if (runSec > this.longestRunSec) this.longestRunSec = runSec;
    } else {
      this.runStartTime = null;
    }

    // 3. Consonant definition / articulation index from high-band FFT ratio
    const artIdx = Math.max(0, Math.min(100, Math.round(frame.highBandRatio * 240)));

    this.frameHistory.push({ t: now, voiced: isSpeaking, artIdx });
    if (frame.pitchHz && frame.confidence > 0.65) {
      const midi = 69 + 12 * Math.log2(frame.pitchHz / 440);
      this.pitchHistory.push({ t: now, midi });
    }

    // Prune rolling window
    const cutoff = now - this.windowMs;
    while (this.onsetTimes.length > 0 && this.onsetTimes[0] < cutoff) this.onsetTimes.shift();
    while (this.pitchHistory.length > 0 && this.pitchHistory[0].t < cutoff) this.pitchHistory.shift();
    while (this.frameHistory.length > 0 && this.frameHistory[0].t < cutoff) this.frameHistory.shift();

    if (this.frameHistory.length < 4) {
      return {
        timestamp: now,
        syllablesPerMin: 0,
        pitchRangeSt: 0,
        articulationIndex: 0,
        pauseRatio: 1,
        longestRunSec: 0,
        dbfs: frame.dbfs,
        verdict: 'SILENCE',
      };
    }

    const spanSec = Math.max(
      1.0,
      (this.frameHistory[this.frameHistory.length - 1].t - this.frameHistory[0].t) / 1000,
    );
    const syllablesPerMin = Math.round((this.onsetTimes.length / spanSec) * 60);

    const activeFrames = this.frameHistory.filter((f) => f.voiced);
    const pauseRatio = 1 - activeFrames.length / this.frameHistory.length;

    const avgArtIdx =
      activeFrames.length > 0
        ? Math.round(activeFrames.reduce((acc, f) => acc + f.artIdx, 0) / activeFrames.length)
        : 0;

    // Robust pitch dynamic range (10th to 90th percentile to ignore outliers)
    let pitchRangeSt = 0;
    if (this.pitchHistory.length >= 6) {
      const sorted = this.pitchHistory.map((p) => p.midi).sort((a, b) => a - b);
      const p10 = sorted[Math.floor(sorted.length * 0.1)];
      const p90 = sorted[Math.min(sorted.length - 1, Math.floor(sorted.length * 0.9))];
      pitchRangeSt = Number((p90 - p10).toFixed(1));
    }

    let verdict: DictionVerdict;
    if (pauseRatio > 0.78) {
      verdict = 'SILENCE';
    } else if (syllablesPerMin > 305 || (this.longestRunSec > 7.5 && pauseRatio < 0.08)) {
      verdict = 'RUSHED';
    } else if (avgArtIdx < 28 && activeFrames.length >= 8) {
      verdict = 'MUFFLED';
    } else if (this.pitchHistory.length >= 10 && pitchRangeSt < 3.0) {
      verdict = 'MONOTONE';
    } else if (pauseRatio > 0.45 && syllablesPerMin < 140) {
      verdict = 'CHOPPY';
    } else {
      verdict = 'BALANCED';
    }

    return {
      timestamp: now,
      syllablesPerMin,
      pitchRangeSt,
      articulationIndex: avgArtIdx,
      pauseRatio: Number(pauseRatio.toFixed(2)),
      longestRunSec: Number(this.longestRunSec.toFixed(1)),
      dbfs: frame.dbfs,
      verdict,
    };
  }
}
