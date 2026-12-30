import type { AcousticFrame } from './dspEngine';

export type HesitationEventType = 'pause' | 'stall' | 'restart';

export interface HesitationEvent {
  id: string;
  atSec: number;
  durationSec: number;
  type: HesitationEventType;
}

export type FluencyVerdict = 'IDLE' | 'STEADY' | 'HESITANT' | 'RUSHED' | 'MONOTONE';

export interface FluencySnapshot {
  elapsedSec: number;
  dbfs: number;
  estimatedWpm: number;
  pauseCount: number;
  stallCount: number;
  restartCount: number;
  pauseRatioPct: number;
  pitchRangeSt: number;
  digitalSilenceSec: number;
  verdict: FluencyVerdict;
  events: HesitationEvent[];
  isDemo: boolean;
}

export type EnglishDemoPreset = 'steady' | 'hesitant' | 'rushed_flat';

export function formatMmSs(totalSec: number): string {
  const safe = Math.max(0, totalSec);
  const mins = Math.floor(safe / 60);
  const secs = Math.floor(safe % 60);
  const tenths = Math.floor((safe - Math.floor(safe)) * 10);
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}.${tenths}`;
}

export function generateDemoFluencySnapshot(
  preset: EnglishDemoPreset,
  elapsedSec: number,
): FluencySnapshot {
  const wave = Math.sin(elapsedSec * 1.1) * 0.5 + Math.cos(elapsedSec * 0.55) * 0.5;

  if (preset === 'steady') {
    return {
      elapsedSec,
      dbfs: Number((-19.4 + wave * 2.2).toFixed(1)),
      estimatedWpm: Math.round(134 + wave * 6),
      pauseCount: 2,
      stallCount: 0,
      restartCount: 0,
      pauseRatioPct: 18,
      pitchRangeSt: Number((6.4 + wave * 0.5).toFixed(1)),
      digitalSilenceSec: 0,
      verdict: 'STEADY',
      events: [
        { id: 'd-st-1', atSec: 4.2, durationSec: 0.65, type: 'pause' },
        { id: 'd-st-2', atSec: 9.8, durationSec: 0.72, type: 'pause' },
      ],
      isDemo: true,
    };
  }

  if (preset === 'hesitant') {
    return {
      elapsedSec,
      dbfs: Number((-23.8 + wave * 3.1).toFixed(1)),
      estimatedWpm: Math.round(92 + wave * 5),
      pauseCount: 4,
      stallCount: 2,
      restartCount: 2,
      pauseRatioPct: 39,
      pitchRangeSt: Number((4.1 + wave * 0.4).toFixed(1)),
      digitalSilenceSec: 0,
      verdict: 'HESITANT',
      events: [
        { id: 'd-h-1', atSec: 2.4, durationSec: 0.8, type: 'pause' },
        { id: 'd-h-2', atSec: 5.1, durationSec: 0.4, type: 'restart' },
        { id: 'd-h-3', atSec: 7.6, durationSec: 1.75, type: 'stall' },
        { id: 'd-h-4', atSec: 11.2, durationSec: 0.42, type: 'restart' },
        { id: 'd-h-5', atSec: 13.9, durationSec: 1.55, type: 'stall' },
      ],
      isDemo: true,
    };
  }

  return {
    elapsedSec,
    dbfs: Number((-16.2 + wave * 1.6).toFixed(1)),
    estimatedWpm: Math.round(188 + wave * 8),
    pauseCount: 0,
    stallCount: 0,
    restartCount: 1,
    pauseRatioPct: 5,
    pitchRangeSt: Number((2.1 + Math.abs(wave) * 0.3).toFixed(1)),
    digitalSilenceSec: 0,
    verdict: 'RUSHED',
    events: [
      { id: 'd-r-1', atSec: 6.3, durationSec: 0.38, type: 'restart' },
    ],
    isDemo: true,
  };
}

/**
 * Local client-side VAD / RMS / YIN fluency analyzer.
 * Measures:
 * - Pause duration (< -42 dBFS) vs hard digital silence (< -70 dBFS)
 * - Short burst + pause restarts (heuristic for syllable/word repetition)
 * - Estimated words/min from syllable nucleus onsets (~1.55 syllables/word in English)
 * - Pitch contour range (semitones) across voiced frames
 *
 * Explicitly does NOT perform cloud ASR or phoneme-level accent grading.
 */
export class EnglishFluencyAnalyzer {
  private startTimeMs = 0;
  private isSpeaking = false;
  private speechRunStartMs: number | null = null;
  private silenceStartMs: number | null = null;
  private digitalSilenceStartMs: number | null = null;
  private lastBurstDurationMs = 0;
  private lastOnsetMs = 0;
  private onsetAbove = false;
  private voicedFrames = 0;
  private totalFrames = 0;
  private syllableOnsets = 0;
  private pauseCount = 0;
  private stallCount = 0;
  private restartCount = 0;
  private readonly events: HesitationEvent[] = [];
  private readonly pitchMidis: number[] = [];

  public start(nowMs: number): void {
    this.reset();
    this.startTimeMs = nowMs;
  }

  public reset(): void {
    this.startTimeMs = 0;
    this.isSpeaking = false;
    this.speechRunStartMs = null;
    this.silenceStartMs = null;
    this.digitalSilenceStartMs = null;
    this.lastBurstDurationMs = 0;
    this.lastOnsetMs = 0;
    this.onsetAbove = false;
    this.voicedFrames = 0;
    this.totalFrames = 0;
    this.syllableOnsets = 0;
    this.pauseCount = 0;
    this.stallCount = 0;
    this.restartCount = 0;
    this.events.length = 0;
    this.pitchMidis.length = 0;
  }

  public pushFrame(frame: AcousticFrame): FluencySnapshot {
    const now = frame.timestamp;
    if (this.startTimeMs === 0) this.startTimeMs = now;
    const elapsedSec = Math.max(0.1, (now - this.startTimeMs) / 1000);

    this.totalFrames++;

    // Track hard digital silence (< -70 dBFS) separately from speech pauses
    if (frame.dbfs < -70) {
      if (this.digitalSilenceStartMs === null) this.digitalSilenceStartMs = now;
    } else {
      this.digitalSilenceStartMs = null;
    }
    const digitalSilenceSec =
      this.digitalSilenceStartMs !== null ? (now - this.digitalSilenceStartMs) / 1000 : 0;

    // VAD threshold (-42 dBFS) for English speech activity
    const activeSpeech = frame.dbfs > -42;

    if (activeSpeech) {
      this.voicedFrames++;

      // Syllable nucleus onset detector (120 ms refractory window)
      const aboveOnset = frame.dbfs > -33;
      if (aboveOnset && !this.onsetAbove && now - this.lastOnsetMs > 120) {
        this.syllableOnsets++;
        this.lastOnsetMs = now;
      }
      this.onsetAbove = aboveOnset;

      // Record voiced F0 pitch for intonation contour range
      if (frame.pitchHz && frame.confidence >= 0.68) {
        const midi = 69 + 12 * Math.log2(frame.pitchHz / 440);
        if (midi >= 38 && midi <= 84) {
          this.pitchMidis.push(midi);
          if (this.pitchMidis.length > 260) this.pitchMidis.shift();
        }
      }

      // Close previous silence window if one was open
      if (!this.isSpeaking && this.silenceStartMs !== null) {
        const gapMs = now - this.silenceStartMs;
        const atSec = Math.max(0, (this.silenceStartMs - this.startTimeMs) / 1000);
        if (gapMs >= 1400) {
          this.stallCount++;
          this.pauseCount++;
          this.pushEvent({
            id: `ev-${now}-stall`,
            atSec,
            durationSec: Number((gapMs / 1000).toFixed(2)),
            type: 'stall',
          });
        } else if (gapMs >= 550) {
          this.pauseCount++;
          this.pushEvent({
            id: `ev-${now}-pause`,
            atSec,
            durationSec: Number((gapMs / 1000).toFixed(2)),
            type: 'pause',
          });
        } else if (gapMs >= 350 && this.lastBurstDurationMs > 60 && this.lastBurstDurationMs < 460) {
          this.restartCount++;
          this.pushEvent({
            id: `ev-${now}-restart`,
            atSec,
            durationSec: Number((gapMs / 1000).toFixed(2)),
            type: 'restart',
          });
        }
      }

      if (!this.isSpeaking) {
        this.speechRunStartMs = now;
      }
      this.isSpeaking = true;
      this.silenceStartMs = null;
    } else {
      this.onsetAbove = false;
      if (this.isSpeaking) {
        this.lastBurstDurationMs = this.speechRunStartMs !== null ? now - this.speechRunStartMs : 0;
        this.silenceStartMs = now;
        this.isSpeaking = false;
      }
    }

    const pauseRatioPct =
      this.totalFrames > 0
        ? Math.round((1 - this.voicedFrames / this.totalFrames) * 100)
        : 100;

    // English averages ~1.55 syllables per word -> clear approximate WPM estimate
    const estimatedWpm =
      elapsedSec >= 1.2 ? Math.round((this.syllableOnsets / 1.55 / elapsedSec) * 60) : 0;

    // 10th-90th percentile pitch range in semitones
    let pitchRangeSt = 0;
    if (this.pitchMidis.length >= 8) {
      const sorted = [...this.pitchMidis].sort((a, b) => a - b);
      const p10 = sorted[Math.floor(sorted.length * 0.1)];
      const p90 = sorted[Math.min(sorted.length - 1, Math.floor(sorted.length * 0.9))];
      pitchRangeSt = Number((p90 - p10).toFixed(1));
    }

    let verdict: FluencyVerdict = 'IDLE';
    if (this.voicedFrames < 6) {
      verdict = 'IDLE';
    } else if (this.stallCount >= 2 || this.restartCount >= 2 || pauseRatioPct > 42) {
      verdict = 'HESITANT';
    } else if (estimatedWpm > 170 && pauseRatioPct < 10) {
      verdict = 'RUSHED';
    } else if (this.pitchMidis.length >= 12 && pitchRangeSt < 2.8) {
      verdict = 'MONOTONE';
    } else {
      verdict = 'STEADY';
    }

    return {
      elapsedSec,
      dbfs: frame.dbfs,
      estimatedWpm,
      pauseCount: this.pauseCount,
      stallCount: this.stallCount,
      restartCount: this.restartCount,
      pauseRatioPct,
      pitchRangeSt,
      digitalSilenceSec,
      verdict,
      events: [...this.events],
      isDemo: false,
    };
  }

  private pushEvent(event: HesitationEvent): void {
    this.events.unshift(event);
    if (this.events.length > 20) this.events.length = 20;
  }
}
