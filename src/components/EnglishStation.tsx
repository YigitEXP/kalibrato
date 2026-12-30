import { useCallback, useEffect, useRef, useState } from 'react';
import {
  Activity,
  AlertTriangle,
  CheckCircle2,
  Mic,
  MicOff,
  Radio,
  RotateCcw,
} from 'lucide-react';
import { VocalDspAnalyzer } from '../audio/dspEngine';
import {
  EnglishFluencyAnalyzer,
  formatMmSs,
  generateDemoFluencySnapshot,
  type EnglishDemoPreset,
  type FluencySnapshot,
} from '../audio/englishFluencyEngine';
import { openMicrophoneSession, type MicErrorCode, type MicSession } from '../audio/microphoneStream';
import {
  ACCENT_PROFILES,
  CONNECTOR_CARDS,
  CONTEXT_CHECK_QUESTIONS,
  ENGLISH_PASSAGES,
  type AccentTargetId,
} from '../data/englishPrompts';
import { useI18n } from '../i18n';

const DEMO_PRESETS: EnglishDemoPreset[] = ['steady', 'hesitant', 'rushed_flat'];

const EMPTY_FLUENCY: FluencySnapshot = {
  elapsedSec: 0,
  dbfs: -96,
  estimatedWpm: 0,
  pauseCount: 0,
  stallCount: 0,
  restartCount: 0,
  pauseRatioPct: 100,
  pitchRangeSt: 0,
  digitalSilenceSec: 0,
  verdict: 'IDLE',
  events: [],
  isDemo: false,
};

