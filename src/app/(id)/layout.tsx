import { RootShell, rootViewport } from '@/components/layout/RootShell';
import { rootMetadata } from '@/i18n/seo';

/** Root layout for the Indonesian (/id) pages (design.md 14.3). */
export const metadata = rootMetadata('id');
export const viewport = rootViewport;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <RootShell locale="id">{children}</RootShell>;
}
