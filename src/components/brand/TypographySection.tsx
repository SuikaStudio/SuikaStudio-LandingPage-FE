import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import type { Locale } from '@/types';
import { getDictionary } from '@/i18n/getDictionary';
import { fontCreditUrl, logoDisplayFiles } from '@/data/brand';
import { BrandBlock, BrandSection } from './BrandSection';
import { TypographyExtras } from './TypographyExtras';

const SPECIMENS = [
  { label: 'Display', spec: '98px / 1.04 / 450', className: 'text-5xl leading-none tracking-tight sm:text-7xl xl:text-display' },
  { label: 'H1', spec: '72px / 1.1 / 450', className: 'text-4xl leading-[1.1] tracking-tight sm:text-6xl xl:text-h1' },
  { label: 'H2', spec: '42px / 1.04 / 450', className: 'text-3xl leading-[1.04] tracking-tight sm:text-h2' },
  { label: 'Body', spec: '17.5px / 1.45 / 400', className: 'text-base sm:text-body', body: true },
] as const;

export function TypographySection({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const b = t.brandPage;
  const ty = b.typography;

  return (
    <BrandSection id="typography" title={b.sections.typography}>
      <BrandBlock title={ty.logoTitle} desc={ty.logoDesc}>
        <div className="grid gap-6 md:grid-cols-2">
          {(['light', 'dark'] as const).map((tone) => (
            <div
              key={tone}
              className={`flex h-40 items-center justify-center rounded-xl border border-line p-6 sm:h-56 sm:p-8 ${tone === 'light' ? 'bg-grey-0' : 'bg-grey-1200'}`}
            >
              {/* Wordmark crop: the right 300px of the 512px horizontal lockup. */}
              <Image
                src={logoDisplayFiles.horizontal[tone]}
                alt="Suika Studio wordmark"
                width={512}
                height={tone === 'light' ? 197 : 199}
                className="aspect-300/197 h-auto w-full max-w-60 select-none object-cover object-right"
                draggable={false}
              />
            </div>
          ))}
        </div>
        <a
          href={fontCreditUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex items-center gap-1 font-mono text-xs text-muted transition-colors hover:text-fg hover:underline"
        >
          {ty.fontCredit}
          <ArrowUpRight className="h-3 w-3" />
        </a>
      </BrandBlock>

      <BrandBlock title={ty.uiTitle} desc={ty.uiDesc}>
        <div className="divide-y divide-line overflow-hidden rounded-xl border border-line bg-elevated">
          {SPECIMENS.map((s) => (
            <div key={s.label} className="grid gap-4 p-6 sm:p-8 md:grid-cols-[160px_minmax(0,1fr)] md:items-baseline">
              <div className="font-mono text-xs text-muted">
                <p className="text-fg">{s.label}</p>
                <p className="mt-1">{s.spec}</p>
              </div>
              <p className={`min-w-0 break-words text-fg ${'body' in s ? '' : 'font-heading'} ${s.className}`}>{ty.sample}</p>
            </div>
          ))}
          <div className="grid gap-4 p-6 sm:p-8 md:grid-cols-[160px_minmax(0,1fr)] md:items-baseline">
            <div className="font-mono text-xs text-muted">
              <p className="text-fg">Mono</p>
              <p className="mt-1">12px / Geist Mono</p>
            </div>
            <p className="font-mono text-xs uppercase tracking-widest text-muted">suikastd.dev · 0123456789</p>
          </div>
        </div>
      </BrandBlock>

      <TypographyExtras locale={locale} />
    </BrandSection>
  );
}
