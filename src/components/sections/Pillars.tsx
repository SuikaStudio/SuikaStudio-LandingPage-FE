'use client';

import { FlowingText } from '@/components/ui/FlowingText';
import { useInView } from '@/components/ui/useInView';

/** The three pillars: revealed one after another (1 -> 2 -> 3) once the grid scrolls into view. */
export function Pillars({ pillars }: { pillars: Array<{ title: string; desc: string }> }) {
  const [ref, visible] = useInView<HTMLDivElement>(0.2);

  return (
    <div ref={ref} className="mt-20 sm:mt-28 grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-14 pt-16 border-t border-line">
      {pillars.map((pillar, idx) => {
        const pillarDelay = idx * 450;
        return (
          <div
            key={idx}
            style={{ transitionDelay: visible ? `${pillarDelay}ms` : '0ms' }}
            className={`flex flex-col group transition-[opacity,translate] duration-700 ease-out ${
              visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
            }`}
          >
            <span className="font-mono text-xs uppercase tracking-widest text-muted mb-4 group-hover:text-fg transition-colors">
              0{idx + 1}
            </span>
            <h3 className="text-xl sm:text-2xl font-heading tracking-tight text-fg group-hover:text-brand-fg transition-colors">
              {pillar.title}
            </h3>
            <p className="mt-3 text-sm sm:text-base text-muted leading-relaxed font-normal">
              <FlowingText text={pillar.desc} active={visible} delayMs={pillarDelay + 150} staggerMs={20} />
            </p>
          </div>
        );
      })}
    </div>
  );
}
