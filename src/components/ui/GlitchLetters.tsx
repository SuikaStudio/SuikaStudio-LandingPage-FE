'use client';

import { useEffect, useRef, useState } from 'react';

const GLYPHS = '01<>/{}[]#$%&*+=_';
const BURST_EVERY_MS = 1000;
const GLYPH_MS = 45;
const GLYPHS_PER_BURST = 5;
const MAX_LETTERS_PER_BURST = 3;

/** Letter index -> the code glyph currently shown in its place. */
type Glitches = Record<number, string>;

const randomGlyph = () => GLYPHS[Math.floor(Math.random() * GLYPHS.length)];

/** Picks 1..max distinct items at random. */
function pickSome(items: number[], max: number) {
  const pool = [...items];
  const count = 1 + Math.floor(Math.random() * Math.min(max, pool.length));
  return Array.from({ length: count }, () => pool.splice(Math.floor(Math.random() * pool.length), 1)[0]);
}

/**
 * A row of letters that float in a slow wave, with 1-3 letters now and then
 * flickering through code glyphs (design.md 10.20).
 */
export function GlitchLetters({ text, className }: { text: string; className?: string }) {
  const rowRef = useRef<HTMLDivElement>(null);
  const [glitches, setGlitches] = useState<Glitches>({});
  const chars = text.split('');

  useEffect(() => {
    const row = rowRef.current;
    if (!row || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const letters = text.split('').flatMap((c, i) => (c.trim() ? [i] : []));
    let interval: number | undefined;
    const steps: number[] = [];

    const burst = () => {
      steps.length = 0;
      const targets = pickSome(letters, MAX_LETTERS_PER_BURST);
      for (let step = 0; step <= GLYPHS_PER_BURST; step++) {
        steps.push(
          window.setTimeout(
            () =>
              setGlitches(
                step === GLYPHS_PER_BURST ? {} : Object.fromEntries(targets.map((i) => [i, randomGlyph()])),
              ),
            step * GLYPH_MS,
          ),
        );
      }
    };

    const stop = () => {
      window.clearInterval(interval);
      interval = undefined;
      steps.splice(0).forEach((id) => window.clearTimeout(id));
      setGlitches({});
    };

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && interval === undefined) {
        interval = window.setInterval(burst, BURST_EVERY_MS);
      } else if (!entry.isIntersecting) {
        stop();
      }
    });
    observer.observe(row);

    return () => {
      observer.disconnect();
      stop();
    };
  }, [text]);

  return (
    <div ref={rowRef} className={className}>
      <span className="sr-only">{text}</span>
      {chars.map((char, i) => {
        const glyph = glitches[i];
        return (
          <span
            key={i}
            aria-hidden
            className="relative inline-block leading-none animate-letter-float motion-reduce:animate-none"
            style={{ animationDelay: `${-i * 0.45}s` }}
          >
            <span className={glyph ? 'invisible' : undefined}>{char}</span>
            {glyph && (
              <span className="absolute inset-0 flex items-center justify-center font-mono text-brand-fg">{glyph}</span>
            )}
          </span>
        );
      })}
    </div>
  );
}
