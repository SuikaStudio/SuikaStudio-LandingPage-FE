import Image from 'next/image';
import type { Locale } from '@/types';
import { getDictionary } from '@/i18n/getDictionary';
import { APPLICATIONS } from '@/data/brand';
import { BrandSection } from './BrandSection';

/** Full-width photos; the rest pair up in two columns between them (wide, 2, wide, 2, wide). */
const WIDE = new Set<string>(['billboard', 'cobrand', 'keychain']);

export function ApplicationsSection({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const b = t.brandPage;
  const a = b.applications;

  return (
    <BrandSection id="applications" title={b.sections.applications}>
      <div>
        <p className="max-w-2xl text-base leading-relaxed text-muted sm:text-body">{a.desc}</p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 sm:gap-6">
          {APPLICATIONS.map((id) => (
            <div
              key={id}
              className={`relative aspect-[1920/1072] overflow-hidden rounded-xl bg-subtle ${WIDE.has(id) ? 'sm:col-span-2' : ''}`}
            >
              <Image
                src={`/brand/applications/${id}.jpg`}
                alt={a.photos[id]}
                fill
                sizes={WIDE.has(id) ? '(min-width: 1024px) 66vw, 100vw' : '(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw'}
                className="object-cover"
              />
            </div>
          ))}
        </div>
      </div>
    </BrandSection>
  );
}