export function EnglishStation() {
  const { t, locale } = useI18n();

  const [accent, setAccent] = useState<AccentTargetId>('en-US');
  const [mode, setMode] = useState<'demo' | 'live'>('demo');
  const [demoPreset, setDemoPreset] = useState<EnglishDemoPreset>('hesitant');
  const [passageId, setPassageId] = useState<string>(ENGLISH_PASSAGES[0].id);
  const [useCustomText, setUseCustomText] = useState(false);
  const [customText, setCustomText] = useState('');

  const [micActive, setMicActive] = useState(false);
  const [micSampleRate, setMicSampleRate] = useState<number | null>(null);
  const [micErrorCode, setMicErrorCode] = useState<MicErrorCode | 'disconnected' | null>(null);
  const [micStatusNotice, setMicStatusNotice] = useState<'sample_rate_changed' | 'silent_input' | null>(null);
  const [snapshot, setSnapshot] = useState<FluencySnapshot>(EMPTY_FLUENCY);

  // Quiz state: questionId -> selectedOptionId
  const [answers, setAnswers] = useState<Record<string, string>>({});

  const vocalRef = useRef(new VocalDspAnalyzer());
  const fluencyRef = useRef(new EnglishFluencyAnalyzer());
  const micSessionRef = useRef<MicSession | null>(null);
  const bufRef = useRef<Float32Array<ArrayBuffer>>(new Float32Array(new ArrayBuffer(2048 * 4)));
  const rafRef = useRef<number | null>(null);
  const lastTickRef = useRef(0);
  const demoStartRef = useRef<number>(performance.now());
  const tabHiddenRef = useRef<boolean>(typeof document !== 'undefined' ? document.hidden : false);
  const stateRef = useRef({ mode, demoPreset, micActive });

  useEffect(() => {
    stateRef.current = { mode, demoPreset, micActive };
  }, [mode, demoPreset, micActive]);

  const stopMic = useCallback(() => {
    if (micSessionRef.current) {
      micSessionRef.current.stop();
      micSessionRef.current = null;
    }
    setMicActive(false);
    setMicSampleRate(null);
    setMicStatusNotice(null);
  }, []);

  const startMic = useCallback(async () => {
    setMicErrorCode(null);
    setMicStatusNotice(null);
    stopMic();

    const res = await openMicrophoneSession({
      fftSize: 2048,
      onUnexpectedEnd: () => {
        micSessionRef.current = null;
        setMicActive(false);
        setMicSampleRate(null);
        setMicStatusNotice(null);
        setMicErrorCode('disconnected');
      },
      onSampleRateChange: (nextRate) => {
        vocalRef.current.resetHistory();
        fluencyRef.current.start(performance.now());
        setMicSampleRate(nextRate);
        setMicStatusNotice('sample_rate_changed');
      },
    });

    if (!res.ok) {
      setMicErrorCode(res.error);
      return;
    }

    micSessionRef.current = res.session;
    bufRef.current = new Float32Array(new ArrayBuffer(res.session.analyser.fftSize * 4));
    vocalRef.current.resetHistory();
    fluencyRef.current.start(performance.now());
    setMicSampleRate(res.session.sampleRate);
    setMicActive(true);
    setMode('live');
  }, [stopMic]);

  // Pause 2048 FFT + YIN processing while tab is hidden
  useEffect(() => {
    const onVisibility = () => {
      tabHiddenRef.current = document.hidden;
      if (!document.hidden) {
        vocalRef.current.resetHistory();
        lastTickRef.current = 0;
      }
    };
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      document.removeEventListener('visibilitychange', onVisibility);
      stopMic();
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, [stopMic]);

  useEffect(() => {
    const loop = (now: number) => {
      rafRef.current = requestAnimationFrame(loop);
      if (tabHiddenRef.current) return;
      if (now - lastTickRef.current < 100) return;
      lastTickRef.current = now;

      const s = stateRef.current;
      if (s.micActive && micSessionRef.current) {
        const { audioCtx, analyser } = micSessionRef.current;
        if (audioCtx.state === 'suspended' || (audioCtx.state as string) === 'interrupted') {
          void audioCtx.resume().catch(() => {});
        }
        analyser.getFloatTimeDomainData(bufRef.current);
        const acoustic = vocalRef.current.analyze(bufRef.current, audioCtx.sampleRate, {
          timestamp: now,
        });
        const nextSnap = fluencyRef.current.pushFrame(acoustic);
        if (nextSnap.digitalSilenceSec >= 4) {
          setMicStatusNotice((prev) => (prev === 'sample_rate_changed' ? prev : 'silent_input'));
        } else {
          setMicStatusNotice((prev) => (prev === 'silent_input' ? null : prev));
        }
        setSnapshot(nextSnap);
      } else if (s.mode === 'demo') {
        const elapsed = (now - demoStartRef.current) / 1000;
        setSnapshot(generateDemoFluencySnapshot(s.demoPreset, elapsed));
      }
    };

    rafRef.current = requestAnimationFrame(loop);
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const accentProfile = ACCENT_PROFILES[accent];
  const activePassage = ENGLISH_PASSAGES.find((p) => p.id === passageId) ?? ENGLISH_PASSAGES[0];
  const verdictInfo = t.english.verdicts[snapshot.verdict];

  const verdictStyle =
    snapshot.verdict === 'STEADY'
      ? { color: 'var(--status-ok)', bg: 'var(--status-ok-dim)', border: 'rgba(66,168,113,0.4)' }
      : snapshot.verdict === 'MONOTONE'
        ? { color: 'var(--status-warn)', bg: 'var(--status-warn-dim)', border: 'rgba(217,155,56,0.4)' }
        : snapshot.verdict === 'HESITANT' || snapshot.verdict === 'RUSHED'
          ? { color: 'var(--status-err)', bg: 'var(--status-err-dim)', border: 'rgba(220,84,84,0.45)' }
          : { color: 'var(--ink-secondary)', bg: 'rgba(255,255,255,0.03)', border: 'var(--border-subtle)' };

  const VerdictIcon =
    snapshot.verdict === 'STEADY'
      ? CheckCircle2
      : snapshot.verdict === 'IDLE'
        ? Activity
        : AlertTriangle;

  const displayedText =
    useCustomText && customText.trim().length > 0 ? customText.trim() : activePassage.text;

  const chartAria =
    locale === 'tr'
      ? 'İngilizce konuşma akışında duraksama ve konuşma blokları şeması'
      : 'Schematic of speech bursts and pause windows in English reading flow';

  return (
    <div className="rack-panel rounded-xl p-4 sm:p-6">
      {/* Header */}
      <div className="mb-5 flex flex-col gap-3 border-b border-[#272B31] pb-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h3 className="text-lg font-semibold text-[#ECEAE4]">{t.english.title}</h3>
          <p className="mt-1 max-w-2xl text-xs leading-relaxed text-[#B4B0A8]">
            {t.english.subtitle}
          </p>
          <div className="mt-2.5 flex flex-wrap gap-2">
            <span className="inline-flex items-center rounded border border-[#42A871]/40 bg-[#42A871]/10 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider text-[#42A871]">
              {t.english.scopeLocalBadge}
            </span>
            <span className="inline-flex items-center rounded border border-[#D99B38]/40 bg-[#D99B38]/10 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider text-[#D99B38]">
              {t.english.scopeApproxBadge}
            </span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => (micActive ? stopMic() : void startMic())}
            className={`inline-flex min-h-[44px] items-center gap-2 rounded-md border px-4 text-sm font-medium cursor-pointer ${
              micActive
                ? 'border-[#DC5454]/60 bg-[#DC5454]/15 text-[#ECEAE4]'
                : 'border-[#D4943A] bg-[#D4943A] text-[#121315]'
            }`}
          >
            {micActive ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
            <span>{micActive ? t.studio.stopMic : t.studio.startMic}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              vocalRef.current.resetHistory();
              fluencyRef.current.reset();
              demoStartRef.current = performance.now();
              setSnapshot(EMPTY_FLUENCY);
            }}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-md border border-[#373C45] bg-[#1E2125] px-3.5 text-xs font-medium text-[#B4B0A8] hover:text-[#ECEAE4] cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>{t.english.resetBtn}</span>
          </button>

          {micActive && micSampleRate && (
            <span className="inline-flex min-h-[36px] items-center gap-1.5 rounded-md border border-[#42A871]/40 bg-[#42A871]/10 px-2.5 font-mono-num text-xs text-[#42A871]">
              <span className="h-2 w-2 rounded-full bg-[#42A871]" />
              <span>
                {t.studio.micLiveBadge} · {(micSampleRate / 1000).toFixed(1)}{' '}
                <span className="normal-case">kHz</span>
              </span>
            </span>
          )}
        </div>
      </div>

      {/* Honest scope disclosure */}
      <p className="mb-4 rounded-md border border-[#272B31] bg-[#141619] px-3.5 py-2.5 text-xs leading-relaxed text-[#B4B0A8]">
        {t.english.scopeDisclosure}
      </p>

      {/* Mic errors & status notices */}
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

      {/* Source switcher */}
      <div className="mb-4 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => {
            stopMic();
            setMode('demo');
            demoStartRef.current = performance.now();
          }}
          className={`inline-flex min-h-[44px] items-center gap-1.5 rounded border px-3.5 text-xs font-medium cursor-pointer ${
            mode === 'demo' && !micActive
              ? 'border-[#D4943A]/70 bg-[#D4943A]/14 text-[#ECEAE4]'
              : 'border-[#272B31] text-[#B4B0A8] hover:text-[#ECEAE4]'
          }`}
        >
          <Radio className="h-3.5 w-3.5" />
          <span>{t.english.demoMode}</span>
        </button>
        <button
          type="button"
          onClick={() => {
            setMode('live');
            if (!micActive) void startMic();
          }}
          className={`inline-flex min-h-[44px] items-center gap-1.5 rounded border px-3.5 text-xs font-medium cursor-pointer ${
            micActive
              ? 'border-[#42A871]/70 bg-[#42A871]/14 text-[#ECEAE4]'
              : 'border-[#272B31] text-[#B4B0A8] hover:text-[#ECEAE4]'
          }`}
        >
          <Mic className="h-3.5 w-3.5" />
          <span>{t.english.liveMode}</span>
        </button>
      </div>

      {/* Demo Presets */}
      {mode === 'demo' && !micActive && (
        <div className="mb-5 grid grid-cols-1 gap-2 sm:grid-cols-3">
          {DEMO_PRESETS.map((p) => {
            const active = demoPreset === p;
            return (
              <button
                key={p}
                type="button"
                onClick={() => {
                  setDemoPreset(p);
                  demoStartRef.current = performance.now();
                }}
                className={`min-h-[44px] rounded-md border px-3 py-2.5 text-left cursor-pointer ${
                  active
                    ? p === 'steady'
                      ? 'border-[#42A871]/70 bg-[#42A871]/12 text-[#ECEAE4]'
                      : 'border-[#D99B38]/70 bg-[#D99B38]/12 text-[#ECEAE4]'
                    : 'border-[#272B31] bg-[#141619] text-[#B4B0A8] hover:border-[#373C45]'
                }`}
              >
                <div className="text-xs font-semibold">{t.english.presets[p]}</div>
                <div className="mt-0.5 text-[11px] leading-snug text-[#8E8B83]">
                  {t.english.presetDescs[p]}
                </div>
              </button>
            );
          })}
        </div>
      )}

      {/* Accent Target Selector (US / UK) */}
      <div className="mb-5 rounded-lg border border-[#272B31] bg-[#141619] p-4">
        <div className="mb-3 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div className="text-xs font-semibold uppercase tracking-wider text-[#ECEAE4]">
            {t.english.accentTitle}
          </div>
          <div className="inline-flex rounded-md border border-[#373C45] bg-[#181A1D] p-0.5">
            {(['en-US', 'en-GB'] as const).map((id) => (
              <button
                key={id}
                type="button"
                onClick={() => setAccent(id)}
                className={`min-h-[44px] sm:min-h-[36px] rounded px-3 text-xs font-semibold transition-colors cursor-pointer ${
                  accent === id
                    ? 'bg-[#D4943A] text-[#121315]'
                    : 'text-[#B4B0A8] hover:text-[#ECEAE4]'
                }`}
              >
                {ACCENT_PROFILES[id].shortLabel}
              </button>
            ))}
          </div>
        </div>

        <p className="text-xs leading-relaxed text-[#B4B0A8]">
          {locale === 'tr' ? accentProfile.summaryTr : accentProfile.summaryEn}
        </p>

        <ul className="mt-3 space-y-1 text-xs text-[#ECEAE4]/90">
          {(locale === 'tr' ? accentProfile.keyTraitsTr : accentProfile.keyTraitsEn).map((trait) => (
            <li key={trait} className="flex items-start gap-2">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D4943A]" />
              <span>{trait}</span>
            </li>
          ))}
        </ul>

        <div className="mt-3 border-t border-[#272B31] pt-3">
          <div className="mb-2 text-[11px] text-[#8E8B83]">{t.english.accentGoalNote}</div>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {accentProfile.words.map((w) => (
              <div key={w.word} className="acoustic-well rounded px-3 py-2">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="text-sm font-semibold text-[#ECEAE4]">{w.word}</span>
                  <span className="font-mono-num text-[11px] text-[#D4943A]">{w.ipa}</span>
                </div>
                <div className="mt-0.5 text-[11px] text-[#A6A39B]">
                  {locale === 'tr' ? w.focusTr : w.focusEn}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Reading Passage Selector + Custom Text Input */}
      <div className="mb-5 rounded-lg border border-[#272B31] bg-[#141619] p-4">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div className="text-xs font-semibold uppercase tracking-wider text-[#ECEAE4]">
            {t.english.readingTitle}
          </div>
          <div className="flex flex-wrap gap-1.5">
            {ENGLISH_PASSAGES.map((p) => {
              const active = !useCustomText && p.id === passageId;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => {
                    setUseCustomText(false);
                    setPassageId(p.id);
                  }}
                  className={`min-h-[44px] rounded border px-3 text-xs font-medium cursor-pointer ${
                    active
                      ? 'border-[#D4943A]/70 bg-[#D4943A]/15 text-[#ECEAE4]'
                      : 'border-[#272B31] bg-[#181A1D] text-[#B4B0A8] hover:text-[#ECEAE4]'
                  }`}
                >
                  {locale === 'tr' ? p.titleTr : p.titleEn}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => setUseCustomText(true)}
              className={`min-h-[44px] rounded border px-3 text-xs font-medium cursor-pointer ${
                useCustomText
                  ? 'border-[#D4943A]/70 bg-[#D4943A]/15 text-[#ECEAE4]'
                  : 'border-[#272B31] bg-[#181A1D] text-[#B4B0A8] hover:text-[#ECEAE4]'
              }`}
            >
              {t.english.useCustomBtn}
            </button>
          </div>
        </div>

        {useCustomText && (
          <div className="mb-3">
            <label htmlFor="custom-en-text" className="mb-1 block text-xs text-[#B4B0A8]">
              {t.english.customTextLabel}
            </label>
            <textarea
              id="custom-en-text"
              rows={3}
              value={customText}
              onChange={(e) => setCustomText(e.target.value)}
              placeholder={t.english.customTextPlaceholder}
              className="w-full rounded-md border border-[#373C45] bg-[#121315] px-3 py-2 text-sm text-[#ECEAE4] placeholder-[#8E8B83] focus:border-[#D4943A] focus:outline-none"
            />
          </div>
        )}

        <p className="text-base leading-relaxed text-[#ECEAE4] sm:text-lg">{displayedText}</p>

        {!useCustomText && (
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[#272B31] pt-2.5 text-xs text-[#8E8B83]">
            <div className="flex flex-wrap gap-1.5">
              {activePassage.focusConnectors.map((c) => (
                <span
                  key={c}
                  className="rounded border border-[#D4943A]/40 bg-[#D4943A]/10 px-2 py-0.5 font-mono-num text-[11px] text-[#D4943A]"
                >
                  {c}
                </span>
              ))}
            </div>
            <span className="font-mono-num text-[#B4B0A8]">
              {t.english.targetPaceLabel}: {activePassage.targetWpmMin}-{activePassage.targetWpmMax}{' '}
              <span className="normal-case">wpm</span>
            </span>
          </div>
        )}
      </div>

      {/* Live Fluency Verdict Banner */}
      <div
        className="mb-4 flex items-start gap-3 rounded-lg border p-4"
        style={{
          backgroundColor: verdictStyle.bg,
          borderColor: verdictStyle.border,
        }}
      >
        <VerdictIcon className="mt-0.5 h-5 w-5 shrink-0" style={{ color: verdictStyle.color }} />
        <div>
          <div className="text-sm font-semibold" style={{ color: verdictStyle.color }}>
            {verdictInfo.label}
          </div>
          <p className="mt-0.5 text-xs leading-relaxed text-[#ECEAE4]/90">{verdictInfo.detail}</p>
        </div>
      </div>

      {/* Local DSP/VAD Summary Metrics */}
      <div className="mb-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        <div className="acoustic-well rounded-md p-3">
          <div className="text-[10px] uppercase tracking-wider text-[#8E8B83] leading-tight">
            {t.english.metrics.wpm}
          </div>
          <div className="mt-1 flex items-baseline gap-1 font-mono-num">
            <span className="text-xl font-semibold text-[#ECEAE4]">
              {snapshot.estimatedWpm || '--'}
            </span>
            <span className="normal-case text-[11px] text-[#8E8B83]">wpm</span>
          </div>
          <div className="mt-0.5 text-[10px] text-[#8E8B83]">{t.english.metrics.wpmHint}</div>
        </div>

        <div className="acoustic-well rounded-md p-3">
          <div className="text-[10px] uppercase tracking-wider text-[#8E8B83] leading-tight">
            {t.english.metrics.level}
          </div>
          <div className="mt-1 flex items-baseline gap-1 font-mono-num">
            <span className="text-xl font-semibold text-[#ECEAE4]">
              {snapshot.dbfs > -90 ? snapshot.dbfs.toFixed(1) : '--'}
            </span>
            <span className="normal-case text-[11px] text-[#8E8B83]">dBFS</span>
          </div>
        </div>

        <div className="acoustic-well rounded-md p-3">
          <div className="text-[10px] uppercase tracking-wider text-[#8E8B83] leading-tight">
            {t.english.metrics.pauses}
          </div>
          <div className="mt-1 flex items-baseline gap-1 font-mono-num">
            <span
              className="text-xl font-semibold"
              style={{ color: snapshot.stallCount >= 2 ? '#DC5454' : '#ECEAE4' }}
            >
              {snapshot.pauseCount}
            </span>
            <span className="text-[11px] text-[#8E8B83]">({snapshot.stallCount})</span>
          </div>
        </div>

        <div className="acoustic-well rounded-md p-3">
          <div className="text-[10px] uppercase tracking-wider text-[#8E8B83] leading-tight">
            {t.english.metrics.restarts}
          </div>
          <div className="mt-1 flex items-baseline gap-1 font-mono-num">
            <span
              className="text-xl font-semibold"
              style={{ color: snapshot.restartCount >= 2 ? '#D99B38' : '#ECEAE4' }}
            >
              {snapshot.restartCount}
            </span>
          </div>
        </div>

        <div className="acoustic-well rounded-md p-3">
          <div className="text-[10px] uppercase tracking-wider text-[#8E8B83] leading-tight">
            {t.english.metrics.pitchRange}
          </div>
          <div className="mt-1 flex items-baseline gap-1 font-mono-num">
            <span
              className="text-xl font-semibold"
              style={{
                color: snapshot.pitchRangeSt > 0 && snapshot.pitchRangeSt < 2.8 ? '#D99B38' : '#ECEAE4',
              }}
            >
              {snapshot.pitchRangeSt > 0 ? snapshot.pitchRangeSt.toFixed(1) : '--'}
            </span>
            <span className="normal-case text-[11px] text-[#8E8B83]">st</span>
          </div>
        </div>

        <div className="acoustic-well rounded-md p-3">
          <div className="text-[10px] uppercase tracking-wider text-[#8E8B83] leading-tight">
            {t.english.metrics.pauseShare}
          </div>
          <div className="mt-1 flex items-baseline gap-1 font-mono-num">
            <span className="text-xl font-semibold text-[#ECEAE4]">{snapshot.pauseRatioPct}</span>
            <span className="text-[11px] text-[#8E8B83]">%</span>
          </div>
        </div>
      </div>

      {/* Compact accessible SVG cadence bar + Timestamped Hesitation Log */}
      <div className="mb-6 grid grid-cols-1 gap-3 lg:grid-cols-12">
        <div className="acoustic-well rounded-lg p-3.5 lg:col-span-5 flex flex-col justify-between">
          <div className="mb-2 flex items-center justify-between text-[11px] uppercase tracking-wider text-[#B4B0A8]">
            <span>VAD / RMS</span>
            <span className="normal-case font-mono-num text-[#8E8B83]">-42 dBFS</span>
          </div>
          <svg
            viewBox="0 0 280 56"
            className="w-full h-14 block"
            fill="none"
            role="img"
            aria-label={chartAria}
          >
            <title>{chartAria}</title>
            <line x1="8" y1="38" x2="272" y2="38" stroke="#272B31" />
            <rect x="14" y="16" width="54" height="22" rx="3" fill="#42A871" fillOpacity="0.45" />
            <rect x="74" y="34" width="16" height="4" rx="1" fill="#D99B38" fillOpacity="0.7" />
            <rect x="96" y="14" width="66" height="24" rx="3" fill="#42A871" fillOpacity="0.5" />
            <rect x="168" y="34" width="28" height="4" rx="1" fill="#DC5454" fillOpacity="0.7" />
            <rect x="202" y="18" width="62" height="20" rx="3" fill="#42A871" fillOpacity="0.45" />
            <text x="14" y="52" fill="#A6A39B" fontFamily="IBM Plex Mono, monospace" fontSize="9">
              {formatMmSs(snapshot.elapsedSec)}
            </text>
            <text x="264" y="52" textAnchor="end" fill="#A6A39B" fontFamily="IBM Plex Mono, monospace" fontSize="9">
              {snapshot.events.length} ev
            </text>
          </svg>
        </div>

        <div className="acoustic-well rounded-lg p-3.5 lg:col-span-7">
          <div className="mb-2 text-[11px] uppercase tracking-wider text-[#B4B0A8]">
            {t.english.logTitle}
          </div>
          {snapshot.events.length === 0 ? (
            <p className="text-xs text-[#8E8B83]">{t.english.logEmpty}</p>
          ) : (
            <ul className="space-y-1.5 max-h-40 overflow-y-auto pr-1">
              {snapshot.events.map((ev) => (
                <li
                  key={ev.id}
                  className="flex items-center justify-between gap-2 rounded border border-[#23272E] bg-[#141619] px-2.5 py-1.5 text-xs"
                >
                  <div className="flex items-center gap-2">
                    <span className="font-mono-num text-[#D4943A]">{formatMmSs(ev.atSec)}</span>
                    <span
                      className={
                        ev.type === 'stall'
                          ? 'text-[#DC5454] font-medium'
                          : ev.type === 'restart'
                            ? 'text-[#D99B38] font-medium'
                            : 'text-[#ECEAE4]'
                      }
                    >
                      {t.english.logTypes[ev.type]}
                    </span>
                  </div>
                  <span className="normal-case font-mono-num text-[#A6A39B]">
                    {ev.durationSec.toFixed(2)} s
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {/* Connector Placement Guide (10 connectors, highlighting however/whereas/albeit) */}
      <div className="mb-6 border-t border-[#272B31] pt-5">
        <h4 className="text-base font-semibold text-[#ECEAE4]">{t.english.connectorsTitle}</h4>
        <p className="mt-1 text-xs leading-relaxed text-[#B4B0A8]">{t.english.connectorsSub}</p>

        <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
          {CONNECTOR_CARDS.map((card) => (
            <article
              key={card.id}
              className={`rounded-lg border p-4 ${
                card.highlight
                  ? 'border-[#D4943A]/50 bg-[#D4943A]/6'
                  : 'border-[#272B31] bg-[#141619]'
              }`}
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#272B31] pb-2">
                <span className="font-mono-num text-sm font-semibold text-[#D4943A]">
                  {card.term}
                </span>
                <span className="text-[11px] text-[#A6A39B]">
                  {locale === 'tr' ? card.categoryTr : card.categoryEn}
                </span>
              </div>

              <div className="mt-2.5 space-y-2 text-xs leading-relaxed">
                <div>
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-[#8E8B83]">
                    {t.english.connectorLabels.structure}:{' '}
                  </span>
                  <span className="text-[#ECEAE4]/90">
                    {locale === 'tr' ? card.structureTr : card.structureEn}
                  </span>
                </div>
                <div>
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-[#8E8B83]">
                    {t.english.connectorLabels.pauseHint}:{' '}
                  </span>
                  <span className="text-[#B4B0A8]">
                    {locale === 'tr' ? card.pauseHintTr : card.pauseHintEn}
                  </span>
                </div>
                <div className="rounded border border-[#42A871]/30 bg-[#42A871]/8 px-2.5 py-1.5 text-[#ECEAE4]">
                  {card.example}
                </div>
                <div className="rounded border border-[#DC5454]/30 bg-[#DC5454]/8 px-2.5 py-1.5 text-[#ECEAE4]/85">
                  <div className="text-[10px] font-semibold uppercase tracking-wider text-[#DC5454]">
                    {t.english.connectorLabels.avoid}
                  </div>
                  <div className="mt-0.5 line-through decoration-[#DC5454]/70">
                    {card.mistakeExample}
                  </div>
                  <div className="mt-1 text-[11px] text-[#B4B0A8]">
                    {locale === 'tr' ? card.mistakeNoteTr : card.mistakeNoteEn}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Short 3-question Context & Written Usage Check */}
      <div className="border-t border-[#272B31] pt-5">
        <h4 className="text-base font-semibold text-[#ECEAE4]">{t.english.quizTitle}</h4>
        <p className="mt-1 text-xs leading-relaxed text-[#B4B0A8]">{t.english.quizSub}</p>

        <div className="mt-4 space-y-3">
          {CONTEXT_CHECK_QUESTIONS.map((q, qIdx) => {
            const chosen = answers[q.id];
            const isCorrect = chosen === q.correctOptionId;
            return (
              <div key={q.id} className="rounded-lg border border-[#272B31] bg-[#141619] p-4">
                <div className="text-xs font-semibold text-[#ECEAE4]">
                  {qIdx + 1}. {locale === 'tr' ? q.promptTr : q.promptEn}
                </div>
                <div className="mt-2.5 space-y-2">
                  {q.options.map((opt) => {
                    const selected = chosen === opt.id;
                    const optIsRight = opt.id === q.correctOptionId;
                    let cls =
                      'border-[#272B31] bg-[#181A1D] text-[#ECEAE4] hover:border-[#373C45]';
                    if (selected && optIsRight) {
                      cls = 'border-[#42A871]/70 bg-[#42A871]/14 text-[#ECEAE4]';
                    } else if (selected && !optIsRight) {
                      cls = 'border-[#DC5454]/70 bg-[#DC5454]/14 text-[#ECEAE4]';
                    }
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: opt.id }))}
                        className={`flex min-h-[44px] w-full items-center rounded-md border px-3 py-2 text-left text-xs leading-snug transition-colors cursor-pointer ${cls}`}
                      >
                        {opt.text}
                      </button>
                    );
                  })}
                </div>
                {chosen && (
                  <p
                    className={`mt-2.5 text-xs leading-relaxed ${
                      isCorrect ? 'text-[#42A871]' : 'text-[#DC5454]'
                    }`}
                  >
                    <strong>{isCorrect ? t.english.quizCorrect : t.english.quizWrong}</strong>{' '}
                    <span className="text-[#B4B0A8]">
                      {locale === 'tr' ? q.explanationTr : q.explanationEn}
                    </span>
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
