import { useCallback, useEffect, useRef, useState } from 'react';
import {
  Activity,
  AlertTriangle,
  CheckCircle2,
  Mic,
  MicOff,
  Minus,
  Play,
  Plus,
  Radio,
  Square,
  Volume2,
  Waves,
} from 'lucide-react';
import { VocalDspAnalyzer, type AcousticFrame, type AcousticVerdict } from '../audio/dspEngine';
import { openMicrophoneSession, type MicErrorCode, type MicSession } from '../audio/microphoneStream';
import {
  classifyVocalRange,
  EXERCISES,
  frequencyToMidiFloat,
  midiToNoteInfo,
  type ExerciseDef,
} from '../audio/musicTheory';
import { generateDemoVocalFrame, pianoSynth, type DemoPresetId } from '../audio/pianoSynth';
import {
  appendSession,
  saveRangeProfile,
  type SessionRecord,
  type StoredProgress,
} from '../audio/progressStore';
import { useI18n } from '../i18n';
import { CentMeter } from './CentMeter';
import { DeveloperNote } from './DeveloperNote';
import { TelemetryCharts } from './TelemetryCharts';

type StudioMode = 'demo' | 'live' | 'range' | 'exercise';

interface TracePoint {
  cents: number | null;
  verdict: AcousticVerdict;
}

interface StudioStationProps {
  onProgressChange: (next: StoredProgress) => void;
  userId?: string | null;
}

const DEMO_PRESETS: DemoPresetId[] = ['clean', 'flat', 'off_pitch', 'vibrato', 'strain'];

const EMPTY_FRAME: AcousticFrame = {
  timestamp: 0,
  pitchHz: null,
  confidence: 0,
  rms: 0,
  dbfs: -96,
  clippingRatio: 0,
  zcr: 0,
  hnrDb: 0,
  spectralCentroidHz: 0,
  highBandRatio: 0,
  detectedNote: null,
  centsFromNearest: 0,
  centsFromTarget: null,
  stabilityStdCents: 0,
  jitterCents: 0,
  vibratoRateHz: null,
  verdict: 'SILENCE',
  spectrum: new Float32Array(48),
};

