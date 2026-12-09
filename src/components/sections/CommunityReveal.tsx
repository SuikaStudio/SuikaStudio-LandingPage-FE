'use client';

import type { ReactNode } from 'react';
import { TypedText, useTypewriter } from '@/components/ui/Typewriter';
import { useInView } from '@/components/ui/useInView';

/**
 * Client part of the community CTA: once in view, types the title, then sets `data-typed` so the server-rendered
 * tag, subtitle and buttons fade in through `group-data-[typed=true]/cta:` classes.
 */
export function CommunityReveal({ title, tag, children }: { title: string; tag: ReactNode; children: ReactNode }) {
  const [ref, inView] = useInView<HTMLDivElement>(0.25);
  const { count, done } = useTypewriter(title, { active: inView, speedMs: 25 });

  return (
    <div ref={ref} data-typed={done} className="group/cta mx-auto max-w-3xl">
      {tag}
      <h2 className="mt-3 text-3xl sm:text-5xl font-heading tracking-tight text-fg">
        <TypedText text={title} count={count} bar="w-[3px] sm:w-[4px]" />
      </h2>
      {children}
    </div>
  );
}
