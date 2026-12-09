import type { Metadata } from 'next';
import type { Locale } from '@/types';
import { siteConfig } from '@/data/siteConfig';
import { dictionaries } from './dictionaries';
import { alternatesFor, localePath } from './locale';

/** Per-locale SEO copy and metadata builders (design.md 14.7). */
const copy: Record<Locale, { title: string; description: string; ogLocale: string; brandDescription: string }> = {
  en: {
    title: 'Suika Studio — Creative Developer Studio (Web, IoT, Infra & Bots)',
    description:
      'Suika Studio Developer (suikastd.dev) is a creative developer studio and community for building, designing, discussing, learning, and experimenting across Web, IoT, Infrastructure, and multi-functional Bots like Suika Bot & Fekk Saldo.',
    ogLocale: 'en_US',
    brandDescription:
      'Suika Studio brand guidelines: logo usage, colours, typography, naming, and downloadable logo files.',
  },
  id: {
    title: 'Suika Studio — Studio Developer Kreatif (Web, IoT, Infra & Bot)',
    description:
      'Suika Studio Developer (suikastd.dev) adalah studio dan komunitas developer kreatif untuk membangun, mendesain, berdiskusi, belajar, dan bereksperimen di bidang Web, IoT, Infrastruktur, serta Bot serbaguna seperti Suika Bot & Fekk Saldo.',
    ogLocale: 'id_ID',
    brandDescription:
      'Panduan brand Suika Studio: cara memakai logo, warna, tipografi, penulisan nama, dan file logo yang bisa diunduh.',
  },
};

const otherLocale = (locale: Locale): Locale => (locale === 'en' ? 'id' : 'en');

const ogImage = {
  url: '/brand/og-image.png',
  width: 1200,
  height: 630,
  alt: 'Suika Studio — Creative Developer Studio (Web, IoT, Infra & Bots)',
};

/** Metadata shared by every page of a locale; set on its root layout. */
export function rootMetadata(locale: Locale): Metadata {
  const { title, description, ogLocale } = copy[locale];
  return {
    metadataBase: new URL(siteConfig.url),
    title: { default: title, template: '%s | Suika Studio' },
    description,
    applicationName: siteConfig.name,
    keywords: [
      'Suika Studio',
      'Suika Studio Developer',
      'suikastd.dev',
      'Suika Bot',
      'Bot WhatsApp Serbaguna',
      'Bot WhatsApp Indonesia',
      'Multi-functional WhatsApp Bot',
      'Fekk Saldo',
      'Fake Saldo',
      'Generator Saldo Palsu',
      'Simulator Saldo Digital',
      'Digital Balance Simulator',
      'Studio Developer Kreatif',
      'Creative Developer Studio',
      'Komunitas Developer Indonesia',
      'Web Development',
      'IoT',
      'Infrastructure',
    ],
    authors: [{ name: siteConfig.name, url: siteConfig.url }],
    creator: siteConfig.name,
    publisher: siteConfig.name,
    category: 'technology',
    alternates: alternatesFor(locale, '/'),
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, 'max-video-preview': -1, 'max-image-preview': 'large', 'max-snippet': -1 },
    },
    icons: {
      icon: [
        { url: '/favicon.ico', sizes: '64x64', type: 'image/x-icon' },
        { url: '/icon.png', sizes: '192x192', type: 'image/png' },
      ],
      shortcut: '/favicon.ico',
      apple: [{ url: '/apple-icon.png', sizes: '180x180', type: 'image/png' }],
    },
    openGraph: {
      title,
      description,
      url: localePath(locale, '/'),
      siteName: siteConfig.name,
      images: [ogImage],
      locale: ogLocale,
      alternateLocale: [copy[otherLocale(locale)].ogLocale],
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [ogImage.url],
      creator: '@suikastudio',
    },
  };
}

/** Metadata for a sub page (path is locale-neutral, e.g. "/privacy-policy"). */
export function pageMetadata(locale: Locale, path: string, title: string, description: string): Metadata {
  const url = localePath(locale, path);
  return {
    title,
    description,
    alternates: alternatesFor(locale, path),
    openGraph: {
      title: `${title} | Suika Studio`,
      description,
      url,
      siteName: siteConfig.name,
      images: [ogImage],
      locale: copy[locale].ogLocale,
      alternateLocale: [copy[otherLocale(locale)].ogLocale],
      type: 'website',
    },
  };
}

export const brandDescription = (locale: Locale) => copy[locale].brandDescription;

const abs = (path: string) => `${siteConfig.url}${path === '/' ? '' : path}`;

/** Organization + WebSite: on every page of the locale (root layout). */
export function siteJsonLd(locale: Locale) {
  const { description } = copy[locale];
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${siteConfig.url}/#organization`,
        name: siteConfig.name,
        alternateName: ['Suika Studio Developer', 'suikastd.dev'],
        url: siteConfig.url,
        description,
        logo: { '@type': 'ImageObject', url: `${siteConfig.url}/brand/logo-icon.png`, width: 512, height: 512 },
        image: `${siteConfig.url}/brand/og-image.png`,
        sameAs: [siteConfig.links.github, siteConfig.links.instagram, siteConfig.links.tiktok, siteConfig.links.facebook],
      },
      {
        '@type': 'WebSite',
        '@id': `${abs(localePath(locale, '/'))}/#website`,
        url: abs(localePath(locale, '/')),
        name: siteConfig.name,
        alternateName: ['Suika Studio Developer', 'suikastd.dev'],
        description,
        publisher: { '@id': `${siteConfig.url}/#organization` },
        inLanguage: locale,
      },
    ],
  };
}

/** Products + FAQ: home page only. The FAQ mirrors the visible FAQ section (Google requires a match). */
export function homeJsonLd(locale: Locale) {
  const t = dictionaries[locale];
  const author = { '@id': `${siteConfig.url}/#organization` };
  const free = { '@type': 'Offer', price: '0', priceCurrency: 'USD' };
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'SoftwareApplication',
        name: 'Suika Bot',
        url: siteConfig.links.botInvite,
        image: `${siteConfig.url}${siteConfig.projectImages.suikaBot}`,
        applicationCategory: 'CommunicationApplication',
        operatingSystem: 'WhatsApp',
        offers: free,
        description: t.showcaseSection.suikaBot.desc,
        inLanguage: locale,
        author,
      },
      {
        '@type': 'WebApplication',
        name: 'Fekk Saldo',
        url: siteConfig.links.fakeSaldo,
        image: `${siteConfig.url}${siteConfig.projectImages.fakeSaldo}`,
        applicationCategory: 'UtilitiesApplication',
        operatingSystem: 'All',
        offers: free,
        description: t.showcaseSection.fakeSaldo.desc,
        inLanguage: locale,
        author,
      },
      {
        '@type': 'FAQPage',
        '@id': `${abs(localePath(locale, '/'))}/#faq`,
        inLanguage: locale,
        mainEntity: t.faq.items.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: { '@type': 'Answer', text: item.answer },
        })),
      },
    ],
  };
}
