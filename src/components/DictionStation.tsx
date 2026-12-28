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
import {
  DICTION_DRILLS,
  DictionAnalyzer,
  generateDemoDictionMetrics,
  type DictionDemoPreset,
  type DictionDrill,
  type DictionFrame,
} from '../audio/dictionEngine';
import { VocalDspAnalyzer } from '../audio/dspEngine';
import { openMicrophoneSession, type MicErrorCode, type MicSession } from '../audio/microphoneStream';
import { useI18n } from '../i18n';

const DEMO_PRESETS: DictionDemoPreset[] = ['balanced', 'rushed', 'monotone', 'muffled'];

const EMPTY_DICTION: DictionFrame = {
  timestamp: 0,
  syllablesPerMin: 0,
  pitchRangeSt: 0,
  articulationIndex: 0,
  pauseRatio: 1,
  longestRunSec: 0,
  dbfs: -96,
  verdict: 'SILENCE',
};

export function DictionStation() {
  const { t, locale } = useI18n();

  const [mode, setMode] = useState<'demo' | 'live'>('demo');
  const [demoPreset, setDemoPreset] = useState<DictionDemoPreset>('rushed');
  const [selectedDrillId, setSelectedDrillId] = useState<DictionDrill['id']>('madonna');
  const [micActive, setMicActive] = useState(false);
  const [micSampleRate, setMicSampleRate] = useState<number | null>(null);
  const [micErrorCode, setMicErrorCode] = useState<MicErrorCode | 'disconnected' | null>(null);
  const [micStatusNotice, setMicStatusNotice] = useState<'sample_rate_changed' | 'silent_input' | null>(null);
  const [dFrame, setDFrame] = useState<DictionFrame>(EMPTY_DICTION);

  const vocalRef = useRef(new VocalDspAnalyzer());
  const dictionRef = useRef(new DictionAnalyzer());
  const micSessionRef = useRef<MicSession | null>(null);
  const bufRef = useRef<Float32Array<ArrayBuffer>>(new Float32Array(new ArrayBuffer(2048 * 4)));
  const rafRef = useRef<number | null>(null);
  const lastTickRef = useRef(0);
  const silentSinceRef = useRef<number | null>(null);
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
    silentSinceRef.current = null;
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
        silentSinceRef.current = null;
        setMicActive(false);
        setMicSampleRate(null);
        setMicStatusNotice(null);
        setMicErrorCode('disconnected');
      },
      onSampleRateChange: (nextRate) => {
        vocalRef.current.resetHistory();
        dictionRef.current.reset();
        setMicSampleRate(nextRate);
        setMicStatusNotice('sample_rate_changed');
      },
    });

    if (!res.ok) {
      setMicErrorCode(res.error);
      return;
    }

    micSessionRef.current = res.session;
    silentSinceRef.current = null;
    bufRef.current = new Float32Array(new ArrayBuffer(res.session.analyser.fftSize * 4));
    vocalRef.current.resetHistory();
    dictionRef.current.reset();
    setMicSampleRate(res.session.sampleRate);
    setMicActive(true);
    setMode('live');
  }, [stopMic]);

  useEffect(() => {
    const onVisibility = () => {
      tabHiddenRef.current = document.hidden;
      if (!document.hidden) {
        vocalRef.current.resetHistory();
        silentSinceRef.current = null;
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
        if (acoustic.dbfs < -70) {
          if (silentSinceRef.current === null) silentSinceRef.current = now;
          else if (now - silentSinceRef.current >= 4000) {
            setMicStatusNotice((prev) => (prev === 'sample_rate_changed' ? prev : 'silent_input'));
          }
        } else {
          silentSinceRef.current = null;
          setMicStatusNotice((prev) => (prev === 'silent_input' ? null : prev));
        }
        setDFrame(dictionRef.current.analyzeFromAcoustic(acoustic));
      } else if (s.mode === 'demo') {
        setDFrame(generateDemoDictionMetrics(s.demoPreset, now / 1000));
      }
    };

    rafRef.current = requestAnimationFrame(loop);
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const drill = DICTION_DRILLS.find((d) => d.id === selectedDrillId) ?? DICTION_DRILLS[0];
  const drillText = locale === 'tr' ? drill.tr : drill.en;
  const verdictInfo = t.diction.verdicts[dFrame.verdict];

  const verdictStyle =
    dFrame.verdict === 'BALANCED'
      ? { color: 'var(--status-ok)', bg: 'var(--status-ok-dim)', border: 'rgba(66,168,113,0.4)' }
      : dFrame.verdict === 'MONOTONE' || dFrame.verdict === 'CHOPPY'
        ? { color: 'var(--status-warn)', bg: 'var(--status-warn-dim)', border: 'rgba(217,155,56,0.4)' }
        : dFrame.verdict === 'RUSHED' || dFrame.verdict === 'MUFFLED'
          ? { color: 'var(--status-err)', bg: 'var(--status-err-dim)', border: 'rgba(220,84,84,0.45)' }
          : { color: 'var(--ink-secondary)', bg: 'rgba(255,255,255,0.03)', border: 'var(--border-subtle)' };

  const VerdictIcon =
    dFrame.verdict === 'BALANCED'
      ? CheckCircle2
      : dFrame.verdict === 'SILENCE'
        ? Activity
        : AlertTriangle;

  return (
    <div className="rack-panel rounded-xl p-4 sm:p-6">
      <div className="mb-5 flex flex-col gap-3 border-b border-[#272B31] pb-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="text-lg font-semibold text-[#ECEAE4]">{t.diction.title}</h3>
          <p className="mt-1 max-w-2xl text-xs leading-relaxed text-[#B4B0A8]">
            {t.diction.subtitle}
          </p>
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
              dictionRef.current.reset();
              vocalRef.current.resetHistory();
              setDFrame(EMPTY_DICTION);
            }}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-md border border-[#373C45] bg-[#1E2125] px-3.5 text-xs font-medium text-[#B4B0A8] hover:text-[#ECEAE4] cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>{t.diction.resetBtn}</span>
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

      {/* Source switcher */}
      <div className="mb-4 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => {
            stopMic();
            setMode('demo');
          }}
          className={`inline-flex min-h-[44px] items-center gap-1.5 rounded border px-3.5 text-xs font-medium cursor-pointer ${
            mode === 'demo' && !micActive
              ? 'border-[#D4943A]/70 bg-[#D4943A]/14 text-[#ECEAE4]'
              : 'border-[#272B31] text-[#B4B0A8] hover:text-[#ECEAE4]'
          }`}
        >
          <Radio className="h-3.5 w-3.5" />
          <span>{t.studio.modeDemo}</span>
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
          <span>{t.diction.liveMode}</span>
        </button>
      </div>

      {/* Demo Presets */}
      {mode === 'demo' && !micActive && (
        <div className="mb-5 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4">
          {DEMO_PRESETS.map((p) => {
            const active = demoPreset === p;
            return (
              <button
                key={p}
                type="button"
                onClick={() => setDemoPreset(p)}
                className={`rounded-md border px-3 py-2.5 text-left cursor-pointer ${
                  active
                    ? p === 'balanced'
                      ? 'border-[#42A871]/70 bg-[#42A871]/12 text-[#ECEAE4]'
                      : p === 'monotone'
                        ? 'border-[#D99B38]/70 bg-[#D99B38]/12 text-[#ECEAE4]'
                        : 'border-[#DC5454]/70 bg-[#DC5454]/12 text-[#ECEAE4]'
                    : 'border-[#272B31] bg-[#141619] text-[#B4B0A8] hover:border-[#373C45]'
                }`}
              >
                <div className="text-xs font-semibold">{t.diction.presets[p]}</div>
                <div className="mt-0.5 text-[11px] leading-snug text-[#8E8B83]">
                  {t.diction.presetDescs[p]}
                </div>
              </button>
            );
          })}
        </div>
      )}

      {/* Drill Selector & Reading Card */}
      <div className="mb-5 rounded-lg border border-[#272B31] bg-[#141619] p-4">
        <div className="mb-3 flex flex-wrap gap-2">
          {DICTION_DRILLS.map((item) => {
            const label = locale === 'tr' ? item.tr.title : item.en.title;
            const active = item.id === selectedDrillId;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedDrillId(item.id)}
                className={`min-h-[40px] rounded border px-3 py-1.5 text-xs font-medium cursor-pointer ${
                  active
                    ? 'border-[#D4943A]/70 bg-[#D4943A]/15 text-[#ECEAE4]'
                    : 'border-[#272B31] bg-[#181A1D] text-[#B4B0A8] hover:text-[#ECEAE4]'
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>

        <p className="text-base leading-relaxed text-[#ECEAE4] sm:text-lg">{drillText.text}</p>
        {drillText.source && (
          <p className="mt-2 text-[11px] italic text-[#8E8B83]">{drillText.source}</p>
        )}
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[#272B31] pt-2.5 text-xs text-[#8E8B83]">
          <span>{drillText.focus}</span>
          <span className="font-mono-num text-[#D4943A]">
            {t.diction.targetRate}: {drill.targetSpmMin}-{drill.targetSpmMax} {t.diction.spmUnit}
          </span>
        </div>
      </div>

      {/* Verdict banner */}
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

      {/* Diction Metrics */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        <div className="acoustic-well rounded-md p-3">
          <div className="text-[10px] uppercase tracking-wider text-[#8E8B83]">
            {t.diction.metrics.rate}
          </div>
          <div className="mt-1 flex items-baseline gap-1 font-mono-num">
            <span
              className="text-xl font-semibold"
              style={{
                color:
                  dFrame.syllablesPerMin > 305
                    ? '#DC5454'
                    : dFrame.syllablesPerMin > 0 && dFrame.syllablesPerMin < 140
                      ? '#D99B38'
                      : '#ECEAE4',
              }}
            >
              {dFrame.syllablesPerMin || '--'}
            </span>
            <span className="text-[11px] text-[#8E8B83]">{t.diction.spmUnit}</span>
          </div>
        </div>

        <div className="acoustic-well rounded-md p-3">
          <div className="text-[10px] uppercase tracking-wider text-[#8E8B83]">
            {t.diction.metrics.prosody}
          </div>
          <div className="mt-1 flex items-baseline gap-1 font-mono-num">
            <span
              className="text-xl font-semibold"
              style={{
                color:
                  dFrame.pitchRangeSt > 0 && dFrame.pitchRangeSt < 3
                    ? '#D99B38'
                    : '#ECEAE4',
              }}
            >
              {dFrame.pitchRangeSt > 0 ? dFrame.pitchRangeSt.toFixed(1) : '--'}
            </span>
            <span className="text-[11px] text-[#8E8B83]">st</span>
          </div>
        </div>

        <div className="acoustic-well rounded-md p-3">
          <div className="text-[10px] uppercase tracking-wider text-[#8E8B83]">
            {t.diction.metrics.clarity}
          </div>
          <div className="mt-1 flex items-baseline gap-1 font-mono-num">
            <span
              className="text-xl font-semibold"
              style={{
                color:
                  dFrame.articulationIndex > 0 && dFrame.articulationIndex < 28
                    ? '#DC5454'
                    : dFrame.articulationIndex >= 50
                      ? '#42A871'
                      : '#ECEAE4',
              }}
            >
              {dFrame.articulationIndex > 0 ? dFrame.articulationIndex : '--'}
            </span>
            <span className="text-[11px] text-[#8E8B83]">/ 100</span>
          </div>
        </div>

        <div className="acoustic-well rounded-md p-3">
          <div className="text-[10px] uppercase tracking-wider text-[#8E8B83]">
            {t.diction.metrics.pause}
          </div>
          <div className="mt-1 flex items-baseline gap-1 font-mono-num">
            <span className="text-xl font-semibold text-[#ECEAE4]">
              {Math.round(dFrame.pauseRatio * 100)}
            </span>
            <span className="text-[11px] text-[#8E8B83]">%</span>
          </div>
        </div>

        <div className="acoustic-well rounded-md p-3">
          <div className="text-[10px] uppercase tracking-wider text-[#8E8B83]">
            {t.diction.metrics.run}
          </div>
          <div className="mt-1 flex items-baseline gap-1 font-mono-num">
            <span
              className="text-xl font-semibold"
              style={{
                color: dFrame.longestRunSec > 7.5 ? '#DC5454' : '#ECEAE4',
              }}
            >
              {dFrame.longestRunSec.toFixed(1)}
            </span>
            <span className="text-[11px] text-[#8E8B83]">s</span>
          </div>
        </div>
      </div>

      <p className="mt-4 border-t border-[#272B31] pt-3 text-xs text-[#8E8B83]">
        {t.diction.honestScopeNote}
      </p>
    </div>
  );
}
