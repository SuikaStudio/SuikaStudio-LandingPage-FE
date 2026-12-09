import type { ReactNode } from 'react';
import type { Locale } from '@/types';
import { getDictionary } from '@/i18n/getDictionary';
import type { LogoTone } from '@/data/brand';
import { BrandBlock } from './BrandSection';
import { LogoImage } from './LogoImage';
import { UsageCard } from './UsageCard';

/**
 * Fictional stand-in for a partner's logo, deliberately generic so it never reads as a real brand.
 * `className` sets its height; the mark fills that height and the two text lines share it.
 */
function PartnerLogo({
  label,
  tone = 'light',
  className = 'h-8',
  textClassName = 'text-sm',
}: {
  label: string;
  tone?: LogoTone;
  className?: string;
  textClassName?: string;
}) {
  const [first, ...rest] = label.split(' ');
  return (
    <span className={`flex shrink-0 items-center gap-2 ${tone === 'light' ? 'text-grey-1200' : 'text-grey-0'} ${className}`}>
      <svg viewBox="0 0 40 40" className="aspect-square h-full" aria-hidden="true">
        <circle cx="20" cy="20" r="16" fill="none" stroke="currentColor" strokeWidth="5" />
        <circle cx="20" cy="20" r="6" fill="currentColor" />
      </svg>
      <span className={`font-heading leading-none tracking-tight ${textClassName}`}>
        {first}
        <br />
        {rest.join(' ')}
      </span>
    </span>
  );
}

/** Small pair used inside the do/don't cards: 32px tall lockups, 16px (half a logogram) apart. */
function Pair({
  partner,
  tone = 'light',
  partnerClassName = '',
  children,
}: {
  partner: string;
  tone?: LogoTone;
  partnerClassName?: string;
  children?: ReactNode;
}) {
  return (
    <div className="flex items-center gap-4">
      <LogoImage tone={tone} alt="" className="h-8 w-auto shrink-0" />
      {children}
      <PartnerLogo label={partner} tone={tone} textClassName={`text-sm ${partnerClassName}`} />
    </div>
  );
}

export function CobrandBlock({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const b = t.brandPage;
  const l = b.logo;
  const p = l.partnerLogo;
  const unit = 'h-8 sm:h-12 lg:h-16';
  // Half of the logogram's width at each of those heights (the logogram is square).
  const half = 'h-8 w-4 sm:h-12 sm:w-6 lg:h-16 lg:w-8';

  const cards = [
    { variant: 'do' as const, caption: l.cobrandDos[0], bg: 'bg-grey-0', node: <Pair partner={p} /> },
    { variant: 'do' as const, caption: l.cobrandDos[1], bg: 'bg-grey-1200', node: <Pair partner={p} tone="dark" /> },
    {
      variant: 'dont' as const,
      caption: l.cobrandDonts[0],
      bg: 'bg-grey-0',
      node: (
        <div className="flex items-center gap-6">
          <LogoImage alt="" className="h-6 w-auto shrink-0" />
          <PartnerLogo label={p} className="h-12" textClassName="text-xl" />
        </div>
      ),
    },
    {
      variant: 'dont' as const,
      caption: l.cobrandDonts[1],
      bg: 'bg-grey-0',
      node: (
        <div className="flex items-center gap-1">
          <LogoImage alt="" className="h-8 w-auto shrink-0" />
          <PartnerLogo label={p} />
        </div>
      ),
    },
    { variant: 'dont' as const, caption: l.cobrandDonts[2], bg: 'bg-grey-0', node: <Pair partner={p} partnerClassName="text-danger" /> },
    {
      variant: 'dont' as const,
      caption: l.cobrandDonts[3],
      bg: 'bg-grey-0',
      node: (
        <div className="flex items-center gap-4">
          <LogoImage alt="" className="h-8 w-auto shrink-0" />
          <span className="h-8 w-1 rounded-full bg-brand" />
          <PartnerLogo label={p} />
        </div>
      ),
    },
  ];

  return (
    <BrandBlock title={l.cobrandTitle} desc={l.cobrandDesc}>
      {/* Measuring diagram: half a ghost logogram fills the gap to show the minimum spacing. */}
      <div className="overflow-hidden rounded-xl border border-line bg-grey-0 px-6 pb-14 pt-12 sm:px-12">
        <div className="relative mx-auto flex w-fit items-center">
          <span className="absolute -inset-x-4 top-0 border-t border-dashed border-grey-300" />
          <span className="absolute -inset-x-4 bottom-0 border-b border-dashed border-grey-300" />
          <span className="absolute -top-6 right-0 font-mono text-xs text-grey-800">{l.cobrandHeight}</span>
          <LogoImage alt="Suika Studio" className={`${unit} w-auto shrink-0`} />
          <span className={`relative shrink-0 outline outline-1 outline-dashed outline-grey-300 ${half}`}>
            <span className="absolute inset-0 overflow-hidden">
              <LogoImage kind="logogram" alt="" className={`${unit} aspect-square w-auto max-w-none opacity-20 grayscale`} />
            </span>
            <span className="absolute left-1/2 top-full mt-3 -translate-x-1/2 whitespace-nowrap font-mono text-xs text-grey-800">
              {l.cobrandUnit}
            </span>
          </span>
          <PartnerLogo label={p} className={unit} textClassName="text-sm sm:text-xl lg:text-3xl" />
        </div>
      </div>

      <div className="mt-6 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
        {cards.map((c, i) => (
          <UsageCard
            key={i}
            variant={c.variant}
            label={c.variant === 'do' ? b.doLabel : b.dontLabel}
            caption={c.caption}
            previewClassName={`${c.bg} p-4!`}
          >
            {c.node}
          </UsageCard>
        ))}
      </div>
    </BrandBlock>
  );
}
