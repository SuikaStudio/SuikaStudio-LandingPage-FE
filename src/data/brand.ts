import type { CSSProperties } from 'react';

export const BRAND_SECTIONS = ['logo', 'colors', 'typography', 'naming', 'applications', 'downloads'] as const;
export type BrandSectionId = (typeof BRAND_SECTIONS)[number];

export interface BrandColor {
  name: string;
  hex: string;
}

export const logoColors: BrandColor[] = [
  { name: 'Merah Semangka', hex: '#EE1A22' },
  { name: 'Hijau Suika', hex: '#B4E41C' },
  { name: 'Krem Biji', hex: '#F4ECC4' },
  { name: 'Garis Arang', hex: '#121317' },
];

export const uiColors: BrandColor[] = [
  { name: 'Surface', hex: '#FFFFFF' },
  { name: 'Elevated', hex: '#F8F9FC' },
  { name: 'Text', hex: '#202124' },
  { name: 'Muted', hex: '#45474D' },
  { name: 'Border', hex: '#767676' },
  { name: 'Accent', hex: '#121317' },
  { name: 'Brand', hex: '#B4E41C' },
  { name: 'Brand Text', hex: '#617B0F' },
];

export type LogoTone = 'light' | 'dark';

export const logoFiles = {
  horizontal: { light: '/brand/logo-light.png', dark: '/brand/logo-dark.png' },
  vertical: { light: '/brand/logo-title-down.png', dark: '/brand/logo-title-down-dark.png' },
  logogram: '/brand/logo-icon.png',
} as const;

/** Lighter WebP copies used to display the logos on the page; downloads keep the original PNGs (logoDownloads). */
export const logoDisplayFiles = {
  horizontal: { light: '/web/logo-light.webp', dark: '/web/logo-dark.webp' },
  vertical: { light: '/web/logo-title-down-256.webp', dark: '/web/logo-title-down-dark-256.webp' },
  logogram: '/web/logo-icon-256.webp',
} as const;

/** Wordmark colour inside each horizontal/vertical variant, measured from the PNGs. */
export const wordmarkColor: Record<LogoTone, string> = {
  light: '#000000',
  dark: '#FFFFFF',
};

/** Horizontal lockup parts as % of the image width, measured from the alpha channel of logo-light.png. */
export const logoAnatomy = {
  logogram: { left: 1.4, width: 38.9 },
  wordmark: { left: 41.8, width: 56.5 },
};

export const LOGO_RULES = {
  clearSpaceRatio: 0.25,
  minHorizontalPx: 120,
  minLogogramPx: 24,
};

export type LockupKind = 'horizontal' | 'vertical' | 'logogram';

export interface LogoDownload {
  file: string;
  lockup: LockupKind;
  width: number;
  height: number;
  sizeKb: number;
  tone: LogoTone;
}

export const logoDownloads: LogoDownload[] = [
  { file: '/brand/logo-light.png', lockup: 'horizontal', width: 512, height: 197, sizeKb: 104, tone: 'light' },
  { file: '/brand/logo-dark.png', lockup: 'horizontal', width: 512, height: 199, sizeKb: 106, tone: 'dark' },
  { file: '/brand/logo-title-down.png', lockup: 'vertical', width: 1024, height: 1024, sizeKb: 713, tone: 'light' },
  { file: '/brand/logo-title-down-dark.png', lockup: 'vertical', width: 1024, height: 1024, sizeKb: 581, tone: 'dark' },
  { file: '/brand/logo-icon.png', lockup: 'logogram', width: 512, height: 512, sizeKb: 350, tone: 'light' },
];

/** Background steps for the legibility strip, light to dark, all from the grey palette. */
export const contrastBackgrounds = ['#FFFFFF', '#EFF2F7', '#CDD4DC', '#B2BBC5', '#767676', '#45474D', '#212226', '#121317'];

/** How a misuse preview is built: the plain lockup, or one assembled from cropped parts of it. */
export type MisuseKind = 'image' | 'swap' | 'retype' | 'proportion' | 'letter';

export interface LogoMisuse {
  kind?: MisuseKind;
  tone: LogoTone;
  previewClassName: string;
  imageClassName?: string;
  imageStyle?: CSSProperties;
}

const busyPattern =
  'bg-[repeating-conic-gradient(var(--color-grey-1200)_0_25%,var(--color-grey-0)_0_50%)] bg-size-[24px_24px]';

