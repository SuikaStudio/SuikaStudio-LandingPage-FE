'use client';

import { BRAND_SECTIONS } from '@/data/brand';
import { useLanguage } from '@/i18n/LanguageContext';
import { SectionToc } from '@/components/ui/SectionToc';

export function BrandToc() {
  const { t } = useLanguage();
  return <SectionToc ids={BRAND_SECTIONS} labels={t.brandPage.sections} label={t.brandPage.tocLabel} />;
}
