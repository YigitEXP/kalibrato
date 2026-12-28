import { useI18n } from '../i18n';

interface CentMeterProps {
  cents: number | null;
  toleranceCents: number;
  isActive: boolean;
  isStrain: boolean;
}

export function CentMeter({ cents, toleranceCents, isActive, isStrain }: CentMeterProps) {
  const { t } = useI18n();

  const maxRange = 60;
  const clamped = cents !== null ? Math.max(-maxRange, Math.min(maxRange, cents)) : 0;
  const needlePct = ((clamped + maxRange) / (maxRange * 2)) * 100;
  const tolWidthPct = (Math.min(toleranceCents, maxRange) / maxRange) * 50;

  let zoneLabel = t.studio.noSignal;
  let barColor = 'var(--ink-muted)';

  if (isActive && cents !== null) {
    if (isStrain) {
      zoneLabel = t.studio.verdicts.SHOUTING_STRAIN.label;
      barColor = 'var(--status-err)';
    } else if (Math.abs(cents) >= 50) {
      zoneLabel = cents < 0 ? t.studio.meterFlat : t.studio.meterSharp;
      barColor = 'var(--status-err)';
    } else if (Math.abs(cents) > toleranceCents) {
      zoneLabel = cents < 0 ? t.studio.meterFlat : t.studio.meterSharp;
      barColor = 'var(--status-warn)';
    } else {
      zoneLabel = t.studio.meterInTune;
      barColor = 'var(--status-ok)';
    }
  }

  return (
    <div className="acoustic-well rounded-lg p-4">
      <div className="mb-2 flex items-center justify-between text-xs uppercase tracking-wider text-[#B4B0A8]">
        <span>
          {t.studio.meterFlat} (<span className="normal-case font-mono-num">-60c</span>)
        </span>
        <span
          className="font-mono-num font-semibold"
          style={{ color: barColor }}
        >
          {zoneLabel}
        </span>
        <span>
          {t.studio.meterSharp} (<span className="normal-case font-mono-num">+60c</span>)
        </span>
      </div>

      <div className="relative h-8 w-full overflow-hidden rounded bg-[#15171A] border border-[#272B31]">
        {/* Tolerance window around 0 cents */}
        <div
          className="absolute top-0 bottom-0 bg-[#42A871]/15 border-x border-[#42A871]/40"
          style={{
            left: `${50 - tolWidthPct}%`,
            width: `${tolWidthPct * 2}%`,
          }}
        />

        {/* Tick marks */}
        {[-50, -40, -30, -20, -10, 0, 10, 20, 30, 40, 50].map((tick) => {
          const left = ((tick + maxRange) / (maxRange * 2)) * 100;
          const isMajor = tick === 0 || Math.abs(tick) === 50;
          return (
            <div
              key={tick}
              className="absolute top-0 bottom-0 flex flex-col items-center justify-between pointer-events-none"
              style={{ left: `${left}%` }}
            >
              <span
                className={
                  tick === 0
                    ? 'w-[2px] h-full bg-[#ECEAE4]/70'
                    : isMajor
                      ? 'w-[1px] h-3 bg-[#8E8B83]'
                      : 'w-[1px] h-2 bg-[#373C45]'
                }
              />
            </div>
          );
        })}

        {/* Needle indicator */}
        {isActive && cents !== null && (
          <div
            className="absolute top-1 bottom-1 w-1.5 -translate-x-1/2 rounded-sm transition-[left] duration-75"
            style={{
              left: `${needlePct}%`,
              backgroundColor: barColor,
            }}
          />
        )}
      </div>

      <div className="mt-1.5 flex items-center justify-between font-mono-num text-[11px] text-[#8E8B83]">
        <span>-50c</span>
        <span>-{toleranceCents}c</span>
        <span className="text-[#ECEAE4]">0c</span>
        <span>+{toleranceCents}c</span>
        <span>+50c</span>
      </div>
    </div>
  );
}
