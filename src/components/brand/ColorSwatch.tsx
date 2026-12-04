'use client';

import { useEffect, useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { hexToRgb, type BrandColor } from '@/data/brand';

export function ColorSwatch({ color, copyLabel, copiedLabel }: { color: BrandColor; copyLabel: string; copiedLabel: string }) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const id = setTimeout(() => setCopied(false), 1500);
    return () => clearTimeout(id);
  }, [copied]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(color.hex);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="flex overflow-hidden rounded-lg border border-line bg-elevated sm:flex-col sm:rounded-xl">
      <div className="w-16 shrink-0 border-r border-line sm:h-28 sm:w-auto sm:border-b sm:border-r-0" style={{ backgroundColor: color.hex }} />
      <div className="min-w-0 flex-1 px-4 py-3 sm:p-6">
        <div className="flex items-center justify-between gap-4">
          <p className="min-w-0 text-sm font-heading text-fg sm:text-base">{color.name}</p>
          <button
            type="button"
            onClick={copy}
            aria-label={`${copyLabel} ${color.hex}`}
            title={copyLabel}
            className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full border border-line text-muted transition-colors hover:bg-subtle hover:text-fg"
          >
            {copied ? <Check className="h-4 w-4 text-brand-fg" /> : <Copy className="h-4 w-4" />}
          </button>
        </div>
        <p className="mt-1 whitespace-nowrap font-mono sm:mt-2 text-xs text-muted">{color.hex}</p>
        <p className="whitespace-nowrap font-mono text-xs text-muted sm:mt-1">RGB {hexToRgb(color.hex).join(' ')}</p>
      </div>
      <span className="sr-only" aria-live="polite">
        {copied ? `${color.hex} ${copiedLabel}` : ''}
      </span>
    </div>
  );
}
