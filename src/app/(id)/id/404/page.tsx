import type { Metadata } from 'next';
import { NotFoundPage } from '@/components/pages/NotFoundPage';

/** Built as out/id/404.html: Cloudflare Pages serves it, with status 404, for unknown URLs under /id (design.md 16.2). */
export const metadata: Metadata = {
  title: '404 — Halaman tidak ditemukan',
  robots: { index: false, follow: true },
};

export default function Page() {
  return <NotFoundPage locale="id" />;
}
