import type { LegalMeta } from '@/i18n/legal';

/** Section anchors for /terms-of-service. Language-neutral so links from the subdomains keep working (design.md 12.2). */
export const TERMS_SECTIONS = [
  'about',
  'general',
  'website',
  'fekk-saldo',
  'suika-bot',
  'ai',
  'donations',
  'intellectual-property',
  'disclaimer',
  'liability',
  'termination',
  'governing-law',
  'changes',
  'contact',
] as const;
export type TermsSectionId = (typeof TERMS_SECTIONS)[number];

export const termsMeta: LegalMeta = {
  effective: '2027-01-01',
  updated: '2026-12-05',
  email: 'support@suikastd.dev',
};
