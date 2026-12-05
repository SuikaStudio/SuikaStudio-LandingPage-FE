import type { Metadata } from 'next';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { ScrollToTop } from '@/components/ui/ScrollToTop';
import { BrandBackdrop } from '@/components/brand/BrandBackdrop';
import { BrandHeader } from '@/components/brand/BrandHeader';
import { BrandToc } from '@/components/brand/BrandToc';
import { LogoSection } from '@/components/brand/LogoSection';
import { ColorSection } from '@/components/brand/ColorSection';
import { TypographySection } from '@/components/brand/TypographySection';
import { NamingSection } from '@/components/brand/NamingSection';
import { ApplicationsSection } from '@/components/brand/ApplicationsSection';
import { DownloadSection } from '@/components/brand/DownloadSection';

const description =
  'Suika Studio brand guidelines: logo usage, colours, typography, naming, and downloadable logo files.';

export const metadata: Metadata = {
  title: 'Brand Guidelines',
  description,
  alternates: { canonical: '/brand-guidelines' },
  openGraph: { title: 'Brand Guidelines | Suika Studio', description, url: '/brand-guidelines' },
};

export default function BrandGuidelinesPage() {
  return (
    <div className="relative flex min-h-screen w-full flex-col overflow-x-clip bg-surface text-fg transition-colors selection:bg-brand selection:text-grey-1200">
      <BrandBackdrop />
      <Navbar />
      <main className="relative z-10 w-full flex-1 pb-12 sm:pb-24 px-6 sm:px-10 md:px-14 lg:px-20 xl:px-28 2xl:px-36">
        <BrandHeader />
        <div className="grid grid-cols-[minmax(0,1fr)] gap-12 pt-12 lg:grid-cols-[200px_minmax(0,1fr)] lg:gap-16 lg:pt-18">
          <BrandToc />
          <div className="min-w-0 max-w-5xl">
            <LogoSection />
            <ColorSection />
            <TypographySection />
            <NamingSection />
            <ApplicationsSection />
            <DownloadSection />
          </div>
        </div>
      </main>
      <div className="relative z-10">
        <Footer />
      </div>
      <ScrollToTop />
    </div>
  );
}
