'use client';

import { sectionGlow } from '@/data/brand';
import { ScrollBackdrop } from '@/components/ui/ScrollBackdrop';

export function BrandBackdrop() {
  return <ScrollBackdrop glows={sectionGlow} />;
}
