import { BrandGuidelinesPage } from '@/components/pages/BrandGuidelinesPage';
import { dictionaries } from '@/i18n/dictionaries';
import { brandDescription, pageMetadata } from '@/i18n/seo';

export const metadata = pageMetadata('en', '/brand-guidelines', dictionaries.en.footer.brandGuidelines, brandDescription('en'));

export default function Page() {
  return <BrandGuidelinesPage locale="en" />;
}
