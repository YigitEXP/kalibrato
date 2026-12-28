export const NOTE_NAMES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'] as const;

export interface NoteInfo {
  midi: number;
  name: string;
  octave: number;
  label: string;
  frequency: number;
}

export interface VocalRangeClass {
  id: 'bass' | 'baritone' | 'tenor' | 'alto' | 'mezzo' | 'soprano' | 'unclassified';
  lowMidi: number;
  highMidi: number;
}

export const VOCAL_RANGE_CLASSES: VocalRangeClass[] = [
  { id: 'bass', lowMidi: 40, highMidi: 64 },       // E2 - E4
  { id: 'baritone', lowMidi: 45, highMidi: 69 },   // A2 - A4
  { id: 'tenor', lowMidi: 48, highMidi: 72 },      // C3 - C5
  { id: 'alto', lowMidi: 53, highMidi: 77 },       // F3 - F5
  { id: 'mezzo', lowMidi: 57, highMidi: 81 },      // A3 - A5
  { id: 'soprano', lowMidi: 60, highMidi: 84 },    // C4 - C6
];

export function midiToFrequency(midi: number, concertA4 = 440): number {
  return concertA4 * Math.pow(2, (midi - 69) / 12);
}

export function frequencyToMidiFloat(freq: number, concertA4 = 440): number {
  return 69 + 12 * Math.log2(freq / concertA4);
}

export function centDeviation(measuredHz: number, targetHz: number): number {
  if (measuredHz <= 0 || targetHz <= 0) return 0;
  return 1200 * Math.log2(measuredHz / targetHz);
}

export function midiToNoteInfo(midi: number, concertA4 = 440): NoteInfo {
  const rounded = Math.round(midi);
  const name = NOTE_NAMES[((rounded % 12) + 12) % 12];
  const octave = Math.floor(rounded / 12) - 1;
  return {
    midi: rounded,
    name,
    octave,
    label: `${name}${octave}`,
    frequency: midiToFrequency(rounded, concertA4),
  };
}

export function frequencyToNearestNote(freq: number, concertA4 = 440): {
  note: NoteInfo;
  cents: number;
} {
  const midiFloat = frequencyToMidiFloat(freq, concertA4);
  const nearestMidi = Math.round(midiFloat);
  const note = midiToNoteInfo(nearestMidi, concertA4);
  const cents = (midiFloat - nearestMidi) * 100;
  return { note, cents };
}

export function classifyVocalRange(lowMidi: number, highMidi: number): VocalRangeClass['id'] {
  if (highMidi - lowMidi < 8) return 'unclassified';
  const center = (lowMidi + highMidi) / 2;
  let best: VocalRangeClass = VOCAL_RANGE_CLASSES[0];
  let bestDist = Infinity;
  for (const vc of VOCAL_RANGE_CLASSES) {
    const vcCenter = (vc.lowMidi + vc.highMidi) / 2;
    const dist = Math.abs(center - vcCenter);
    if (dist < bestDist) {
      bestDist = dist;
      best = vc;
    }
  }
  return best.id;
}

export interface ExerciseStep {
  offsetSemitones: number;
  durationSec: number;
}

export interface ExerciseDef {
  id: 'sustain' | 'major_third' | 'five_tone' | 'octave_glide';
  defaultRootMidi: number;
  bpm: number;
  steps: ExerciseStep[];
  toleranceCents: number;
}

export const EXERCISES: ExerciseDef[] = [
  {
    id: 'sustain',
    defaultRootMidi: 57, // A3
    bpm: 72,
    toleranceCents: 22,
    steps: [
      { offsetSemitones: 0, durationSec: 3.5 },
    ],
  },
  {
    id: 'major_third',
    defaultRootMidi: 55, // G3
    bpm: 80,
    toleranceCents: 28,
    steps: [
      { offsetSemitones: 0, durationSec: 1.4 },
      { offsetSemitones: 4, durationSec: 1.4 },
      { offsetSemitones: 7, durationSec: 1.4 },
      { offsetSemitones: 4, durationSec: 1.4 },
      { offsetSemitones: 0, durationSec: 2.0 },
    ],
  },
  {
    id: 'five_tone',
    defaultRootMidi: 57, // A3
    bpm: 92,
    toleranceCents: 30,
    steps: [
      { offsetSemitones: 0, durationSec: 0.9 },
      { offsetSemitones: 2, durationSec: 0.9 },
      { offsetSemitones: 4, durationSec: 0.9 },
      { offsetSemitones: 5, durationSec: 0.9 },
      { offsetSemitones: 7, durationSec: 1.0 },
      { offsetSemitones: 5, durationSec: 0.9 },
      { offsetSemitones: 4, durationSec: 0.9 },
      { offsetSemitones: 2, durationSec: 0.9 },
      { offsetSemitones: 0, durationSec: 1.5 },
    ],
  },
  {
    id: 'octave_glide',
    defaultRootMidi: 55, // G3
    bpm: 76,
    toleranceCents: 32,
    steps: [
      { offsetSemitones: 0, durationSec: 1.2 },
      { offsetSemitones: 7, durationSec: 1.2 },
      { offsetSemitones: 12, durationSec: 1.8 },
      { offsetSemitones: 7, durationSec: 1.2 },
      { offsetSemitones: 0, durationSec: 1.8 },
    ],
  },
];
