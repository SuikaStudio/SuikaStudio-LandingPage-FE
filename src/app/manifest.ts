import type { MetadataRoute } from 'next';
import { siteConfig } from '@/data/siteConfig';

export const dynamic = 'force-static';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${siteConfig.name} — Creative Developer Studio (Web, IoT, Infra & Bots)`,
    short_name: siteConfig.name,
    description:
      'Suika Studio is a creative developer studio and community for building, experimenting, and shipping Web apps, IoT, Infrastructure, and multi-functional WhatsApp Bots (Suika Bot & Fekk Saldo).',
    start_url: '/',
    display: 'standalone',
    background_color: '#121317',
    theme_color: '#121317',
    icons: [
      {
        src: '/favicon.ico',
        sizes: '64x64',
        type: 'image/x-icon',
      },
      // Quantized copies of /brand/logo-icon.png (50 KB instead of 351 KB); the original stays as the brand download.
      {
        src: '/web/icon-192.png',
        sizes: '192x192',
        type: 'image/png',
        purpose: 'any',
      },
      {
        src: '/web/icon-512.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'maskable',
      },
      {
        src: '/web/icon-512.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'any',
      },
    ],
  };
}

