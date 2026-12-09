import { BRAND_SECTIONS } from '@/data/brand';
import type { Locale } from '@/types';
import { getDictionary } from '@/i18n/getDictionary';
import { SectionToc } from '@/components/ui/SectionToc';

export function BrandToc({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  return <SectionToc ids={BRAND_SECTIONS} labels={t.brandPage.sections} label={t.brandPage.tocLabel} />;
}
