import type { Locale } from '@/types';
import { getDictionary } from '@/i18n/getDictionary';
import {
  LOGO_RULES,
  bestLogoTone,
  contrastBackgrounds,
  contrastRatio,
  logoAnatomy,
  logoMisuses,
  logogramMisuses,
  wordmarkColor,
} from '@/data/brand';
import { BrandBlock, BrandSection } from './BrandSection';
import { LogoImage } from './LogoImage';
import { CobrandBlock } from './CobrandBlock';
import { MisusePreview } from './MisusePreview';
import { UsageCard } from './UsageCard';

const LOCKUPS = ['horizontal', 'vertical', 'logogram'] as const;
const hatch = 'bg-[repeating-linear-gradient(135deg,var(--color-grey-200)_0_1px,transparent_1px_8px)]';

export function LogoSection({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const b = t.brandPage;
  const l = b.logo;

  return (
    <BrandSection id="logo" title={b.sections.logo}>
      <BrandBlock title={l.anatomyTitle} desc={l.anatomyDesc}>
        <div className="rounded-xl border border-line bg-grey-0 px-6 py-8 sm:px-16 sm:py-18">
          <div className="relative mx-auto max-w-xl pb-12">
            <LogoImage className="h-auto w-full" />
            {(['logogram', 'wordmark'] as const).map((part) => (
              <div
                key={part}
                className="absolute bottom-0 flex flex-col items-center gap-2"
                style={{ left: `${logoAnatomy[part].left}%`, width: `${logoAnatomy[part].width}%` }}
              >
                <span className="h-2 w-full border-x border-b border-grey-300" />
                <span className="font-mono text-xs text-grey-800">{l[part]}</span>
              </div>
            ))}
          </div>
        </div>
      </BrandBlock>

      <BrandBlock title={l.lockupsTitle}>
        <div className="grid gap-6 md:grid-cols-3">
          {LOCKUPS.map((kind) => (
            <div key={kind} className="flex flex-col overflow-hidden rounded-xl border border-line bg-elevated">
              <div className="flex h-40 items-center justify-center bg-grey-0 p-6 sm:h-56 sm:p-8">
                <LogoImage
                  kind={kind}
                  className={kind === 'horizontal' ? 'h-auto w-full max-w-56' : kind === 'vertical' ? 'h-28 w-28 sm:h-40 sm:w-40' : 'h-16 w-16 sm:h-24 sm:w-24'}
                />
              </div>
              <div className="p-4 sm:p-6">
                <p className="font-heading text-fg">{l.lockups[kind].title}</p>
                <p className="mt-2 text-sm leading-relaxed text-muted">{l.lockups[kind].desc}</p>
              </div>
            </div>
          ))}
        </div>
      </BrandBlock>

      <CobrandBlock locale={locale} />

      <div className="grid gap-18 lg:grid-cols-2 lg:gap-6">
        <BrandBlock title={l.clearSpaceTitle} desc={l.clearSpaceDesc}>
          <div className="flex h-56 items-center justify-center rounded-xl border border-line bg-grey-0 p-6 sm:h-72 sm:p-8">
            {/*
              The logo follows the width, so x is derived from it: x = 0.25 × logo height
              = 0.25 × (197/512) × logo width, which works out to ≈8% of the diagram width.
            */}
            <div className="@container w-full max-w-72">
              <div className={`relative p-[8cqw] ${hatch}`}>
                <span className="absolute left-1/2 top-0 flex h-[8cqw] -translate-x-1/2 items-center font-mono text-xs text-grey-800">x</span>
                <span className="absolute left-0 top-1/2 flex w-[8cqw] -translate-y-1/2 justify-center font-mono text-xs text-grey-800">x</span>
                <div className="bg-grey-0 outline outline-1 outline-dashed outline-grey-300">
                  <LogoImage className="block h-auto w-full" />
                </div>
              </div>
            </div>
          </div>
          <p className="mt-4 font-mono text-xs text-muted">x = {LOGO_RULES.clearSpaceRatio * 100}% × logogram</p>
        </BrandBlock>

        <BrandBlock title={l.minSizeTitle} desc={l.minSizeDesc}>
          <div className="grid h-48 grid-cols-2 overflow-hidden rounded-xl border border-line bg-grey-0 sm:h-72">
            <div className="flex flex-col items-center justify-center gap-4 border-r border-grey-100 p-6">
              <LogoImage style={{ width: LOGO_RULES.minHorizontalPx, height: 'auto' }} />
              <span className="font-mono text-xs text-grey-800">{LOGO_RULES.minHorizontalPx}px</span>
            </div>
            <div className="flex flex-col items-center justify-center gap-4 p-6">
              <LogoImage kind="logogram" style={{ width: LOGO_RULES.minLogogramPx, height: LOGO_RULES.minLogogramPx }} />
              <span className="font-mono text-xs text-grey-800">{LOGO_RULES.minLogogramPx}px</span>
            </div>
          </div>
        </BrandBlock>
      </div>

      <BrandBlock title={l.backgroundsTitle} desc={l.backgroundsDesc}>
        <div className="grid grid-cols-2 overflow-hidden rounded-xl border border-line sm:grid-cols-4">
          {contrastBackgrounds.map((bg) => {
            const tone = bestLogoTone(bg);
            const ratio = contrastRatio(wordmarkColor[tone], bg);
            return (
              <div key={bg} className="flex h-28 flex-col justify-between p-3 sm:h-40 sm:p-4" style={{ backgroundColor: bg }}>
                <LogoImage tone={tone} className="mt-2 h-auto w-full max-w-24 self-center sm:mt-4 sm:max-w-32" />
                <p className={`flex flex-wrap justify-between gap-x-2 font-mono text-xs ${tone === 'light' ? 'text-grey-1200' : 'text-grey-0'}`}>
                  <span>{bg}</span>
                  <span>{ratio.toFixed(1)}:1</span>
                </p>
              </div>
            );
          })}
        </div>
      </BrandBlock>

      <BrandBlock title={l.dontsTitle}>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {logoMisuses.map((m, i) => (
            <UsageCard key={i} variant="dont" label={b.dontLabel} caption={l.donts[i]} previewClassName={m.previewClassName}>
              <MisusePreview misuse={m} />
            </UsageCard>
          ))}
        </div>
      </BrandBlock>

      <BrandBlock title={l.logogramDontsTitle} desc={l.logogramDontsDesc}>
        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {logogramMisuses.map((m, i) => (
            <UsageCard key={i} variant="dont" label={b.dontLabel} caption={l.logogramDonts[i]} previewClassName={m.previewClassName}>
              <MisusePreview misuse={m} logogram />
            </UsageCard>
          ))}
        </div>
      </BrandBlock>
    </BrandSection>
  );
}
