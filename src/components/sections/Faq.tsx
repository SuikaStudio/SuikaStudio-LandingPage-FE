import type { Locale } from '@/types';
import { getDictionary } from '@/i18n/getDictionary';
import { FaqAccordion } from './FaqAccordion';

export function Faq({ locale }: { locale: Locale }) {
  const t = getDictionary(locale).faq;

  return (
    <section id="faq" className="w-full py-28 sm:py-40 lg:py-52 scroll-mt-20 bg-elevated/60 border-y border-line relative">
      <div className="w-full px-6 sm:px-10 md:px-14 lg:px-20 xl:px-28 2xl:px-36">
        {/* Section Header (Centered) */}
        <div className="mx-auto max-w-3xl text-center mb-16 sm:mb-24">
          <p className="text-xs font-mono uppercase tracking-widest text-muted">{t.tag}</p>
          <h2 className="mt-3 text-3xl sm:text-5xl lg:text-6xl font-heading tracking-tight text-fg leading-tight">{t.title}</h2>
          <p className="mt-4 text-base sm:text-lg text-muted max-w-2xl mx-auto leading-relaxed">{t.subtitle}</p>
        </div>

        <FaqAccordion items={t.items} />
      </div>
    </section>
  );
}
