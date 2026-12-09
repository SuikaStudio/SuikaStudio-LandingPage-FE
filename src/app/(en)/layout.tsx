import { RootShell, rootViewport } from '@/components/layout/RootShell';
import { rootMetadata } from '@/i18n/seo';

/** Root layout for the English (unprefixed) pages (design.md 14.3). */
export const metadata = rootMetadata('en');
export const viewport = rootViewport;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <RootShell locale="en">{children}</RootShell>;
}
