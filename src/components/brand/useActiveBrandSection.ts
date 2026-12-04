'use client';

import { BRAND_SECTIONS } from '@/data/brand';
import { useActiveSection } from '@/components/ui/useActiveSection';

export function useActiveBrandSection() {
  return useActiveSection(BRAND_SECTIONS);
}
