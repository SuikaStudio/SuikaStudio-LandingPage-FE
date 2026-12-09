import { PrivacyPolicyPage } from '@/components/pages/PrivacyPolicyPage';
import { privacyContent } from '@/i18n/privacy';
import { pageMetadata } from '@/i18n/seo';

export const metadata = pageMetadata('id', '/privacy-policy', privacyContent.id.title, privacyContent.id.metaDescription);

export default function Page() {
  return <PrivacyPolicyPage locale="id" />;
}
