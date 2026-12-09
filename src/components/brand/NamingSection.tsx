import type { Locale } from '@/types';
import { getDictionary } from '@/i18n/getDictionary';
import { namingExamples } from '@/data/brand';
import { BrandSection } from './BrandSection';
import { UsageCard } from './UsageCard';

export function NamingSection({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const b = t.brandPage;
  const n = b.naming;

  return (
    <BrandSection id="naming" title={b.sections.naming}>
      <div>
        <p className="max-w-2xl text-base leading-relaxed text-muted sm:text-body">{n.desc}</p>
        {/* One row per verdict, so the correct and wrong examples never mix in the same row. */}
        {[true, false].map((correct) => (
          <div key={String(correct)} className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {namingExamples
              .filter((ex) => ex.correct === correct)
              .map((ex) => (
                <UsageCard
                  key={ex.text}
                  variant={correct ? 'do' : 'dont'}
                  label={correct ? b.doLabel : b.dontLabel}
                  caption={correct ? b.doLabel : b.dontLabel}
                  previewClassName="bg-elevated h-24! sm:h-32!"
                >
                  <span
                    className={`text-xl tracking-tight text-fg sm:text-2xl ${ex.mono ? 'font-mono' : 'font-heading'} ${
                      correct ? '' : 'line-through decoration-muted decoration-1'
                    }`}
                  >
                    {ex.text}
                  </span>
                </UsageCard>
              ))}
          </div>
        ))}
        <ul className="mt-8 max-w-2xl list-disc space-y-2 pl-5 text-base leading-relaxed text-muted marker:text-brand-fg">
          {n.notes.map((note) => (
            <li key={note}>{note}</li>
          ))}
        </ul>
      </div>
    </BrandSection>
  );
}
