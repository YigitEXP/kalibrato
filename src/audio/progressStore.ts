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

const STORAGE_KEY_BASE = 'vocal_acoustics_progress_v1';

function storageKeyFor(userId?: string | null): string {
  return userId ? `${STORAGE_KEY_BASE}_${userId}` : STORAGE_KEY_BASE;
}

export function loadProgress(userId?: string | null): StoredProgress {
  try {
    const raw = localStorage.getItem(storageKeyFor(userId));
    if (!raw) return { rangeProfile: null, sessions: [] };
    const parsed = JSON.parse(raw) as StoredProgress;
    if (!Array.isArray(parsed.sessions)) return { rangeProfile: null, sessions: [] };
    return parsed;
  } catch {
    return { rangeProfile: null, sessions: [] };
  }
}

export function saveProgress(progress: StoredProgress, userId?: string | null): void {
  try {
    localStorage.setItem(storageKeyFor(userId), JSON.stringify(progress));
  } catch {
    // Storage quota or private mode - keep running silently in memory
  }
}

export function appendSession(record: SessionRecord, userId?: string | null): StoredProgress {
  const current = loadProgress(userId);
  const next: StoredProgress = {
    ...current,
    sessions: [record, ...current.sessions].slice(0, 30),
  };
  saveProgress(next, userId);
  return next;
}

export function saveRangeProfile(profile: RangeProfile, userId?: string | null): StoredProgress {
  const current = loadProgress(userId);
  const next: StoredProgress = {
    ...current,
    rangeProfile: profile,
  };
  saveProgress(next, userId);
  return next;
}

export function clearProgress(userId?: string | null): StoredProgress {
  const empty: StoredProgress = { rangeProfile: null, sessions: [] };
  saveProgress(empty, userId);
  return empty;
}
