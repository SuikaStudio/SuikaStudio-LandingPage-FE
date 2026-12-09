import { Navbar } from '@/components/layout/Navbar';
import { Hero } from '@/components/sections/Hero';
import { Statement } from '@/components/sections/Statement';
import { Products } from '@/components/sections/Products';
import { Features } from '@/components/sections/Features';
import { Faq } from '@/components/sections/Faq';
import { CommunityCta } from '@/components/sections/CommunityCta';
import { Footer } from '@/components/layout/Footer';
import { CustomCursor } from '@/components/ui/CustomCursor';
import { ScrollToTop } from '@/components/ui/ScrollToTop';
import { ScrollBackdrop } from '@/components/ui/ScrollBackdrop';
import { homeSectionGlow } from '@/data/brand';
import type { Locale } from '@/types';
import { homeJsonLd } from '@/i18n/seo';
import { getDictionary } from '@/i18n/getDictionary';

/** Home page body, shared by `/` and `/id` (design.md 14.3). */
export function HomePage({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  return (
    <div className="relative flex min-h-screen w-full flex-col overflow-x-clip bg-surface text-fg transition-colors selection:bg-brand selection:text-grey-1200">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(homeJsonLd(locale)) }} />
      <ScrollBackdrop glows={homeSectionGlow} />
      {/* Fixed Ambient Dot Grid Layer with 0% to 100% opacity mask */}
      <div className="pointer-events-none fixed inset-0 z-0 bg-grid-ambient" aria-hidden="true" />
      <CustomCursor />
      <div className="relative z-10 flex flex-col min-h-screen w-full">
        <Navbar locale={locale} labels={t.nav} />
        <main className="flex-1 w-full">
          <Hero locale={locale} />
          <Statement locale={locale} />
          <Products locale={locale} />
          <Features locale={locale} />
          <Faq locale={locale} />
          <CommunityCta locale={locale} />
        </main>
        <Footer locale={locale} />
        <ScrollToTop />
      </div>
    </div>
  );
}