export function StudioStation({ onProgressChange, userId }: StudioStationProps) {
  const { t } = useI18n();

  const [mode, setMode] = useState<StudioMode>('demo');
  const [micActive, setMicActive] = useState(false);
  const [micSampleRate, setMicSampleRate] = useState<number | null>(null);
  const [micErrorCode, setMicErrorCode] = useState<MicErrorCode | 'disconnected' | null>(null);
  const [micStatusNotice, setMicStatusNotice] = useState<'sample_rate_changed' | 'silent_input' | null>(null);
  const [demoPreset, setDemoPreset] = useState<DemoPresetId>('flat');
  const [targetMidi, setTargetMidi] = useState<number>(57); // A3
  const [concertA4, setConcertA4] = useState<number>(440);
  const [frame, setFrame] = useState<AcousticFrame>(EMPTY_FRAME);
  const [trace, setTrace] = useState<TracePoint[]>([]);

  // Range test state
  const [rangeScanning, setRangeScanning] = useState(false);
  const [rangeLowMidi, setRangeLowMidi] = useState<number | null>(null);
  const [rangeHighMidi, setRangeHighMidi] = useState<number | null>(null);
  const [rangeStrainRejected, setRangeStrainRejected] = useState(0);
  const [rangeStatusMsg, setRangeStatusMsg] = useState<string | null>(null);

  // Exercise state
  const [selectedExerciseId, setSelectedExerciseId] = useState<ExerciseDef['id']>('sustain');
  const [keyShift, setKeyShift] = useState<number>(0);
  const [exerciseRunning, setExerciseRunning] = useState(false);
  const [exerciseStepIdx, setExerciseStepIdx] = useState(0);
  const [exerciseProgressPct, setExerciseProgressPct] = useState(0);
  const [lastSession, setLastSession] = useState<SessionRecord | null>(null);

  // Audio refs
  const analyzerRef = useRef<VocalDspAnalyzer>(new VocalDspAnalyzer());
  const micSessionRef = useRef<MicSession | null>(null);
  const micBufferRef = useRef<Float32Array<ArrayBuffer>>(new Float32Array(new ArrayBuffer(2048 * 4)));
  const demoPhaseRef = useRef({ phase: 0, time: 0 });
  const rafRef = useRef<number | null>(null);
  const lastUiTickRef = useRef<number>(0);
  const silentSinceRef = useRef<number | null>(null);
  const lastKnownSampleRateRef = useRef<number | null>(null);
  const tabHiddenRef = useRef<boolean>(typeof document !== 'undefined' ? document.hidden : false);

  // Exercise tracking refs
  const exerciseStatsRef = useRef({
    absCentSum: 0,
    inTuneCount: 0,
    strainCount: 0,
    framesScored: 0,
    startTime: 0,
    lastPlayedStep: -1,
    isDemo: true,
  });

  const activeExercise = EXERCISES.find((e) => e.id === selectedExerciseId) ?? EXERCISES[0];
  const currentExerciseTargetMidi =
    mode === 'exercise' && exerciseRunning
      ? activeExercise.defaultRootMidi + keyShift + (activeExercise.steps[exerciseStepIdx]?.offsetSemitones ?? 0)
      : mode === 'exercise'
        ? activeExercise.defaultRootMidi + keyShift
        : targetMidi;

  const activeTolerance = mode === 'exercise' ? activeExercise.toleranceCents : 25;

  const stopMicrophone = useCallback(() => {
    if (micSessionRef.current) {
      micSessionRef.current.stop();
      micSessionRef.current = null;
    }
    silentSinceRef.current = null;
    lastKnownSampleRateRef.current = null;
    setMicActive(false);
    setMicSampleRate(null);
    setMicStatusNotice(null);
  }, []);

  const startMicrophone = useCallback(async () => {
    setMicErrorCode(null);
    setMicStatusNotice(null);
    stopMicrophone();

    const res = await openMicrophoneSession({
      fftSize: 2048,
      onUnexpectedEnd: () => {
        micSessionRef.current = null;
        silentSinceRef.current = null;
        lastKnownSampleRateRef.current = null;
        setMicActive(false);
        setMicSampleRate(null);
        setMicStatusNotice(null);
        setMicErrorCode('disconnected');
      },
      onSampleRateChange: (nextRate) => {
        lastKnownSampleRateRef.current = nextRate;
        analyzerRef.current.resetHistory();
        setMicSampleRate(nextRate);
        setMicStatusNotice('sample_rate_changed');
      },
    });

    if (!res.ok) {
      setMicErrorCode(res.error);
      return;
    }

    micSessionRef.current = res.session;
    lastKnownSampleRateRef.current = res.session.sampleRate;
    silentSinceRef.current = null;
    micBufferRef.current = new Float32Array(new ArrayBuffer(res.session.analyser.fftSize * 4));
    analyzerRef.current.resetHistory();
    setMicSampleRate(res.session.sampleRate);
    setMicActive(true);
    setMode((prev) => (prev === 'demo' ? 'live' : prev));
  }, [stopMicrophone]);

  useEffect(() => {
    return () => {
      stopMicrophone();
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, [stopMicrophone]);

  // Pause heavy 2048 FFT + YIN processing when tab is hidden
  useEffect(() => {
    const onVisibility = () => {
      tabHiddenRef.current = document.hidden;
      if (!document.hidden) {
        analyzerRef.current.resetHistory();
        silentSinceRef.current = null;
        lastUiTickRef.current = 0;
      }
    };
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, []);

  // Keep latest values in refs for the animation loop
  const stateRef = useRef({
    mode,
    micActive,
    demoPreset,
    targetMidi: currentExerciseTargetMidi,
    concertA4,
    toleranceCents: activeTolerance,
    rangeScanning,
    exerciseRunning,
    activeExercise,
    keyShift,
    userId,
  });

  useEffect(() => {
    stateRef.current = {
      mode,
      micActive,
      demoPreset,
      targetMidi: currentExerciseTargetMidi,
      concertA4,
      toleranceCents: activeTolerance,
      rangeScanning,
      exerciseRunning,
      activeExercise,
      keyShift,
      userId,
    };
  }, [
    mode,
    micActive,
    demoPreset,
    currentExerciseTargetMidi,
    concertA4,
    activeTolerance,
    rangeScanning,
    exerciseRunning,
    activeExercise,
    keyShift,
    userId,
  ]);

  // Main DSP processing loop (~20 Hz UI cadence, paused while tab is hidden)
  useEffect(() => {
    const loop = (now: number) => {
      rafRef.current = requestAnimationFrame(loop);
      if (tabHiddenRef.current) return;
      if (now - lastUiTickRef.current < 50) return;
      lastUiTickRef.current = now;

      const s = stateRef.current;
      let samples: Float32Array | null = null;
      let sampleRate = 48000;
      let usingDemo = false;

      if (s.micActive && micSessionRef.current) {
        const { audioCtx, analyser } = micSessionRef.current;
        if (audioCtx.state === 'suspended' || (audioCtx.state as string) === 'interrupted') {
          void audioCtx.resume().catch(() => {});
        }
        const liveRate = audioCtx.sampleRate;
        if (lastKnownSampleRateRef.current !== null && liveRate !== lastKnownSampleRateRef.current) {
          lastKnownSampleRateRef.current = liveRate;
          analyzerRef.current.resetHistory();
          setMicSampleRate(liveRate);
          setMicStatusNotice('sample_rate_changed');
        }
        analyser.getFloatTimeDomainData(micBufferRef.current);
        samples = micBufferRef.current;
        sampleRate = liveRate;
      } else if (s.mode === 'demo' || (s.mode === 'exercise' && !s.micActive && s.exerciseRunning)) {
        usingDemo = true;
        samples = generateDemoVocalFrame(
          s.demoPreset,
          s.targetMidi,
          sampleRate,
          2048,
          demoPhaseRef.current,
          s.concertA4,
        );
      }

      if (!samples) return;

      const measured = analyzerRef.current.analyze(samples, sampleRate, {
        targetMidi: s.mode === 'range' ? null : s.targetMidi,
        concertA4: s.concertA4,
        toleranceCents: s.toleranceCents,
        timestamp: now,
      });

      setFrame(measured);

      // Detect prolonged digital silence on live mic (muted switch or wrong Bluetooth input)
      if (s.micActive) {
        if (measured.dbfs < -70) {
          if (silentSinceRef.current === null) {
            silentSinceRef.current = now;
          } else if (now - silentSinceRef.current >= 4000) {
            setMicStatusNotice((prev) => (prev === 'sample_rate_changed' ? prev : 'silent_input'));
          }
        } else {
          silentSinceRef.current = null;
          setMicStatusNotice((prev) => (prev === 'silent_input' ? null : prev));
        }
      }
      setTrace((prev) => {
        const val =
          measured.verdict === 'SILENCE' || measured.verdict === 'UNVOICED_NOISE'
            ? null
            : measured.centsFromTarget !== null
              ? measured.centsFromTarget
              : measured.centsFromNearest;
        const next = [...prev, { cents: val, verdict: measured.verdict }];
        return next.length > 90 ? next.slice(next.length - 90) : next;
      });

      // Update range scan if active
      if (s.mode === 'range' && s.rangeScanning && s.micActive) {
        if (measured.verdict === 'SHOUTING_STRAIN') {
          setRangeStrainRejected((c) => c + 1);
        } else if (measured.pitchHz && measured.confidence >= 0.78 && measured.hnrDb >= 10) {
          const midiRound = Math.round(frequencyToMidiFloat(measured.pitchHz, s.concertA4));
          if (midiRound >= 36 && midiRound <= 88) {
            setRangeLowMidi((prev) => (prev === null ? midiRound : Math.min(prev, midiRound)));
            setRangeHighMidi((prev) => (prev === null ? midiRound : Math.max(prev, midiRound)));
          }
        }
      }

      // Update exercise playback & scoring if active
      if (s.mode === 'exercise' && s.exerciseRunning) {
        const stats = exerciseStatsRef.current;
        const elapsedSec = (now - stats.startTime) / 1000;
        const totalSec = s.activeExercise.steps.reduce((acc, st) => acc + st.durationSec, 0);

        if (elapsedSec >= totalSec) {
          setExerciseRunning(false);
          setExerciseProgressPct(100);
          const avgAbsCents = stats.framesScored > 0 ? stats.absCentSum / stats.framesScored : 0;
          const inTuneRatio = stats.framesScored > 0 ? stats.inTuneCount / stats.framesScored : 0;
          const record: SessionRecord = {
            id: `${Date.now()}`,
            dateIso: new Date().toISOString(),
            exerciseId: s.activeExercise.id,
            avgAbsCents,
            inTuneRatio,
            strainEvents: stats.strainCount,
            framesScored: stats.framesScored,
            isDemo: usingDemo,
          };
          setLastSession(record);
          const updated = appendSession(record, s.userId);
          onProgressChange(updated);
          return;
        }

        // Find current step
        let acc = 0;
        let stepIdx = 0;
        for (let i = 0; i < s.activeExercise.steps.length; i++) {
          acc += s.activeExercise.steps[i].durationSec;
          if (elapsedSec < acc) {
            stepIdx = i;
            break;
          }
        }

        setExerciseStepIdx(stepIdx);
        setExerciseProgressPct(Math.min(100, (elapsedSec / totalSec) * 100));

        if (stepIdx !== stats.lastPlayedStep) {
          stats.lastPlayedStep = stepIdx;
          const stepMidi =
            s.activeExercise.defaultRootMidi +
            s.keyShift +
            s.activeExercise.steps[stepIdx].offsetSemitones;
          pianoSynth.playNote(stepMidi, s.activeExercise.steps[stepIdx].durationSec * 0.9, 0.18, s.concertA4);
        }

        if (measured.verdict === 'SHOUTING_STRAIN') {
          stats.strainCount++;
        } else if (measured.centsFromTarget !== null && measured.verdict !== 'SILENCE' && measured.verdict !== 'UNVOICED_NOISE') {
          stats.framesScored++;
          stats.absCentSum += Math.abs(measured.centsFromTarget);
          if (measured.verdict === 'IN_TUNE') stats.inTuneCount++;
        }
      }
    };

    rafRef.current = requestAnimationFrame(loop);
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, [onProgressChange]);

  const handleModeSwitch = (nextMode: StudioMode) => {
    setMode(nextMode);
    setExerciseRunning(false);
    setRangeScanning(false);
    setRangeStatusMsg(null);
    analyzerRef.current.resetHistory();
    setTrace([]);
  };

  const handleToggleRangeScan = () => {
    if (!rangeScanning) {
      setRangeLowMidi(null);
      setRangeHighMidi(null);
      setRangeStrainRejected(0);
      setRangeStatusMsg(null);
      setRangeScanning(true);
      if (!micActive) void startMicrophone();
    } else {
      setRangeScanning(false);
      if (rangeLowMidi === null || rangeHighMidi === null || rangeHighMidi - rangeLowMidi < 8) {
        setRangeStatusMsg(t.studio.range.needMoreSamples);
        return;
      }
      const rangeClass = classifyVocalRange(rangeLowMidi, rangeHighMidi);
      const updated = saveRangeProfile({
        lowMidi: rangeLowMidi,
        highMidi: rangeHighMidi,
        rangeClass,
        measuredAtIso: new Date().toISOString(),
      }, userId);
      onProgressChange(updated);
      setRangeStatusMsg(t.studio.range.savedBanner);
    }
  };

  const handleToggleExercise = () => {
    if (exerciseRunning) {
      setExerciseRunning(false);
      setExerciseProgressPct(0);
      return;
    }
    analyzerRef.current.resetHistory();
    setTrace([]);
    setLastSession(null);
    setExerciseStepIdx(0);
    setExerciseProgressPct(0);
    exerciseStatsRef.current = {
      absCentSum: 0,
      inTuneCount: 0,
      strainCount: 0,
      framesScored: 0,
      startTime: performance.now(),
      lastPlayedStep: -1,
      isDemo: !micActive,
    };
    setExerciseRunning(true);
  };

  const targetNoteInfo = midiToNoteInfo(currentExerciseTargetMidi, concertA4);
  const activeCents = frame.centsFromTarget !== null ? frame.centsFromTarget : frame.centsFromNearest;
  const hasVoice = frame.verdict !== 'SILENCE' && frame.verdict !== 'UNVOICED_NOISE';
  const verdictInfo = t.studio.verdicts[frame.verdict];

  const verdictStyle =
    frame.verdict === 'IN_TUNE'
      ? { color: 'var(--status-ok)', bg: 'var(--status-ok-dim)', border: 'rgba(66,168,113,0.4)' }
      : frame.verdict === 'MINOR_DRIFT'
        ? { color: 'var(--status-warn)', bg: 'var(--status-warn-dim)', border: 'rgba(217,155,56,0.4)' }
        : frame.verdict === 'SHOUTING_STRAIN' || frame.verdict === 'OFF_PITCH' || frame.verdict === 'UNSTABLE'
          ? { color: 'var(--status-err)', bg: 'var(--status-err-dim)', border: 'rgba(220,84,84,0.45)' }
          : { color: 'var(--ink-secondary)', bg: 'rgba(255,255,255,0.03)', border: 'var(--border-subtle)' };

  const VerdictIcon =
    frame.verdict === 'IN_TUNE'
      ? CheckCircle2
      : frame.verdict === 'SHOUTING_STRAIN' || frame.verdict === 'OFF_PITCH' || frame.verdict === 'MINOR_DRIFT' || frame.verdict === 'UNSTABLE'
        ? AlertTriangle
        : Activity;

  return (
    <section id="studio" className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <div className="mb-6 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight text-[#ECEAE4] sm:text-3xl">
            {t.studio.sectionTitle}
          </h2>
          <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-[#B4B0A8]">
            {t.studio.sectionSub}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => (micActive ? stopMicrophone() : void startMicrophone())}
            className={`inline-flex min-h-[44px] items-center gap-2 rounded-md border px-4 text-sm font-medium transition-colors cursor-pointer ${
              micActive
                ? 'border-[#DC5454]/60 bg-[#DC5454]/15 text-[#ECEAE4] hover:bg-[#DC5454]/25'
                : 'border-[#D4943A] bg-[#D4943A] text-[#121315] hover:bg-[#E0A14A]'
            }`}
          >
            {micActive ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
            <span>{micActive ? t.studio.stopMic : t.studio.startMic}</span>
          </button>

          <button
            type="button"
            onClick={() => pianoSynth.playNote(currentExerciseTargetMidi, 1.4, 0.24, concertA4)}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-[#373C45] bg-[#1E2125] px-3.5 text-sm font-medium text-[#ECEAE4] hover:border-[#D4943A]/60 cursor-pointer"
          >
            <Volume2 className="h-4 w-4 text-[#D4943A]" />
            <span>{t.studio.playRefTone}</span>
          </button>
          {micActive && micSampleRate && (
            <span className="inline-flex min-h-[36px] items-center gap-1.5 rounded-md border border-[#42A871]/40 bg-[#42A871]/10 px-2.5 font-mono-num text-xs text-[#42A871]">
              <span className="h-2 w-2 rounded-full bg-[#42A871]" />
              <span>
                {t.studio.micLiveBadge} · {(micSampleRate / 1000).toFixed(1)} kHz
              </span>
            </span>
          )}
        </div>
      </div>

      {micErrorCode && (
        <div
          role="alert"
          className="mb-4 rounded-md border border-[#DC5454]/50 bg-[#DC5454]/12 px-4 py-3 text-sm text-[#ECEAE4]"
        >
          <div className="flex items-start gap-2.5">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[#DC5454]" />
            <div className="space-y-1">
              <div className="font-medium">
                {micErrorCode === 'permission_denied'
                  ? t.studio.micErrorDenied
                  : micErrorCode === 'insecure_context'
                    ? t.studio.micErrorInsecure
                    : micErrorCode === 'no_device'
                      ? t.studio.micErrorNoDevice
                      : micErrorCode === 'device_busy'
                        ? t.studio.micErrorBusy
                        : micErrorCode === 'disconnected'
                          ? t.studio.micDisconnected
                          : t.studio.micErrorUnsupported}
              </div>
              {micErrorCode === 'permission_denied' && (
                <p className="text-xs leading-relaxed text-[#ECEAE4]/85">
                  {t.studio.micErrorDeniedHelp}
                </p>
              )}
            </div>
          </div>
        </div>
      )}

      {micActive && micStatusNotice && (
        <div
          role="status"
          className="mb-4 flex items-start gap-2.5 rounded-md border border-[#D99B38]/45 bg-[#D99B38]/10 px-4 py-3 text-xs leading-relaxed text-[#ECEAE4]"
        >
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[#D99B38]" />
          <span>
            {micStatusNotice === 'sample_rate_changed'
              ? t.studio.micSampleRateChanged
              : t.studio.micSilentWarning}
          </span>
        </div>
      )}

      {/* Mode selector bar */}
      <div className="mb-4 flex flex-wrap gap-1.5 border-b border-[#272B31] pb-3">
        {(
          [
            { id: 'demo', label: t.studio.modeDemo, icon: Radio },
            { id: 'live', label: t.studio.modeLive, icon: Mic },
            { id: 'range', label: t.studio.modeRange, icon: Waves },
            { id: 'exercise', label: t.studio.modeExercise, icon: Play },
          ] as const
        ).map(({ id, label, icon: Icon }) => {
          const active = mode === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => handleModeSwitch(id)}
              className={`inline-flex min-h-[44px] items-center gap-2 rounded-md border px-3.5 text-sm font-medium transition-colors cursor-pointer ${
                active
                  ? 'border-[#D4943A]/70 bg-[#D4943A]/14 text-[#ECEAE4]'
                  : 'border-transparent bg-transparent text-[#B4B0A8] hover:bg-[#1E2125] hover:text-[#ECEAE4]'
              }`}
            >
              <Icon className="h-4 w-4" />
              <span>{label}</span>
            </button>
          );
        })}
      </div>

      {/* Main Rack Panel */}
      <div className="rack-panel rounded-xl p-4 sm:p-6">
        {/* Mode-specific controls */}
        {mode === 'demo' && (
          <div className="mb-5 border-b border-[#272B31] pb-4">
            <p className="mb-3 text-xs leading-relaxed text-[#B4B0A8]">{t.studio.demoNote}</p>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-5">
              {DEMO_PRESETS.map((preset) => {
                const selected = demoPreset === preset;
                return (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => {
                      setDemoPreset(preset);
                      analyzerRef.current.resetHistory();
                    }}
                    className={`rounded-md border px-3 py-2.5 text-left transition-colors cursor-pointer ${
                      selected
                        ? preset === 'strain' || preset === 'off_pitch'
                          ? 'border-[#DC5454]/70 bg-[#DC5454]/12 text-[#ECEAE4]'
                          : preset === 'flat'
                            ? 'border-[#D99B38]/70 bg-[#D99B38]/12 text-[#ECEAE4]'
                            : 'border-[#42A871]/70 bg-[#42A871]/12 text-[#ECEAE4]'
                        : 'border-[#272B31] bg-[#141619] text-[#B4B0A8] hover:border-[#373C45] hover:text-[#ECEAE4]'
                    }`}
                  >
                    <div className="text-xs font-semibold">{t.studio.demoPresets[preset]}</div>
                    <div className="mt-0.5 text-[11px] leading-snug text-[#8E8B83]">
                      {t.studio.demoPresetDescs[preset]}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {mode === 'range' && (
          <div className="mb-5 rounded-lg border border-[#272B31] bg-[#141619] p-4">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h3 className="text-sm font-semibold text-[#ECEAE4]">{t.studio.range.title}</h3>
                <p className="mt-1 text-xs leading-relaxed text-[#B4B0A8]">{t.studio.range.desc}</p>
              </div>
              <button
                type="button"
                onClick={handleToggleRangeScan}
                className={`inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-md border px-4 text-sm font-medium cursor-pointer ${
                  rangeScanning
                    ? 'border-[#42A871] bg-[#42A871] text-[#121315]'
                    : 'border-[#D4943A] bg-[#D4943A]/15 text-[#ECEAE4] hover:bg-[#D4943A]/25'
                }`}
              >
                {rangeScanning ? <Square className="h-4 w-4" /> : <Waves className="h-4 w-4" />}
                <span>{rangeScanning ? t.studio.range.stopAndSave : t.studio.range.startScan}</span>
              </button>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
              <div className="acoustic-well rounded p-3">
                <div className="text-[11px] uppercase tracking-wider text-[#8E8B83]">{t.studio.range.lowest}</div>
                <div className="mt-1 font-mono-num text-lg font-semibold text-[#ECEAE4]">
                  {rangeLowMidi !== null ? midiToNoteInfo(rangeLowMidi, concertA4).label : '--'}
                </div>
              </div>
              <div className="acoustic-well rounded p-3">
                <div className="text-[11px] uppercase tracking-wider text-[#8E8B83]">{t.studio.range.highest}</div>
                <div className="mt-1 font-mono-num text-lg font-semibold text-[#ECEAE4]">
                  {rangeHighMidi !== null ? midiToNoteInfo(rangeHighMidi, concertA4).label : '--'}
                </div>
              </div>
              <div className="acoustic-well rounded p-3">
                <div className="text-[11px] uppercase tracking-wider text-[#8E8B83]">{t.studio.range.spanSemitones}</div>
                <div className="mt-1 font-mono-num text-lg font-semibold text-[#ECEAE4]">
                  {rangeLowMidi !== null && rangeHighMidi !== null ? `${rangeHighMidi - rangeLowMidi} st` : '--'}
                </div>
              </div>
              <div className="acoustic-well rounded p-3">
                <div className="text-[11px] uppercase tracking-wider text-[#8E8B83]">
                  {t.studio.range.strainRejectedNote}
                </div>
                <div className="mt-1 font-mono-num text-lg font-semibold text-[#DC5454]">
                  {rangeStrainRejected}
                </div>
              </div>
            </div>
            {rangeStatusMsg && (
              <p className="mt-3 text-xs text-[#D4943A]">{rangeStatusMsg}</p>
            )}
          </div>
        )}

        {mode === 'exercise' && (
          <div className="mb-5 rounded-lg border border-[#272B31] bg-[#141619] p-4">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {EXERCISES.map((ex) => {
                const selected = ex.id === selectedExerciseId;
                return (
                  <button
                    key={ex.id}
                    type="button"
                    disabled={exerciseRunning}
                    onClick={() => setSelectedExerciseId(ex.id)}
                    className={`rounded-md border p-3 text-left transition-colors cursor-pointer disabled:opacity-50 ${
                      selected
                        ? 'border-[#D4943A]/70 bg-[#D4943A]/12 text-[#ECEAE4]'
                        : 'border-[#272B31] bg-[#181A1D] text-[#B4B0A8] hover:border-[#373C45]'
                    }`}
                  >
                    <div className="text-xs font-semibold">{t.studio.exercise.names[ex.id]}</div>
                    <div className="mt-1 text-[11px] leading-snug text-[#8E8B83]">
                      {t.studio.exercise.descs[ex.id]}
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-4">
                <div className="flex items-center gap-2">
                  <span className="text-xs text-[#B4B0A8]">{t.studio.exercise.keyShift}:</span>
                  <button
                    type="button"
                    disabled={exerciseRunning}
                    onClick={() => setKeyShift((s) => Math.max(-12, s - 1))}
                    className="inline-flex h-11 w-11 sm:h-9 sm:w-9 items-center justify-center rounded border border-[#373C45] bg-[#1E2125] text-[#ECEAE4] cursor-pointer disabled:opacity-40"
                    aria-label={t.studio.semitoneDown}
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </button>
                  <span className="font-mono-num min-w-[44px] text-center text-sm font-semibold text-[#ECEAE4]">
                    {keyShift > 0 ? `+${keyShift}` : keyShift} st
                  </span>
                  <button
                    type="button"
                    disabled={exerciseRunning}
                    onClick={() => setKeyShift((s) => Math.min(12, s + 1))}
                    className="inline-flex h-11 w-11 sm:h-9 sm:w-9 items-center justify-center rounded border border-[#373C45] bg-[#1E2125] text-[#ECEAE4] cursor-pointer disabled:opacity-40"
                    aria-label={t.studio.semitoneUp}
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </div>
                <span className="font-mono-num text-xs text-[#8E8B83]">
                  {t.studio.exercise.tolerance}: ±{activeExercise.toleranceCents}c
                </span>
              </div>

              <button
                type="button"
                onClick={handleToggleExercise}
                className={`inline-flex min-h-[44px] items-center gap-2 rounded-md border px-4 text-sm font-medium cursor-pointer ${
                  exerciseRunning
                    ? 'border-[#DC5454] bg-[#DC5454]/15 text-[#ECEAE4]'
                    : 'border-[#D4943A] bg-[#D4943A] text-[#121315]'
                }`}
              >
                {exerciseRunning ? <Square className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                <span>{exerciseRunning ? t.studio.exercise.stopBtn : t.studio.exercise.startBtn}</span>
              </button>
            </div>

            {exerciseRunning && (
              <div className="mt-4">
                <div className="mb-1.5 flex items-center justify-between text-xs text-[#B4B0A8]">
                  <span>
                    {t.studio.exercise.stepLabel} {exerciseStepIdx + 1} / {activeExercise.steps.length}
                  </span>
                  <span className="font-mono-num">{Math.round(exerciseProgressPct)}%</span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded bg-[#0E0F11] border border-[#272B31]">
                  <div
                    className="h-full bg-[#D4943A] transition-[width] duration-75"
                    style={{ width: `${exerciseProgressPct}%` }}
                  />
                </div>
              </div>
            )}

            {lastSession && (
              <div className="mt-4 rounded-md border border-[#373C45] bg-[#181A1D] p-3.5">
                <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#ECEAE4]">
                    {t.studio.exercise.summaryTitle}
                  </span>
                  {lastSession.isDemo && (
                    <span className="text-[11px] text-[#D99B38]">{t.studio.exercise.demoWarning}</span>
                  )}
                </div>
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 font-mono-num">
                  <div>
                    <div className="text-[11px] text-[#8E8B83]">{t.studio.exercise.avgError}</div>
                    <div className="text-base font-semibold text-[#ECEAE4]">{lastSession.avgAbsCents.toFixed(1)} c</div>
                  </div>
                  <div>
                    <div className="text-[11px] text-[#8E8B83]">{t.studio.exercise.inTunePct}</div>
                    <div className="text-base font-semibold text-[#ECEAE4]">{Math.round(lastSession.inTuneRatio * 100)}%</div>
                  </div>
                  <div>
                    <div className="text-[11px] text-[#8E8B83]">{t.studio.exercise.strainCount}</div>
                    <div className={`text-base font-semibold ${lastSession.strainEvents > 0 ? 'text-[#DC5454]' : 'text-[#42A871]'}`}>
                      {lastSession.strainEvents}
                    </div>
                  </div>
                  <div>
                    <div className="text-[11px] text-[#8E8B83]">{t.studio.exercise.scoredFrames}</div>
                    <div className="text-base font-semibold text-[#ECEAE4]">{lastSession.framesScored}</div>
                  </div>
                </div>
                <DeveloperNote compact />
              </div>
            )}
          </div>
        )}

        {/* Top Readout Strip: Detected Note | Target Note | Live Verdict */}
        <div className="mb-4 grid grid-cols-1 gap-3 lg:grid-cols-12">
          <div className="acoustic-well rounded-lg p-4 lg:col-span-3 flex flex-col justify-between">
            <div className="text-[11px] uppercase tracking-wider text-[#8E8B83]">
              {t.studio.detectedNote}
            </div>
            <div className="mt-1 flex items-baseline gap-2.5">
              <span className="font-mono-num text-4xl font-semibold text-[#ECEAE4]">
                {hasVoice && frame.detectedNote ? frame.detectedNote.label : '--'}
              </span>
              <span className="font-mono-num text-sm text-[#B4B0A8]">
                {hasVoice && frame.pitchHz ? `${frame.pitchHz.toFixed(1)} Hz` : ''}
              </span>
            </div>
          </div>

          <div className="acoustic-well rounded-lg p-4 lg:col-span-3 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[11px] uppercase tracking-wider text-[#8E8B83]">
              <span>{t.studio.targetNote}</span>
              <span className="font-mono-num">A4={concertA4}</span>
            </div>
            <div className="mt-1 flex items-center justify-between gap-2">
              <div className="flex items-baseline gap-2">
                <span className="font-mono-num text-3xl font-semibold text-[#D4943A]">
                  {targetNoteInfo.label}
                </span>
                <span className="font-mono-num text-xs text-[#B4B0A8]">
                  {targetNoteInfo.frequency.toFixed(1)} Hz
                </span>
              </div>
              {mode !== 'exercise' && (
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setTargetMidi((m) => Math.max(40, m - 1))}
                    className="inline-flex h-11 w-11 sm:h-9 sm:w-9 items-center justify-center rounded border border-[#373C45] bg-[#1E2125] text-[#ECEAE4] hover:border-[#D4943A] cursor-pointer"
                    aria-label={t.studio.semitoneDown}
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setTargetMidi((m) => Math.min(79, m + 1))}
                    className="inline-flex h-11 w-11 sm:h-9 sm:w-9 items-center justify-center rounded border border-[#373C45] bg-[#1E2125] text-[#ECEAE4] hover:border-[#D4943A] cursor-pointer"
                    aria-label={t.studio.semitoneUp}
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </div>
              )}
            </div>
          </div>

          <div
            className="rounded-lg border p-4 lg:col-span-6 flex items-start gap-3"
            style={{
              backgroundColor: verdictStyle.bg,
              borderColor: verdictStyle.border,
            }}
          >
            <VerdictIcon className="mt-0.5 h-5 w-5 shrink-0" style={{ color: verdictStyle.color }} />
            <div className="min-w-0">
              <div className="text-sm font-semibold" style={{ color: verdictStyle.color }}>
                {verdictInfo.label}
              </div>
              <p className="mt-0.5 text-xs leading-relaxed text-[#ECEAE4]/90">
                {verdictInfo.detail}
              </p>
            </div>
          </div>
        </div>

        {/* Cent Deviation Meter */}
        <div className="mb-4">
          <CentMeter
            cents={hasVoice ? activeCents : null}
            toleranceCents={activeTolerance}
            isActive={hasVoice}
            isStrain={frame.verdict === 'SHOUTING_STRAIN'}
          />
        </div>

        {/* Precision Metrics Grid */}
        <div className="mb-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:grid-cols-8">
          <MetricCell
            label={t.studio.metrics.cents}
            value={hasVoice ? `${activeCents >= 0 ? '+' : ''}${activeCents.toFixed(1)}` : '--'}
            unit="c"
            tone={
              !hasVoice
                ? 'neutral'
                : Math.abs(activeCents) >= 50
                  ? 'err'
                  : Math.abs(activeCents) > activeTolerance
                    ? 'warn'
                    : 'ok'
            }
          />
          <MetricCell
            label={t.studio.metrics.hnr}
            value={hasVoice ? frame.hnrDb.toFixed(1) : '--'}
            unit="dB"
            tone={!hasVoice ? 'neutral' : frame.hnrDb < 12 ? 'err' : frame.hnrDb < 16 ? 'warn' : 'ok'}
          />
          <MetricCell
            label={t.studio.metrics.level}
            value={frame.dbfs > -90 ? frame.dbfs.toFixed(1) : '--'}
            unit="dBFS"
            tone={frame.dbfs > -11.5 ? 'err' : 'neutral'}
          />
          <MetricCell
            label={t.studio.metrics.clipping}
            value={(frame.clippingRatio * 100).toFixed(2)}
            unit="%"
            tone={frame.clippingRatio > 0.005 ? 'err' : 'neutral'}
          />
          <MetricCell
            label={t.studio.metrics.centroid}
            value={hasVoice ? Math.round(frame.spectralCentroidHz).toString() : '--'}
            unit="Hz"
            tone={hasVoice && frame.spectralCentroidHz > 1850 ? 'warn' : 'neutral'}
          />
          <MetricCell
            label={t.studio.metrics.stability}
            value={hasVoice ? frame.stabilityStdCents.toFixed(1) : '--'}
            unit="c"
            tone={hasVoice && frame.stabilityStdCents > 34 ? 'warn' : 'neutral'}
          />
          <MetricCell
            label={t.studio.metrics.vibrato}
            value={frame.vibratoRateHz ? frame.vibratoRateHz.toFixed(1) : '--'}
            unit="Hz"
            tone="neutral"
          />
          <MetricCell
            label={t.studio.metrics.confidence}
            value={hasVoice ? Math.round(frame.confidence * 100).toString() : '--'}
            unit="%"
            tone={hasVoice && frame.confidence < 0.75 ? 'warn' : 'neutral'}
          />
        </div>

        {/* Real-time Trace & FFT Spectrum */}
        <TelemetryCharts
          spectrum={frame.spectrum}
          trace={trace}
          toleranceCents={activeTolerance}
          spectrumTitle={t.studio.spectrumTitle}
          traceTitle={t.studio.traceTitle}
        />

        {/* Reference A4 calibration & privacy bar */}
        <div className="mt-4 flex flex-col gap-3 border-t border-[#272B31] pt-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <label htmlFor="a4-slider" className="text-xs text-[#B4B0A8]">
              {t.studio.referencePitch}
            </label>
            <input
              id="a4-slider"
              type="range"
              min={432}
              max={446}
              step={1}
              value={concertA4}
              onChange={(e) => setConcertA4(Number(e.target.value))}
              className="studio-slider w-28"
            />
            <span className="font-mono-num text-xs text-[#ECEAE4]">{concertA4} Hz</span>
          </div>
          <p className="text-xs text-[#8E8B83]">{t.studio.micHint}</p>
        </div>
      </div>
    </section>
  );
}

function MetricCell({
  label,
  value,
  unit,
  tone,
}: {
  label: string;
  value: string;
  unit: string;
  tone: 'neutral' | 'ok' | 'warn' | 'err';
}) {
  const valueColor =
    tone === 'ok'
      ? '#42A871'
      : tone === 'warn'
        ? '#D99B38'
        : tone === 'err'
          ? '#DC5454'
          : '#ECEAE4';

  return (
    <div className="acoustic-well rounded-md px-3 py-2.5">
      <div className="leading-tight break-words text-[10px] uppercase tracking-wider text-[#8E8B83]">{label}</div>
      <div className="mt-1 flex items-baseline gap-1 font-mono-num">
        <span className="text-base font-semibold" style={{ color: valueColor }}>
          {value}
        </span>
        <span className="text-[11px] text-[#8E8B83]">{unit}</span>
      </div>
    </div>
  );
}
