'use client';

import type { ReactNode } from 'react';
import { TypedText, useTypewriter } from '@/components/ui/Typewriter';

/**
 * The only client part of the hero: types the title, then sets `data-typed` so the server-rendered logo, subtitle
 * and buttons fade in through `group-data-[typed=true]/hero:` classes (design.md 14.4).
 */
export function HeroReveal({ title, logo, children }: { title: string; logo: ReactNode; children: ReactNode }) {
  const { count, done } = useTypewriter(title, { speedMs: 40, startAt: 1 });

  return (
    <div data-typed={done} className="group/hero mx-auto flex w-full max-w-7xl flex-col items-center text-center my-auto">
      {logo}
      <h1 className="max-w-6xl w-full text-4xl sm:text-6xl md:text-h1 lg:text-display short:text-h1 font-heading tracking-tight text-fg leading-[1.08]">
        <TypedText text={title} count={count} ghost />
      </h1>
      {children}
    </div>
  );
}
