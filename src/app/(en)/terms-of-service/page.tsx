import { TermsOfServicePage } from '@/components/pages/TermsOfServicePage';
import { termsContent } from '@/i18n/terms';
import { pageMetadata } from '@/i18n/seo';

export const metadata = pageMetadata('en', '/terms-of-service', termsContent.en.title, termsContent.en.metaDescription);

export default function Page() {
  return <TermsOfServicePage locale="en" />;
}
