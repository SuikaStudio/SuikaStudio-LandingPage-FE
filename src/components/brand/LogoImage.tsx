import Image from 'next/image';
import type { CSSProperties } from 'react';
import { logoDisplayFiles, type LogoTone } from '@/data/brand';

const SIZES = {
  horizontal: { light: [512, 197], dark: [512, 199] },
  vertical: { light: [1024, 1024], dark: [1024, 1024] },
  logogram: { light: [512, 512], dark: [512, 512] },
} as const;

interface LogoImageProps {
  kind?: 'horizontal' | 'vertical' | 'logogram';
  tone?: LogoTone;
  className?: string;
  style?: CSSProperties;
  alt?: string;
}

export function LogoImage({ kind = 'horizontal', tone = 'light', className = '', style, alt = 'Suika Studio' }: LogoImageProps) {
  const src = kind === 'logogram' ? logoDisplayFiles.logogram : logoDisplayFiles[kind][tone];
  const [width, height] = SIZES[kind][tone];

  return <Image src={src} alt={alt} width={width} height={height} className={`select-none ${className}`} style={style} draggable={false} />;
}

/** Crops from the horizontal lockup, used to build the "don't" examples. Logogram ends at x≈210 of 512. */
const PARTS = {
  logogram: 'aspect-210/197 object-left',
  wordmark: 'aspect-300/197 object-right',
} as const;

export function LogoPart({ part, tone = 'light', className = '' }: { part: keyof typeof PARTS; tone?: LogoTone; className?: string }) {
  return <LogoImage tone={tone} alt="" className={`w-auto object-cover ${PARTS[part]} ${className}`} />;
}
