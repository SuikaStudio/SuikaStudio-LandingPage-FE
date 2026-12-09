'use client';

import { useEffect, useState } from 'react';

/** Characters typed so far; starts counting once `active` is true. */
export function useTypewriter(text: string, { active = true, speedMs = 40, startAt = 0 } = {}) {
  const [count, setCount] = useState(startAt);
  const done = count >= text.length;

  useEffect(() => {
    if (!active || done) return;
    const timer = setTimeout(() => setCount((prev) => prev + 1), speedMs);
    return () => clearTimeout(timer);
  }, [active, done, count, speedMs]);

  return { count, done };
}

/**
 * Caret anchored to a zero-width inline span so it takes no room in the line. Blinks with CSS, no re-renders.
 * `bar` sets the bar width per breakpoint.
 */
export function TypingCaret({ bar = 'w-[3px] sm:w-[5px]' }: { bar?: string }) {
  return (
    <span className="relative" aria-hidden="true">
      <span
        className={`absolute left-1.5 top-1/2 -translate-y-1/2 h-[0.82em] bg-brand animate-cursor-blink motion-reduce:animate-none ${bar}`}
        style={{ animationDuration: '1s' }}
      />
    </span>
  );
}

/**
 * Text being typed without layout shift: the untyped rest is rendered invisible, so every line is laid out at its
 * final width from the first frame. Screen readers get the full text once.
 *
 * `ghost` (above-the-fold titles only, design.md 15.2): the text is typed over a faint copy of itself, so the whole
 * title is readable, and counts for LCP, from the first paint, before hydration. The two layers share one grid cell
 * and wrap identically; the ghost never changes, so nothing visible moves. Its 50% opacity keeps large-text contrast
 * at 3:1 or more in both themes. Below the fold it only adds layout and paint per typed character, so it stays off.
 */
export function TypedText({ text, count, bar, ghost = false }: { text: string; count: number; bar?: string; ghost?: boolean }) {
  const typed = (
    <>
      <span>{text.slice(0, count)}</span>
      <TypingCaret bar={bar} />
      <span className="invisible">{text.slice(count)}</span>
    </>
  );
  return (
    <>
      <span className="sr-only">{text}</span>
      {ghost ? (
        <span aria-hidden="true" className="grid">
          {count < text.length && <span className="[grid-area:1/1] opacity-50">{text}</span>}
          <span className="[grid-area:1/1]">{typed}</span>
        </span>
      ) : (
        <span aria-hidden="true">{typed}</span>
      )}
    </>
  );
}
