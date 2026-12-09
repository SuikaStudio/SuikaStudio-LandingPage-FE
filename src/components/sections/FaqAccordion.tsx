'use client';

import { useState } from 'react';
import { Plus } from 'lucide-react';

/** Accordion list; every answer stays in the DOM (also when closed) so it is indexed. First item open by default. */
export function FaqAccordion({ items }: { items: Array<{ question: string; answer: string }> }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="mx-auto max-w-3xl divide-y divide-line border-y border-line">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={idx} className="group transition-colors">
            <h3>
              <button
                type="button"
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                aria-expanded={isOpen}
                className="w-full py-7 sm:py-8 flex items-center justify-between text-left gap-6 cursor-pointer"
              >
                <span className="text-lg sm:text-2xl font-heading tracking-tight text-fg group-hover:text-brand-fg transition-colors">
                  {item.question}
                </span>
                <div
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-line text-muted transition-transform duration-200 ${
                    isOpen ? 'rotate-45 bg-subtle' : 'rotate-0'
                  }`}
                >
                  <Plus className="h-4 w-4" />
                </div>
              </button>
            </h3>
            <div
              className={`grid transition-all duration-200 ease-out ${
                isOpen ? 'grid-rows-[1fr] opacity-100 pb-8 pt-1' : 'grid-rows-[0fr] opacity-0'
              }`}
            >
              <div className="overflow-hidden">
                <p className="text-sm sm:text-base text-muted leading-relaxed font-normal">{item.answer}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
