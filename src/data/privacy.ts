import type { LegalMeta } from '@/i18n/legal';

/** Section anchors for /privacy-policy. Language-neutral so links from the subdomains keep working (design.md 11.4). */
export const PRIVACY_SECTIONS = [
  'about',
  'website',
  'fekk-saldo',
  'suika-bot',
  'third-parties',
  'retention',
  'your-rights',
  'security',
  'children',
  'changes',
  'contact',
] as const;
export type PrivacySectionId = (typeof PRIVACY_SECTIONS)[number];

export const privacyMeta: LegalMeta = {
  effective: '2027-01-01',
  updated: '2026-12-09',
  email: 'support@suikastd.dev',
};
