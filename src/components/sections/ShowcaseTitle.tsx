'use client';

import { TypedText, useTypewriter } from '@/components/ui/Typewriter';
import { useInView } from '@/components/ui/useInView';

/** Showcase heading, typed once it scrolls into view. */
export function ShowcaseTitle({ text }: { text: string }) {
  const [ref, inView] = useInView<HTMLDivElement>(0.2);
  const { count } = useTypewriter(text, { active: inView, speedMs: 25 });

  return (
    <div ref={ref} className="mt-3">
      <h2 className="text-3xl sm:text-5xl lg:text-6xl font-heading tracking-tight text-fg">
        <TypedText text={text} count={count} bar="w-[3px] sm:w-[4px]" />
      </h2>
    </div>
  );
}
