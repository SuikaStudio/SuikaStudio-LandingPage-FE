import Image from 'next/image';
import { ArrowDown } from 'lucide-react';
import type { Locale } from '@/types';
import { getDictionary } from '@/i18n/getDictionary';
import { HeroReveal } from './HeroReveal';

/** Hidden until the title finishes typing (HeroReveal sets data-typed). */
const reveal =
  'transition-[opacity,translate,scale] duration-700 ease-out opacity-0 translate-y-3 pointer-events-none group-data-[typed=true]/hero:opacity-100 group-data-[typed=true]/hero:translate-y-0 group-data-[typed=true]/hero:pointer-events-auto';

export function Hero({ locale }: { locale: Locale }) {
  const t = getDictionary(locale).hero;

  return (
    <section id="hero" className="relative flex min-h-[calc(100svh-4rem)] sm:min-h-[calc(100svh-5rem)] w-full flex-col justify-between px-6 sm:px-10 md:px-14 lg:px-20 xl:px-28 2xl:px-36 py-12 sm:py-16 short:py-8 overflow-hidden">
      {/* Top spacer */}
      <div />

      <HeroReveal
        key={t.title}
        title={t.title}
        logo={
          // 1. Logo: appears after the title finishes typing
          <div className={`relative mb-8 sm:mb-10 short:mb-6 group cursor-pointer delay-100 scale-95 group-data-[typed=true]/hero:scale-100 ${reveal}`}>
            <div className="relative transition-transform duration-500 ease-out group-hover:scale-105">
              <Image
                src="/web/logo-light.webp"
                alt="Suika Studio"
                width={512}
                height={197}
                loading="eager"
                sizes="(max-width: 640px) 208px, 332px"
                className="h-20 sm:h-28 lg:h-32 short:h-20 w-auto block dark:hidden object-contain select-none"
              />
              <Image
                src="/web/logo-dark.webp"
                alt="Suika Studio"
                width={512}
                height={199}
                loading="eager"
                sizes="(max-width: 640px) 208px, 332px"
                className="h-20 sm:h-28 lg:h-32 short:h-20 w-auto hidden dark:block object-contain select-none"
              />
            </div>
          </div>
        }
      >
        {/* 2. Subtitle */}
        <p className={`mt-8 short:mt-6 text-base sm:text-xl lg:text-2xl short:text-xl text-muted max-w-4xl font-normal leading-relaxed delay-[650ms] ${reveal}`}>
          {t.subtitle}
        </p>

        {/* 3. CTA buttons */}
        <div className={`mt-12 short:mt-8 flex flex-wrap items-center justify-center gap-3 sm:gap-4 delay-[1200ms] ${reveal}`}>
          <a
            href="#showcase"
            className="inline-flex items-center gap-2 rounded-full bg-accent px-8 py-4 text-sm sm:text-base font-heading text-on-accent hover:opacity-90 transition-all hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
          >
            <span>{t.exploreBtn}</span>
            <ArrowDown className="h-4 w-4" />
          </a>
          <a
            href="#about"
            className="inline-flex items-center gap-2 rounded-full border border-line bg-elevated px-8 py-4 text-sm sm:text-base font-heading text-fg hover:bg-subtle transition-all hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
          >
            <span>{t.aboutBtn}</span>
          </a>
        </div>
      </HeroReveal>
    </section>
  );
}
