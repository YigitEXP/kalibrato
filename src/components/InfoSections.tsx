import { AlertCircle, ArrowRight, Check, Info } from 'lucide-react';
import { useI18n } from '../i18n';
import { MathMethodDiagram } from './AcousticVisuals';

export function InfoSections() {
  const { t, locale } = useI18n();

  return (
    <>
      {/* Real-Life Cases Section */}
      <section id="cases" className="mx-auto max-w-6xl px-4 py-14 sm:px-6 border-t border-[#272B31]">
        <div className="mb-8 max-w-2xl">
          <h2 className="text-2xl font-semibold tracking-tight text-[#ECEAE4] sm:text-3xl">
            {t.cases.title}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#B4B0A8]">{t.cases.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {t.cases.items.map((item) => (
            <article key={item.id} className="rack-panel rounded-xl p-5 flex flex-col">
              <div className="mb-3 flex flex-col gap-1 border-b border-[#272B31] pb-3">
                <h3 className="text-base font-semibold text-[#ECEAE4]">{item.title}</h3>
                <p className="text-xs text-[#8E8B83]">{item.context}</p>
              </div>

              <div className="space-y-3 text-xs leading-relaxed flex-1">
                <div>
                  <span className="font-semibold uppercase tracking-wider text-[10px] text-[#B4B0A8]">
                    {t.cases.problemLabel}
                  </span>
                  <p className="mt-0.5 text-[#ECEAE4]/90">{item.problem}</p>
                </div>

                <div className="rounded-md border border-[#DC5454]/30 bg-[#DC5454]/8 p-2.5">
                  <div className="flex items-center gap-1.5 font-semibold uppercase tracking-wider text-[10px] text-[#DC5454]">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                    <span>{t.cases.typicalAppLabel}</span>
                  </div>
                  <p className="mt-1 text-[#ECEAE4]/85">{item.typicalApp}</p>
                </div>

                <div className="rounded-md border border-[#42A871]/30 bg-[#42A871]/8 p-2.5">
                  <div className="flex items-center gap-1.5 font-semibold uppercase tracking-wider text-[10px] text-[#42A871]">
                    <Check className="h-3.5 w-3.5 shrink-0" />
                    <span>{t.cases.ourMeasurementLabel}</span>
                  </div>
                  <p className="mt-1 text-[#ECEAE4]/90">{item.ourMeasurement}</p>
                </div>

                <div className="flex items-start gap-1.5 text-[#B4B0A8]">
                  <ArrowRight className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#D4943A]" />
                  <span>
                    <strong className="text-[#ECEAE4] font-medium">{t.cases.outcomeLabel}:</strong>{' '}
                    {item.outcome}
                  </span>
                </div>
              </div>

              <div className="mt-4 border-t border-[#272B31] pt-2.5 font-mono-num text-[11px] text-[#D4943A]">
                {item.metrics}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Mathematics & Signal Processing Section */}
      <section id="method" className="mx-auto max-w-6xl px-4 py-14 sm:px-6 border-t border-[#272B31]">
        <div className="mb-8 max-w-2xl">
          <h2 className="text-2xl font-semibold tracking-tight text-[#ECEAE4] sm:text-3xl">
            {t.method.title}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#B4B0A8]">{t.method.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {t.method.cards.map((card) => (
            <div key={card.id} className="rack-panel rounded-xl p-5 flex flex-col justify-between">
              <div>
                <h3 className="text-sm font-semibold text-[#ECEAE4]">{card.title}</h3>
                <MathMethodDiagram id={card.id} locale={locale} />
                <div className="my-3 acoustic-well rounded-md px-3.5 py-2.5 font-mono-num text-sm text-[#D4943A] overflow-x-auto">
                  {card.formula}
                </div>
                <p className="text-xs leading-relaxed text-[#B4B0A8]">{card.explanation}</p>
              </div>
              <div className="mt-3 border-t border-[#272B31] pt-2.5 font-mono-num text-[11px] text-[#ECEAE4]/85">
                {card.threshold}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-5 flex items-start gap-3 rounded-lg border border-[#373C45] bg-[#181A1D] p-4">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#D4943A]" />
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[#ECEAE4]">
              {t.method.honestyNoteTitle}
            </h4>
            <p className="mt-1 text-xs leading-relaxed text-[#B4B0A8]">{t.method.honestyNoteBody}</p>
          </div>
        </div>
      </section>

      {/* Commercial Roadmap Section */}
      <section id="roadmap" className="mx-auto max-w-6xl px-4 py-14 sm:px-6 border-t border-[#272B31]">
        <div className="mb-8 max-w-2xl">
          <h2 className="text-2xl font-semibold tracking-tight text-[#ECEAE4] sm:text-3xl">
            {t.roadmap.title}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#B4B0A8]">{t.roadmap.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {t.roadmap.phases.map((p, idx) => (
            <div
              key={p.phase}
              className={`rounded-xl border p-5 ${
                idx === 0
                  ? 'border-[#D4943A]/60 bg-[#D4943A]/6'
                  : 'border-[#272B31] bg-[#181A1D]'
              }`}
            >
              <div className="text-[11px] font-semibold uppercase tracking-wider text-[#D4943A]">
                {p.phase}
              </div>
              <h3 className="mt-1 text-base font-semibold text-[#ECEAE4]">{p.title}</h3>
              <div className="mt-1.5 font-mono-num text-xs text-[#B4B0A8]">{p.cost}</div>
              <ul className="mt-4 space-y-2 border-t border-[#272B31] pt-3 text-xs leading-relaxed text-[#ECEAE4]/90">
                {p.items.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D4943A]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
