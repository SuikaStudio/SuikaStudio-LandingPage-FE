import { ArrowRight } from 'lucide-react';
import type { Locale } from '@/types';
import { getDictionary } from '@/i18n/getDictionary';
import { BrandBlock } from './BrandSection';
import { UsageCard } from './UsageCard';

const CHARSET = ['ABCDEFGHIJKLMNOPQRSTUVWXYZ', 'abcdefghijklmnopqrstuvwxyz', '0123456789 !?&@#%()'];
const FONTS = [
  { name: 'Geist Sans', className: 'font-sans font-heading' },
  { name: 'Geist Mono', className: 'font-mono' },
] as const;
const MIXED_FONTS = ['font-serif italic', 'font-mono', 'font-bold uppercase'];

/** Charset, weights, hierarchy and type don'ts, rendered after the UI font specimen. */
export function TypographyExtras({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const b = t.brandPage;
  const ty = b.typography;
  const h = ty.hierarchySample;
  const words = ty.sample.split(' ');

  const typeDonts = [
    <span key="bold" className="text-2xl font-bold sm:text-3xl tracking-tight text-grey-1200">{ty.sample}</span>,
    <span key="mixed" className="text-xl text-grey-1200 sm:text-2xl">
      {words.map((w, i) => (
        <span key={i} className={MIXED_FONTS[i % MIXED_FONTS.length]}>{w} </span>
      ))}
    </span>,
    <p key="caps" className="line-clamp-4 text-xs uppercase leading-relaxed text-grey-1200">{h.body}</p>,
    <p key="contrast" className="line-clamp-3 text-sm leading-relaxed text-grey-200 sm:line-clamp-none sm:text-base">{h.body}</p>,
    <span key="stretch" className="inline-block -skew-x-12 scale-x-125 text-xl font-heading text-grey-1200 sm:text-2xl">{ty.sample}</span>,
    <p key="green" className="line-clamp-3 text-sm leading-relaxed text-brand-fg sm:line-clamp-none sm:text-base">{h.body}</p>,
  ];

  return (
    <>
      <BrandBlock title={ty.charsetTitle} desc={ty.charsetDesc}>
        <div className="grid gap-6 md:grid-cols-2">
          {FONTS.map((f) => (
            <div key={f.name} className={`rounded-xl border border-line bg-elevated p-6 sm:p-8 ${f.className}`}>
              <p className="font-mono text-xs text-muted">{f.name}</p>
              <p className="mt-4 text-6xl leading-none tracking-tight text-fg sm:text-8xl">Aa</p>
              <div className="mt-6 space-y-1 break-all text-base leading-relaxed text-muted sm:mt-8 sm:text-lg">
                {CHARSET.map((line) => (
                  <p key={line}>{line}</p>
                ))}
              </div>
            </div>
          ))}
        </div>
      </BrandBlock>

      <BrandBlock title={ty.weightsTitle} desc={ty.weightsDesc}>
        <div className="grid gap-6 sm:grid-cols-2">
          {[
            { label: ty.weightRegular, className: 'font-normal' },
            { label: ty.weightHeading, className: 'font-heading' },
          ].map((w) => (
            <div key={w.label} className="rounded-xl border border-line bg-elevated p-6 sm:p-8">
              <p className={`text-5xl leading-none tracking-tight text-fg sm:text-7xl ${w.className}`}>Aa</p>
              <p className="mt-6 font-mono text-xs text-muted">{w.label}</p>
            </div>
          ))}
        </div>
      </BrandBlock>

      <BrandBlock title={ty.hierarchyTitle} desc={ty.hierarchyDesc}>
        <div className="rounded-xl border border-line bg-elevated p-6 sm:p-12">
          {[
            { spec: 'Mono · 12px · uppercase', node: <p className="font-mono text-xs uppercase tracking-widest text-muted">{h.tag}</p> },
            { spec: 'H2 · 42px · 450', node: <p className="text-3xl font-heading leading-[1.04] tracking-tight text-fg sm:text-h2">{h.title}</p> },
            { spec: 'Body · 17.5px · muted', node: <p className="max-w-xl text-base leading-relaxed text-muted sm:text-body">{h.body}</p> },
            {
              spec: 'Button · pill · accent',
              node: (
                <span className="inline-flex items-center gap-2 rounded-full bg-accent py-2.5 pl-6 pr-4 text-sm font-heading text-on-accent">
                  {h.cta}
                  <ArrowRight className="h-4 w-4" />
                </span>
              ),
            },
          ].map((row, i) => (
            <div key={row.spec} className={`flex items-start justify-between gap-6 ${i ? 'mt-4' : ''}`}>
              <div className="min-w-0">{row.node}</div>
              <span className="mt-1 hidden shrink-0 font-mono text-xs text-muted md:block">{row.spec}</span>
            </div>
          ))}
        </div>
      </BrandBlock>

      <BrandBlock title={ty.dontsTitle}>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {typeDonts.map((node, i) => (
            <UsageCard key={i} variant="dont" label={b.dontLabel} caption={ty.donts[i]}>
              <div className="w-full text-center">{node}</div>
            </UsageCard>
          ))}
        </div>
      </BrandBlock>
    </>
  );
}
