import Link from 'next/link';
import type { Locale } from '@/types';
import { getDictionary } from '@/i18n/getDictionary';
import { localePath } from '@/i18n/locale';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';

/** 404 body, shared by the global 404 (en) and /id/404 (id) (design.md 16.2). */
export function NotFoundPage({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const other: Locale = locale === 'id' ? 'en' : 'id';
  return (
    <div className="relative flex min-h-screen w-full flex-col overflow-x-clip bg-surface text-fg transition-colors selection:bg-brand selection:text-grey-1200">
      <Navbar locale={locale} labels={t.nav} />
      <main className="flex w-full flex-1 flex-col items-center justify-center px-6 py-24 sm:py-32 text-center">
        <p className="font-mono text-xs uppercase tracking-widest text-muted">404</p>
        <h1 className="mt-4 text-4xl sm:text-h2 font-heading tracking-tight text-fg">{t.notFound.title}</h1>
        <p className="mt-4 max-w-md text-base sm:text-body text-muted">{t.notFound.description}</p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Link
            href={localePath(locale, '/')}
            className="inline-flex items-center rounded-full bg-accent px-8 py-4 text-sm sm:text-base font-heading text-on-accent hover:opacity-90 transition-opacity"
          >
            {t.notFound.homeBtn}
          </Link>
          <Link
            href={localePath(other, '/')}
            lang={other}
            className="inline-flex items-center rounded-full border border-line bg-elevated px-8 py-4 text-sm sm:text-base font-heading text-fg hover:bg-subtle transition-colors"
          >
            {t.notFound.otherHomeBtn}
          </Link>
        </div>
      </main>
      <Footer locale={locale} />
    </div>
  );
}
