'use client';

import { useMemo } from 'react';
import { useActiveSection } from './useActiveSection';

const glow = ([a, b]: readonly [string, string]) =>
  [
    `radial-gradient(70% 55% at 100% 0%, color-mix(in oklab, ${a} 24%, transparent), transparent 70%)`,
    `radial-gradient(60% 50% at 0% 100%, color-mix(in oklab, ${b} 18%, transparent), transparent 70%)`,
  ].join(', ');

/**
 * Fixed colour wash that changes with the section in view (design.md 10.13, 10.19).
 * Gradients can't be transitioned, so each section gets its own layer and they crossfade.
 * Content above it needs `relative z-10` (or higher) to paint on top.
 */
export function ScrollBackdrop<T extends string>({ glows }: { glows: Record<T, readonly [string, string]> }) {
  const ids = useMemo(() => Object.keys(glows) as T[], [glows]);
  const active = useActiveSection(ids);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0">
      {ids.map((id) => (
        <div
          key={id}
          className={`absolute inset-0 transition-opacity duration-1000 ease-out motion-reduce:transition-none ${
            active === id ? 'opacity-100' : 'opacity-0'
          }`}
          style={{ backgroundImage: glow(glows[id]) }}
        />
      ))}
    </div>
  );
}
