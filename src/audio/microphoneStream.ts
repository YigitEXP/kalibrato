export type MicErrorCode =
  | 'insecure_context'
  | 'unsupported'
  | 'permission_denied'
  | 'no_device'
  | 'device_busy'
  | 'unknown';

export interface MicSession {
  stream: MediaStream;
  audioCtx: AudioContext;
  analyser: AnalyserNode;
  sampleRate: number;
  stop: () => void;
}

function getAudioContextConstructor(): typeof AudioContext | null {
  if (typeof window === 'undefined') return null;
  return (
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext ||
    null
  );
}

export function classifyMicError(err: unknown): MicErrorCode {
  const name = err instanceof DOMException || err instanceof Error ? err.name : '';
  if (name === 'NotAllowedError' || name === 'PermissionDeniedError' || name === 'SecurityError') {
    return 'permission_denied';
  }
  if (name === 'NotFoundError' || name === 'DevicesNotFoundError') {
    return 'no_device';
  }
  if (name === 'NotReadableError' || name === 'TrackStartError' || name === 'AbortError') {
    return 'device_busy';
  }
  return 'unknown';
}

/**
 * Cross-browser (Chrome, Firefox, Safari / iOS Safari) raw microphone initializer.
 * - Detects non-HTTPS insecure contexts explicitly before checking mediaDevices
 * - Handles iOS Safari post-permission suspended/interrupted AudioContext state
 * - Falls back to { audio: true } if raw DSP audio constraints are rejected
 * - Monitors track 'ended' events so unplugged mics or revoked permissions never fail silently
 */
export async function openMicrophoneSession(options?: {
  fftSize?: number;
  onUnexpectedEnd?: () => void;
}): Promise<{ ok: true; session: MicSession } | { ok: false; error: MicErrorCode }> {
  if (typeof window === 'undefined') {
    return { ok: false, error: 'unsupported' };
  }

  const isLocalhost =
    window.location.hostname === 'localhost' ||
    window.location.hostname === '127.0.0.1' ||
    window.location.hostname === '[::1]';

  if (!window.isSecureContext && !isLocalhost) {
    return { ok: false, error: 'insecure_context' };
  }

  if (!navigator.mediaDevices || typeof navigator.mediaDevices.getUserMedia !== 'function') {
    return { ok: false, error: 'unsupported' };
  }

  const AudioCtx = getAudioContextConstructor();
  if (!AudioCtx) {
    return { ok: false, error: 'unsupported' };
  }

  let stream: MediaStream;
  try {
    stream = await navigator.mediaDevices.getUserMedia({
      audio: {
        echoCancellation: false,
        noiseSuppression: false,
        autoGainControl: false,
      },
    });
  } catch (err) {
    const name = err instanceof DOMException || err instanceof Error ? err.name : '';
    if (name === 'OverconstrainedError' || name === 'TypeError') {
      try {
        stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      } catch (fallbackErr) {
        return { ok: false, error: classifyMicError(fallbackErr) };
      }
    } else {
      return { ok: false, error: classifyMicError(err) };
    }
  }

  let ctx: AudioContext;
  try {
    ctx = new AudioCtx();
    // Critical for iOS Safari: AudioContext created after async getUserMedia can start suspended
    if (ctx.state === 'suspended' || (ctx.state as string) === 'interrupted') {
      await ctx.resume();
    }
  } catch {
    stream.getTracks().forEach((tr) => tr.stop());
    return { ok: false, error: 'device_busy' };
  }

  const fftSize = options?.fftSize ?? 2048;
  const source = ctx.createMediaStreamSource(stream);
  const analyser = ctx.createAnalyser();
  analyser.fftSize = fftSize;
  analyser.smoothingTimeConstant = 0;
  source.connect(analyser);

  let stopped = false;

  const handleStateChange = () => {
    if (!stopped && (ctx.state === 'suspended' || (ctx.state as string) === 'interrupted')) {
      void ctx.resume().catch(() => {});
    }
  };
  ctx.addEventListener('statechange', handleStateChange);

  const tracks = stream.getAudioTracks();
  const handleTrackEnded = () => {
    if (!stopped) {
      stop();
      options?.onUnexpectedEnd?.();
    }
  };
  tracks.forEach((tr) => tr.addEventListener('ended', handleTrackEnded));

  const stop = () => {
    if (stopped) return;
    stopped = true;
    ctx.removeEventListener('statechange', handleStateChange);
    tracks.forEach((tr) => {
      tr.removeEventListener('ended', handleTrackEnded);
      tr.stop();
    });
    source.disconnect();
    if (ctx.state !== 'closed') {
      void ctx.close().catch(() => {});
    }
  };

  return {
    ok: true,
    session: {
      stream,
      audioCtx: ctx,
      analyser,
      sampleRate: ctx.sampleRate,
      stop,
    },
  };
}
