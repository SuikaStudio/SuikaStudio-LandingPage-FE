'use client';

import { useState, useEffect, useRef } from 'react';

interface FlowingTextProps {
  text: string;
  prefix?: string;
  suffix?: string;
  staggerMs?: number;
  delayMs?: number;
  active?: boolean;
}

export function FlowingText({
  text,
  prefix = '',
  suffix = '',
  staggerMs = 24,
  delayMs = 0,
  active,
}: FlowingTextProps) {
  const [observedVisible, setObservedVisible] = useState(false);
  const containerRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (active !== undefined) return;
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setObservedVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [active]);

  const isVisible = active !== undefined ? active : observedVisible;

  const fullText = `${prefix}${text}${suffix}`;
  const words = fullText.split(' ');

  return (
    <span ref={containerRef} className="inline">
      {words.map((word, idx) => (
        <span key={idx} className="inline">
          <span
            style={{
              transitionDelay: isVisible ? `${delayMs + idx * staggerMs}ms` : '0ms',
            }}
            // Phones: fade only. Sliding or blurring dozens of words at once gives each its own moving layer and
            // drops frames on phones; the slide and blur start from md (design.md 15.3).
            // No permanent will-change; the browser promotes layers only while the transition runs.
            className={`inline-block transition-opacity md:transition-[opacity,translate,filter] duration-500 ease-out motion-reduce:transition-none ${
              isVisible
                ? 'opacity-100 md:translate-y-0 md:blur-none'
                : 'opacity-0 md:translate-y-2.5 md:blur-[3px]'
            }`}
          >
            {word}
          </span>
          {idx < words.length - 1 ? ' ' : ''}
        </span>
      ))}
    </span>
  );
}

