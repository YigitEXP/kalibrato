import { useI18n } from '../i18n';

/**
 * Respectful, non-intrusive independent developer note.
 * Never interrupts a live test, exercise, or reading passage.
 */
export function DeveloperNote({ compact = false }: { compact?: boolean }) {
  const { t } = useI18n();

  if (compact) {
    return (
      <div className="mt-4 rounded-md border border-[#272B31] bg-[#141619] px-3.5 py-2.5 text-xs leading-relaxed text-[#B4B0A8]">
        <span className="font-semibold text-[#ECEAE4]">{t.devNote.compactLabel}: </span>
        {t.devNote.bodyShort}
      </div>
    );
  }

  return (
    <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <div className="rounded-xl border border-[#373C45] bg-[#16181B] p-5 sm:p-6">
        <div className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-[#D4943A]">
          {t.devNote.eyebrow}
        </div>
        <h3 className="text-base font-semibold text-[#ECEAE4]">{t.devNote.title}</h3>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#B4B0A8]">
          {t.devNote.body}
        </p>
        <div className="mt-3 text-xs text-[#8E8B83]">{t.devNote.signature}</div>
      </div>
    </section>
  );
}
