import { TermsOfServicePage } from '@/components/pages/TermsOfServicePage';
import { termsContent } from '@/i18n/terms';
import { pageMetadata } from '@/i18n/seo';

export const metadata = pageMetadata('id', '/terms-of-service', termsContent.id.title, termsContent.id.metaDescription);

export default function Page() {
  return <TermsOfServicePage locale="id" />;
}
