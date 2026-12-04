import type { ReactNode } from 'react';
import type { BrandSectionId } from '@/data/brand';
import { BRAND_SECTIONS } from '@/data/brand';

export function BrandSection({ id, title, children }: { id: BrandSectionId; title: string; children: ReactNode }) {
  const number = String(BRAND_SECTIONS.indexOf(id) + 1).padStart(2, '0');

  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-32 border-t border-line py-18 first:border-t-0 first:pt-0 max-sm:py-12 lg:scroll-mt-28">
      <p className="font-mono text-xs uppercase tracking-widest text-muted">{number}</p>
      <h2 id={`${id}-title`} className="mt-2 text-3xl font-heading tracking-tight text-fg sm:text-h2">
        {title}
      </h2>
      <div className="mt-8 space-y-12 sm:mt-12 sm:space-y-18">{children}</div>
    </section>
  );
}

export function BrandBlock({ title, desc, children }: { title: string; desc?: ReactNode; children: ReactNode }) {
  return (
    <div>
      <h3 className="text-xl font-heading tracking-tight text-fg sm:text-2xl">{title}</h3>
      {desc && <p className="mt-2 max-w-2xl text-base leading-relaxed text-muted sm:text-body">{desc}</p>}
      <div className="mt-6">{children}</div>
    </div>
  );
}
