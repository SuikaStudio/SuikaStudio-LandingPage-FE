import { BrandGuidelinesPage } from '@/components/pages/BrandGuidelinesPage';
import { dictionaries } from '@/i18n/dictionaries';
import { brandDescription, pageMetadata } from '@/i18n/seo';

export const metadata = pageMetadata('id', '/brand-guidelines', dictionaries.id.footer.brandGuidelines, brandDescription('id'));

export default function Page() {
  return <BrandGuidelinesPage locale="id" />;
}
