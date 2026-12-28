import { midiToFrequency } from './musicTheory';

export type DemoPresetId = 'clean' | 'flat' | 'off_pitch' | 'vibrato' | 'strain';

/**
 * Generates mathematically synthesized vocal test buffers that pass directly
 * through the exact same YIN / FFT / HNR DSP pipeline as live microphone audio.
 */
export function generateDemoVocalFrame(
  preset: DemoPresetId,
  targetMidi: number,
  sampleRate: number,
  frameSize: number,
  phaseRef: { phase: number; time: number },
  concertA4 = 440,
): Float32Array {
  const buf = new Float32Array(frameSize);
  const baseFreq = midiToFrequency(targetMidi, concertA4);
  const dt = 1 / sampleRate;

  let phase = phaseRef.phase;
  let t = phaseRef.time;

  for (let i = 0; i < frameSize; i++) {
    let freq = baseFreq;
    let amp = 0.34;
    let noiseLevel = 0.008;
    let harmonicBoost = 0;

    if (preset === 'clean') {
      freq = baseFreq * Math.pow(2, (Math.sin(2 * Math.PI * 1.1 * t) * 3) / 1200);
      amp = 0.36;
      noiseLevel = 0.006;
    } else if (preset === 'flat') {
      // -38 cents flat (audible drift)
      freq = baseFreq * Math.pow(2, (-38 + Math.sin(2 * Math.PI * 2.1 * t) * 6) / 1200);
      amp = 0.31;
      noiseLevel = 0.015;
    } else if (preset === 'off_pitch') {
      // +128 cents sharp (>1 semitone off)
      freq = baseFreq * Math.pow(2, (128 + Math.sin(2 * Math.PI * 3.0 * t) * 18) / 1200);
      amp = 0.35;
      noiseLevel = 0.025;
    } else if (preset === 'vibrato') {
      // Healthy 5.6 Hz vibrato, +/- 26 cents
      freq = baseFreq * Math.pow(2, (Math.sin(2 * Math.PI * 5.6 * t) * 26) / 1200);
      amp = 0.38;
      noiseLevel = 0.009;
    } else if (preset === 'strain') {
      // Shouted, clipped, high harsh upper harmonics, erratic pitch drift + breath noise
      freq = baseFreq * Math.pow(2, (62 + Math.sin(2 * Math.PI * 7.8 * t) * 35) / 1200);
      amp = 1.18;
      noiseLevel = 0.22;
      harmonicBoost = 0.55;
    }

    phase += 2 * Math.PI * freq * dt;
    if (phase > 2 * Math.PI * 1000) phase -= 2 * Math.PI * 1000;

    // Warm vocal harmonic series
    let sample =
      0.62 * Math.sin(phase) +
      0.28 * Math.sin(2 * phase) +
      (0.14 + harmonicBoost * 0.25) * Math.sin(3 * phase) +
      (0.08 + harmonicBoost * 0.35) * Math.sin(4 * phase) +
      (0.04 + harmonicBoost * 0.4) * Math.sin(6 * phase) +
      harmonicBoost * 0.32 * Math.sin(9 * phase);

    // Pseudo-random harmonic breath / turbulence noise
    const noise = (Math.random() * 2 - 1) * noiseLevel;
    sample = sample * amp + noise;

    // Hard clip like an overloaded microphone during shouting
    if (sample > 1) sample = 1;
    if (sample < -1) sample = -1;

    buf[i] = sample;
    t += dt;
  }

  phaseRef.phase = phase;
  phaseRef.time = t;
  return buf;
}

/**
 * Warm studio piano synthesizer built with Web Audio API harmonic oscillators
 * and a dynamic low-pass filter envelope (no harsh square waves).
 */
class StudioPianoSynth {
  private ctx: AudioContext | null = null;

  public ensureContext(): AudioContext {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  public playNote(midi: number, durationSec = 1.2, gainLevel = 0.22, concertA4 = 440): void {
    const ctx = this.ensureContext();
    const now = ctx.currentTime;
    const freq = midiToFrequency(midi, concertA4);

    const master = ctx.createGain();
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(Math.min(4800, freq * 7), now);
    filter.frequency.exponentialRampToValueAtTime(Math.max(420, freq * 2.2), now + durationSec);

    master.gain.setValueAtTime(0.0001, now);
    master.gain.linearRampToValueAtTime(gainLevel, now + 0.015);
    master.gain.exponentialRampToValueAtTime(gainLevel * 0.45, now + 0.16);
    master.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

    const partials: { ratio: number; weight: number; type: OscillatorType }[] = [
      { ratio: 1, weight: 0.72, type: 'triangle' },
      { ratio: 2, weight: 0.22, type: 'sine' },
      { ratio: 3, weight: 0.09, type: 'sine' },
      { ratio: 4, weight: 0.04, type: 'sine' },
    ];

    filter.connect(master);
    master.connect(ctx.destination);

    for (const p of partials) {
      const osc = ctx.createOscillator();
      const oscGain = ctx.createGain();
      osc.type = p.type;
      osc.frequency.setValueAtTime(freq * p.ratio, now);
      oscGain.gain.setValueAtTime(p.weight, now);
      osc.connect(oscGain);
      oscGain.connect(filter);
      osc.start(now);
      osc.stop(now + durationSec + 0.04);
    }
  }

  public playChord(midis: number[], durationSec = 1.6, concertA4 = 440): void {
    const gainPerNote = Math.max(0.08, 0.22 / Math.sqrt(Math.max(1, midis.length)));
    midis.forEach((m) => this.playNote(m, durationSec, gainPerNote, concertA4));
  }
}

export const pianoSynth = new StudioPianoSynth();
