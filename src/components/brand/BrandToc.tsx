'use client';

import { useEffect, useRef } from 'react';
import { BRAND_SECTIONS } from '@/data/brand';
import { useLanguage } from '@/i18n/LanguageContext';
import { useActiveBrandSection } from './useActiveBrandSection';

export function BrandToc() {
  const { t } = useLanguage();
  const active = useActiveBrandSection();
  const listRef = useRef<HTMLOListElement>(null);
  const fillRefs = useRef<(HTMLSpanElement | null)[]>([]);

  // Per-section reading progress for the mobile bar, written straight to the DOM to avoid re-renders.
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const anchor = window.innerHeight * 0.35;
      BRAND_SECTIONS.forEach((id, i) => {
        const el = document.getElementById(id);
        const fill = fillRefs.current[i];
        if (!el || !fill) return;
        const rect = el.getBoundingClientRect();
        const progress = Math.min(1, Math.max(0, (anchor - rect.top) / rect.height));
        fill.style.transform = `scaleX(${progress})`;
      });
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  // Keep the active chip visible in the horizontal mobile row.
  useEffect(() => {
    const list = listRef.current;
    const chip = list?.querySelector<HTMLElement>(`a[href="#${active}"]`);
    if (list && chip && list.scrollWidth > list.clientWidth) {
      list.scrollTo({ left: chip.offsetLeft - list.offsetLeft - 24, behavior: 'smooth' });
    }
  }, [active]);

  return (
    <nav
      aria-label={t.brandPage.tocLabel}
      className="sticky top-16 z-30 min-w-0 -mx-6 border-b border-line bg-surface/85 px-6 py-3 backdrop-blur-md sm:top-20 sm:-mx-10 sm:px-10 md:-mx-14 md:px-14 lg:top-28 lg:mx-0 lg:self-start lg:border-0 lg:bg-transparent lg:p-0 lg:backdrop-blur-none"
    >
      <p className="mb-4 hidden font-mono text-xs uppercase tracking-widest text-muted lg:block">{t.brandPage.tocLabel}</p>
      <ol ref={listRef} className="flex gap-2 overflow-x-auto [scrollbar-width:none] lg:flex-col lg:gap-1">
        {BRAND_SECTIONS.map((id, i) => (
          <li key={id} className="shrink-0">
            <a
              href={`#${id}`}
              aria-current={active === id ? 'location' : undefined}
              className={`flex items-center gap-3 rounded-full px-4 py-1.5 text-sm transition-colors ${
                active === id ? 'bg-subtle text-fg' : 'text-muted hover:bg-elevated hover:text-fg'
              }`}
            >
              <span className="font-mono text-xs">{String(i + 1).padStart(2, '0')}</span>
              {t.brandPage.sections[id]}
            </a>
          </li>
        ))}
      </ol>
      <div aria-hidden="true" className="absolute inset-x-6 -bottom-px flex gap-1 sm:inset-x-10 md:inset-x-14 lg:hidden">
        {BRAND_SECTIONS.map((id, i) => (
          <span key={id} className="h-0.5 flex-1 overflow-hidden rounded-full bg-line">
            <span
              ref={(el) => {
                fillRefs.current[i] = el;
              }}
              className="block h-full origin-left rounded-full bg-brand"
              style={{ transform: 'scaleX(0)' }}
            />
          </span>
        ))}
      </div>
    </nav>
  );
}
