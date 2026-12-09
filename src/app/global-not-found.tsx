import type { Metadata } from 'next';
import { RootShell, rootViewport } from '@/components/layout/RootShell';
import { NotFoundPage } from '@/components/pages/NotFoundPage';

/**
 * 404 for every unknown URL: with two root layouts there is no single layout to build it from (design.md 14.3).
 * Unknown URLs under /id get the Indonesian version from /id/404.html instead (design.md 16.2).
 */
export const metadata: Metadata = {
  title: '404 — Page not found | Suika Studio',
  robots: { index: false, follow: true },
};
export const viewport = rootViewport;

export default function GlobalNotFound() {
  return (
    <RootShell locale="en">
      <NotFoundPage locale="en" />
    </RootShell>
  );
}
