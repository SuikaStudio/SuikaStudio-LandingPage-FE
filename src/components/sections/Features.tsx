import type { Locale } from '@/types';
import { getDictionary } from '@/i18n/getDictionary';
import { FlowingText } from '@/components/ui/FlowingText';
import { Pillars } from './Pillars';

export function Features({ locale }: { locale: Locale }) {
  const t = getDictionary(locale).aboutSection;

  return (
    <section id="about" className="w-full py-28 sm:py-40 lg:py-52 border-t border-line scroll-mt-20">
      <div className="w-full px-6 sm:px-10 md:px-14 lg:px-20 xl:px-28 2xl:px-36">
        {/* Main Section Statement */}
        <div className="max-w-4xl">
          <p className="text-xs font-mono uppercase tracking-widest text-muted">{t.tag}</p>
          <h2 className="mt-3 text-3xl sm:text-5xl lg:text-6xl font-heading tracking-tight text-fg leading-tight">{t.title}</h2>
          <p className="mt-8 text-lg sm:text-2xl text-muted font-normal leading-relaxed">
            <FlowingText text={t.statement} staggerMs={22} />
          </p>
        </div>

        {/* 3 Pillars Grid — Sequential 1 -> 2 -> 3 reveal with FlowingText descriptions */}
        <Pillars pillars={t.pillars} />
      </div>
    </section>
  );
}
