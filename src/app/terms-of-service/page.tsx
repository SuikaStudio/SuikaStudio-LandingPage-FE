import type { Metadata } from 'next';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { ScrollToTop } from '@/components/ui/ScrollToTop';
import { LegalDocument } from '@/components/legal/LegalDocument';
import { termsContent } from '@/i18n/terms';
import { TERMS_SECTIONS, termsMeta } from '@/data/terms';

const description = termsContent.en.metaDescription;

export const metadata: Metadata = {
  title: 'Terms of Service',
  description,
  alternates: { canonical: '/terms-of-service' },
  openGraph: { title: 'Terms of Service | Suika Studio', description, url: '/terms-of-service' },
};

export default function TermsOfServicePage() {
  return (
    <div className="relative flex min-h-screen w-full flex-col overflow-x-clip bg-surface text-fg transition-colors selection:bg-brand selection:text-grey-1200">
      <Navbar />
      <main className="w-full flex-1 pb-12 sm:pb-24 px-6 sm:px-10 md:px-14 lg:px-20 xl:px-28 2xl:px-36">
        <LegalDocument ids={TERMS_SECTIONS} content={termsContent} meta={termsMeta} />
      </main>
      <Footer />
      <ScrollToTop />
    </div>
  );
}
