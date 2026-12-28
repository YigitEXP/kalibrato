import { useState } from 'react';
import { Award, CheckCircle2, Lock, Trash2 } from 'lucide-react';
import { midiToNoteInfo } from '../audio/musicTheory';
import { clearProgress, type StoredProgress } from '../audio/progressStore';
import { useI18n } from '../i18n';

interface ProgressPanelProps {
  progress: StoredProgress;
  onProgressChange: (next: StoredProgress) => void;
  userId?: string | null;
}

export function ProgressPanel({ progress, onProgressChange, userId }: ProgressPanelProps) {
  const { t, locale } = useI18n();
  const [confirmingClear, setConfirmingClear] = useState(false);

  const liveSessions = progress.sessions.filter((s) => !s.isDemo);
  const rangeMeasured = progress.rangeProfile !== null;
  const firstCleanHold = liveSessions.some((s) => s.framesScored >= 10 && s.avgAbsCents < 28);
  const zeroStrainSession = liveSessions.some((s) => s.framesScored >= 20 && s.strainEvents === 0);
  const threeLiveSessions = liveSessions.length >= 3;

  const milestones = [
    { key: 'rangeMeasured' as const, unlocked: rangeMeasured },
    { key: 'firstCleanHold' as const, unlocked: firstCleanHold },
    { key: 'zeroStrainSession' as const, unlocked: zeroStrainSession },
    { key: 'threeLiveSessions' as const, unlocked: threeLiveSessions },
  ];

  const dateFmt = new Intl.DateTimeFormat(locale === 'tr' ? 'tr-TR' : 'en-US', {
    day: '2-digit',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
  });

  return (
    <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <div className="rack-panel rounded-xl p-5 sm:p-6">
        <div className="mb-5 flex flex-col gap-3 border-b border-[#272B31] pb-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="text-lg font-semibold text-[#ECEAE4]">{t.progress.title}</h3>
            <p className="mt-1 text-xs leading-relaxed text-[#B4B0A8]">{t.progress.subtitle}</p>
          </div>
          {progress.sessions.length > 0 || progress.rangeProfile ? (
            confirmingClear ? (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    onProgressChange(clearProgress(userId));
                    setConfirmingClear(false);
                  }}
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded border border-[#DC5454] bg-[#DC5454]/15 px-3 text-xs font-medium text-[#ECEAE4] cursor-pointer"
                >
                  <Trash2 className="h-3.5 w-3.5 text-[#DC5454]" />
                  <span>{t.progress.confirmClear}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmingClear(false)}
                  className="inline-flex min-h-[38px] items-center rounded border border-[#373C45] px-3 text-xs text-[#B4B0A8] cursor-pointer"
                >
                  {t.progress.cancel}
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setConfirmingClear(true)}
                className="inline-flex min-h-[38px] shrink-0 items-center gap-1.5 rounded border border-[#373C45] px-3 text-xs text-[#B4B0A8] hover:border-[#DC5454]/60 hover:text-[#ECEAE4] cursor-pointer"
              >
                <Trash2 className="h-3.5 w-3.5" />
                <span>{t.progress.clearBtn}</span>
              </button>
            )
          ) : null}
        </div>

        {/* Profile & Milestones */}
        <div className="mb-6 grid grid-cols-1 gap-4 lg:grid-cols-12">
          <div className="acoustic-well rounded-lg p-4 lg:col-span-4">
            <div className="text-[11px] uppercase tracking-wider text-[#8E8B83]">
              {t.progress.profileTitle}
            </div>
            {progress.rangeProfile ? (
              <div className="mt-3 space-y-2 font-mono-num">
                <div className="text-2xl font-semibold text-[#D4943A]">
                  {midiToNoteInfo(progress.rangeProfile.lowMidi).label} –{' '}
                  {midiToNoteInfo(progress.rangeProfile.highMidi).label}
                </div>
                <div className="text-sm text-[#ECEAE4]">
                  {t.studio.range.classes[progress.rangeProfile.rangeClass]}
                </div>
                <div className="text-xs text-[#8E8B83]">
                  {progress.rangeProfile.highMidi - progress.rangeProfile.lowMidi} st ·{' '}
                  {dateFmt.format(new Date(progress.rangeProfile.measuredAtIso))}
                </div>
              </div>
            ) : (
              <p className="mt-3 text-xs leading-relaxed text-[#B4B0A8]">{t.progress.profileEmpty}</p>
            )}
          </div>

          <div className="lg:col-span-8">
            <div className="mb-2 flex items-center gap-2 text-[11px] uppercase tracking-wider text-[#8E8B83]">
              <Award className="h-3.5 w-3.5 text-[#D4943A]" />
              <span>{t.progress.milestonesTitle}</span>
            </div>
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {milestones.map((m) => (
                <div
                  key={m.key}
                  className={`rounded-md border p-3 ${
                    m.unlocked
                      ? 'border-[#42A871]/50 bg-[#42A871]/10'
                      : 'border-[#272B31] bg-[#141619]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-[#ECEAE4]">
                      {t.progress.milestones[m.key].title}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 text-[10px] font-medium uppercase tracking-wider ${
                        m.unlocked ? 'text-[#42A871]' : 'text-[#8E8B83]'
                      }`}
                    >
                      {m.unlocked ? (
                        <CheckCircle2 className="h-3 w-3" />
                      ) : (
                        <Lock className="h-3 w-3" />
                      )}
                      {m.unlocked ? t.progress.unlocked : t.progress.locked}
                    </span>
                  </div>
                  <p className="mt-1 text-[11px] leading-snug text-[#B4B0A8]">
                    {t.progress.milestones[m.key].desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sessions Table */}
        {progress.sessions.length === 0 ? (
          <div className="rounded-md border border-[#272B31] bg-[#141619] px-4 py-5 text-xs text-[#B4B0A8]">
            {t.progress.noSessions}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[540px] border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-[#272B31] text-[11px] uppercase tracking-wider text-[#8E8B83]">
                  <th className="py-2 pr-3 font-medium">{t.progress.tableDate}</th>
                  <th className="py-2 pr-3 font-medium">{t.progress.tableExercise}</th>
                  <th className="py-2 pr-3 font-medium">{t.progress.tableAvgCents}</th>
                  <th className="py-2 pr-3 font-medium">{t.progress.tableAccuracy}</th>
                  <th className="py-2 pr-3 font-medium">{t.progress.tableStrain}</th>
                  <th className="py-2 font-medium">{t.progress.tableSource}</th>
                </tr>
              </thead>
              <tbody className="font-mono-num">
                {progress.sessions.map((s) => (
                  <tr key={s.id} className="border-b border-[#272B31]/60 last:border-b-0">
                    <td className="py-2.5 pr-3 text-[#B4B0A8]">{dateFmt.format(new Date(s.dateIso))}</td>
                    <td className="py-2.5 pr-3 font-sans text-[#ECEAE4]">
                      {t.studio.exercise.names[s.exerciseId as keyof typeof t.studio.exercise.names] ?? s.exerciseId}
                    </td>
                    <td className="py-2.5 pr-3 text-[#ECEAE4]">{s.avgAbsCents.toFixed(1)} c</td>
                    <td className="py-2.5 pr-3 text-[#ECEAE4]">{Math.round(s.inTuneRatio * 100)}%</td>
                    <td className={`py-2.5 pr-3 ${s.strainEvents > 0 ? 'text-[#DC5454]' : 'text-[#42A871]'}`}>
                      {s.strainEvents}
                    </td>
                    <td className="py-2.5 font-sans">
                      <span
                        className={`rounded border px-1.5 py-0.5 text-[10px] font-medium uppercase tracking-wider ${
                          s.isDemo
                            ? 'border-[#D99B38]/40 bg-[#D99B38]/10 text-[#D99B38]'
                            : 'border-[#42A871]/40 bg-[#42A871]/10 text-[#42A871]'
                        }`}
                      >
                        {s.isDemo ? t.progress.sourceDemo : t.progress.sourceLive}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
}
