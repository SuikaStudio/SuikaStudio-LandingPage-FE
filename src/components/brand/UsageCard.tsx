import type { ReactNode } from 'react';
import { Check, X } from 'lucide-react';

interface UsageCardProps {
  variant: 'do' | 'dont';
  label: string;
  caption: string;
  previewClassName?: string;
  children: ReactNode;
}

export function UsageCard({ variant, label, caption, previewClassName = 'bg-grey-0', children }: UsageCardProps) {
  const isDo = variant === 'do';

  return (
    <figure className="flex flex-col overflow-hidden rounded-xl border border-line bg-elevated">
      <div className={`flex h-32 items-center justify-center overflow-hidden p-6 sm:h-36 ${previewClassName}`}>{children}</div>
      <figcaption className="flex items-start gap-3 p-4 sm:p-6">
        <span
          className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
            isDo ? 'bg-brand text-grey-1200' : 'bg-danger text-grey-0'
          }`}
        >
          {isDo ? <Check className="h-3 w-3" strokeWidth={3} /> : <X className="h-3 w-3" strokeWidth={3} />}
          <span className="sr-only">{label}</span>
        </span>
        <span className="text-sm leading-snug text-fg">{caption}</span>
      </figcaption>
    </figure>
  );
}
