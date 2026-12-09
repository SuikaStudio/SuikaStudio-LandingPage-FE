import type { MetadataRoute } from 'next';
import { siteConfig } from '@/data/siteConfig';
import { LOCALES, localePath } from '@/i18n/locale';

export const dynamic = 'force-static';

const pages: Array<{ path: string; changeFrequency: 'weekly' | 'monthly' | 'yearly'; priority: number }> = [
  { path: '/', changeFrequency: 'weekly', priority: 1 },
  { path: '/brand-guidelines', changeFrequency: 'monthly', priority: 0.5 },
  { path: '/privacy-policy', changeFrequency: 'yearly', priority: 0.3 },
  { path: '/terms-of-service', changeFrequency: 'yearly', priority: 0.3 },
];

const abs = (path: string) => `${siteConfig.url}${path === '/' ? '' : path}`;

/** Every page in both locales, each listing its language alternates (design.md 14.7). */
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return pages.flatMap(({ path, changeFrequency, priority }) =>
    LOCALES.map((locale) => ({
      url: abs(localePath(locale, path)),
      lastModified,
      changeFrequency,
      priority,
      alternates: {
        languages: Object.fromEntries(LOCALES.map((l) => [l, abs(localePath(l, path))])),
      },
    })),
  );
}
