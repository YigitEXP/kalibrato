import type { VocalRangeClass } from './musicTheory';

export interface SessionRecord {
  id: string;
  dateIso: string;
  exerciseId: string;
  avgAbsCents: number;
  inTuneRatio: number; // 0..1
  strainEvents: number;
  framesScored: number;
  isDemo: boolean;
}

export interface RangeProfile {
  lowMidi: number;
  highMidi: number;
  rangeClass: VocalRangeClass['id'];
  measuredAtIso: string;
}

export interface StoredProgress {
  rangeProfile: RangeProfile | null;
  sessions: SessionRecord[];
}

const STORAGE_KEY = 'vocal_acoustics_progress_v1';

export function loadProgress(): StoredProgress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { rangeProfile: null, sessions: [] };
    const parsed = JSON.parse(raw) as StoredProgress;
    if (!Array.isArray(parsed.sessions)) return { rangeProfile: null, sessions: [] };
    return parsed;
  } catch {
    return { rangeProfile: null, sessions: [] };
  }
}

export function saveProgress(progress: StoredProgress): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Storage quota or private mode - keep running silently in memory
  }
}

export function appendSession(record: SessionRecord): StoredProgress {
  const current = loadProgress();
  const next: StoredProgress = {
    ...current,
    sessions: [record, ...current.sessions].slice(0, 30),
  };
  saveProgress(next);
  return next;
}

export function saveRangeProfile(profile: RangeProfile): StoredProgress {
  const current = loadProgress();
  const next: StoredProgress = {
    ...current,
    rangeProfile: profile,
  };
  saveProgress(next);
  return next;
}

export function clearProgress(): StoredProgress {
  const empty: StoredProgress = { rangeProfile: null, sessions: [] };
  saveProgress(empty);
  return empty;
}
