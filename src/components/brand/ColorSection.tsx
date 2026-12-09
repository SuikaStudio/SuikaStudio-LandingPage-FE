import type { Locale } from '@/types';
import { getDictionary } from '@/i18n/getDictionary';
import { logoColors, uiColors } from '@/data/brand';
import { BrandBlock, BrandSection } from './BrandSection';
import { ColorSwatch } from './ColorSwatch';

export function ColorSection({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const b = t.brandPage;
  const c = b.colors;

  return (
    <BrandSection id="colors" title={b.sections.colors}>
      <BrandBlock title={c.logoTitle} desc={c.logoDesc}>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-6 xl:grid-cols-4">
          {logoColors.map((color) => (
            <ColorSwatch key={color.hex} color={color} copyLabel={c.copy} copiedLabel={c.copied} />
          ))}
        </div>
      </BrandBlock>
      <BrandBlock title={c.uiTitle} desc={c.uiDesc}>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-6 xl:grid-cols-4">
          {uiColors.map((color) => (
            <ColorSwatch key={color.name} color={color} copyLabel={c.copy} copiedLabel={c.copied} />
          ))}
        </div>
      </BrandBlock>
    </BrandSection>
  );
}
