import type { Metadata } from 'next';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { ScrollToTop } from '@/components/ui/ScrollToTop';
import { LegalDocument } from '@/components/legal/LegalDocument';
import { privacyContent } from '@/i18n/privacy';
import { PRIVACY_SECTIONS, privacyMeta } from '@/data/privacy';

const description = privacyContent.en.metaDescription;

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description,
  alternates: { canonical: '/privacy-policy' },
  openGraph: { title: 'Privacy Policy | Suika Studio', description, url: '/privacy-policy' },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="relative flex min-h-screen w-full flex-col overflow-x-clip bg-surface text-fg transition-colors selection:bg-brand selection:text-grey-1200">
      <Navbar />
      <main className="w-full flex-1 pb-12 sm:pb-24 px-6 sm:px-10 md:px-14 lg:px-20 xl:px-28 2xl:px-36">
        <LegalDocument ids={PRIVACY_SECTIONS} content={privacyContent} meta={privacyMeta} />
      </main>
      <Footer />
      <ScrollToTop />
    </div>
  );
}
