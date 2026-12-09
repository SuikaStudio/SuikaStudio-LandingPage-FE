import type { Locale } from '@/types';
import { getDictionary } from '@/i18n/getDictionary';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { ScrollToTop } from '@/components/ui/ScrollToTop';
import { LegalDocument } from '@/components/legal/LegalDocument';
import { privacyContent } from '@/i18n/privacy';
import { PRIVACY_SECTIONS, privacyMeta } from '@/data/privacy';

/** Page body, shared by both locales (design.md 14.3). */
export function PrivacyPolicyPage({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  return (
    <div className="relative flex min-h-screen w-full flex-col overflow-x-clip bg-surface text-fg transition-colors selection:bg-brand selection:text-grey-1200">
      <Navbar locale={locale} labels={t.nav} />
      <main className="w-full flex-1 pb-12 sm:pb-24 px-6 sm:px-10 md:px-14 lg:px-20 xl:px-28 2xl:px-36">
        <LegalDocument ids={PRIVACY_SECTIONS} content={privacyContent} meta={privacyMeta} locale={locale} />
      </main>
      <Footer locale={locale} />
      <ScrollToTop />
    </div>
  );
}
