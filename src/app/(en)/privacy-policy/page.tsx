import { PrivacyPolicyPage } from '@/components/pages/PrivacyPolicyPage';
import { privacyContent } from '@/i18n/privacy';
import { pageMetadata } from '@/i18n/seo';

export const metadata = pageMetadata('en', '/privacy-policy', privacyContent.en.title, privacyContent.en.metaDescription);

export default function Page() {
  return <PrivacyPolicyPage locale="en" />;
}