/** Deliberately wrong renderings for the "don't" grid, in the same order as the i18n `donts` list. */
export const logoMisuses: LogoMisuse[] = [
  { tone: 'light', previewClassName: 'bg-grey-0', imageClassName: '-rotate-12' },
  { tone: 'light', previewClassName: 'bg-grey-0', imageClassName: 'scale-x-140 scale-y-75' },
  { tone: 'light', previewClassName: 'bg-grey-0', imageClassName: 'hue-rotate-180' },
  { tone: 'light', previewClassName: 'bg-grey-0', imageStyle: { filter: 'drop-shadow(6px 8px 6px rgb(0 0 0 / 0.45))' } },
  { tone: 'light', previewClassName: 'bg-grey-0', imageClassName: 'aspect-square max-w-28! rounded-full border-4 border-grey-1200 bg-grey-20 object-contain p-3' },
  { tone: 'dark', previewClassName: 'bg-grey-50' },
  { kind: 'swap', tone: 'light', previewClassName: 'bg-grey-0' },
  { kind: 'retype', tone: 'light', previewClassName: 'bg-grey-0' },
  { kind: 'proportion', tone: 'light', previewClassName: 'bg-grey-0' },
  { tone: 'light', previewClassName: 'bg-grey-0', imageClassName: 'max-w-56! translate-x-1/3 translate-y-1/4' },
  { tone: 'light', previewClassName: busyPattern },
  { tone: 'light', previewClassName: 'bg-grey-0', imageClassName: 'opacity-30' },
];

/** Same idea for the logogram on its own, in the order of the i18n `logogramDonts` list. */
export const logogramMisuses: LogoMisuse[] = [
  { tone: 'light', previewClassName: 'bg-grey-0', imageClassName: 'rotate-45' },
  { tone: 'light', previewClassName: 'bg-grey-0', imageClassName: '-scale-x-100' },
  { tone: 'light', previewClassName: 'bg-grey-0', imageClassName: 'scale-x-150 scale-y-75' },
  { tone: 'light', previewClassName: 'bg-grey-0', imageClassName: 'hue-rotate-90' },
  { tone: 'light', previewClassName: 'bg-grey-1200', imageStyle: { filter: 'drop-shadow(0 0 12px rgb(255 255 255 / 0.9))' } },
  { tone: 'light', previewClassName: 'bg-grey-0', imageClassName: 'h-12! w-24! object-cover object-top' },
  { tone: 'light', previewClassName: 'bg-grey-0', imageClassName: 'brightness-0' },
  { kind: 'letter', tone: 'light', previewClassName: 'bg-grey-0' },
];

export interface NamingExample {
  text: string;
  correct: boolean;
  mono?: boolean;
}

export const namingExamples: NamingExample[] = [
  { text: 'Suika Studio', correct: true },
  { text: 'suikastd.dev', correct: true, mono: true },
  { text: 'SuikaStudio', correct: false },
  { text: 'suika studio', correct: false },
  { text: 'SUIKA STUDIO', correct: false },
];

/** Photo gallery order. Files live at public/brand/applications/<id>.jpg (1920px wide). */
export const APPLICATIONS = ['billboard', 'posters', 'sticker', 'cobrand', 'tote', 'shirt', 'keychain'] as const;
export type ApplicationId = (typeof APPLICATIONS)[number];

export const [watermelonRed, suikaGreen, seedCream] = logoColors.map((c) => c.hex);

/** Two logo colours per section for the scroll backdrop (design.md 10.13): top-right glow, bottom-left glow. */
export const sectionGlow: Record<BrandSectionId, [string, string]> = {
  logo: [watermelonRed, suikaGreen],
  colors: [suikaGreen, seedCream],
  typography: [seedCream, watermelonRed],
  naming: [suikaGreen, watermelonRed],
  applications: [seedCream, suikaGreen],
  downloads: [watermelonRed, seedCream],
};

/** Same wash on the landing page, keyed by the home section ids in page order (design.md 10.19). */
export const homeSectionGlow = {
  hero: [watermelonRed, suikaGreen],
  manifesto: [suikaGreen, seedCream],
  showcase: [seedCream, watermelonRed],
  about: [suikaGreen, watermelonRed],
  faq: [watermelonRed, seedCream],
  community: [suikaGreen, seedCream],
} as const satisfies Record<string, readonly [string, string]>;

export const fontCreditUrl = 'https://www.hanodedfonts.com';

export function hexToRgb(hex: string): [number, number, number] {
  const n = parseInt(hex.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function luminance(hex: string) {
  const [r, g, b] = hexToRgb(hex).map((c) => {
    const v = c / 255;
    return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function contrastRatio(a: string, b: string) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

export function bestLogoTone(background: string): LogoTone {
  return contrastRatio(wordmarkColor.light, background) >= contrastRatio(wordmarkColor.dark, background)
    ? 'light'
    : 'dark';
}
