import { ArrowDown } from 'lucide-react';
import type { Locale } from '@/types';
import { getDictionary } from '@/i18n/getDictionary';

export function BrandHeader({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const b = t.brandPage;

  return (
    <header className="border-b border-line py-12 sm:pt-24 sm:pb-18">
      <p className="font-mono text-xs uppercase tracking-widest text-muted">{b.tag}</p>
      <h1 className="mt-4 max-w-4xl text-4xl font-heading leading-[1.1] tracking-tight text-fg sm:text-6xl lg:text-h1">{b.title}</h1>
      <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-body">{b.intro}</p>
      <div className="mt-8 flex flex-wrap items-center gap-4">
        <a
          href="#downloads"
          className="inline-flex items-center gap-2 rounded-full bg-accent py-2.5 pl-6 pr-4 text-sm font-heading text-on-accent transition-opacity hover:opacity-90"
        >
          {b.downloadCta}
          <ArrowDown className="h-4 w-4" />
        </a>
        <span className="rounded-full bg-subtle px-4 py-2 font-mono text-xs text-muted">{b.version}</span>
      </div>
    </header>
  );
}
