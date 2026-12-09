import Image from "next/image";
import Link from "next/link";
import type { Locale } from "@/types";
import { getDictionary } from "@/i18n/getDictionary";
import { siteConfig } from "@/data/siteConfig";
import { localePath } from "@/i18n/locale";
import { GlitchLetters } from "@/components/ui/GlitchLetters";
import { FullWidthWordmark } from "./FooterWordmark";

export function Footer({ locale }: { locale: Locale }) {
  const f = getDictionary(locale).footer;
  const currentYear = 2026;

  return (
    <footer className="w-full overflow-x-clip border-t border-line bg-surface transition-colors">
      <div className="w-full px-6 sm:px-10 md:px-14 lg:px-20 xl:px-28 2xl:px-36 pt-16 sm:pt-24 pb-12 sm:pb-16">
        {/* Top Row: Tagline on Left, Navigation Columns on Right */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-12 xl:gap-16">
          <div className="xl:col-span-5 max-w-md">
            <p className="text-base sm:text-xl font-heading tracking-tight text-fg leading-relaxed">
              {f.description}
            </p>
          </div>

          <nav
            className="xl:col-start-7 xl:col-span-6 grid grid-cols-2 sm:grid-cols-3 gap-x-8 gap-y-12 max-w-2xl xl:max-w-none"
          >
            <div>
              <h3 className="font-mono text-xs uppercase tracking-wider font-medium text-muted mb-4">
                {f.projectsTitle}
              </h3>
              <ul className="space-y-3 text-xs sm:text-sm font-medium text-muted">
                <li>
                  <a href={siteConfig.links.botInvite} target="_blank" rel="noopener noreferrer" className="hover:text-fg transition-colors">
                    Suika Bot
                  </a>
                </li>
                <li>
                  <a href={siteConfig.links.fakeSaldo} target="_blank" rel="noopener noreferrer" className="hover:text-fg transition-colors">
                    Fekk Saldo
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-mono text-xs uppercase tracking-wider font-medium text-muted mb-4">
                {f.socialsTitle}
              </h3>
              <ul className="space-y-3 text-xs sm:text-sm font-medium text-muted">
                <li>
                  <a href={siteConfig.links.github} target="_blank" rel="noopener noreferrer" className="hover:text-fg transition-colors">
                    GitHub
                  </a>
                </li>
                <li>
                  <a href={siteConfig.links.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-fg transition-colors">
                    Instagram
                  </a>
                </li>
                <li>
                  <a href={siteConfig.links.tiktok} target="_blank" rel="noopener noreferrer" className="hover:text-fg transition-colors">
                    TikTok
                  </a>
                </li>
                <li>
                  <a href={siteConfig.links.facebook} target="_blank" rel="noopener noreferrer" className="hover:text-fg transition-colors">
                    Facebook
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-mono text-xs uppercase tracking-wider font-medium text-muted mb-4">
                {f.studioTitle}
              </h3>
              <ul className="space-y-3 text-xs sm:text-sm font-medium text-muted">
                <li>
                  <Link href={localePath(locale, "/brand-guidelines")} className="hover:text-fg transition-colors">
                    {f.brandGuidelines}
                  </Link>
                </li>
                <li>
                  <Link href={localePath(locale, "/privacy-policy")} className="hover:text-fg transition-colors">
                    {f.privacyPolicy}
                  </Link>
                </li>
                <li>
                  <Link href={localePath(locale, "/terms-of-service")} className="hover:text-fg transition-colors">
                    {f.termsOfService}
                  </Link>
                </li>
              </ul>
            </div>
          </nav>
        </div>

        {/* Centerpiece: Giant Edge-to-Edge "Suika Studio" + Justified "Developers" */}
        <div className="my-14 sm:my-20 lg:my-24 w-full">
          <FullWidthWordmark text="Suika Studio" />
          <GlitchLetters
            text="Developers"
            className="mt-1 sm:mt-2 px-1 sm:px-2.5 flex w-full items-center justify-between text-sm sm:text-xl md:text-2xl lg:text-3xl font-semibold uppercase text-fg select-none"
          />
        </div>

        {/* Bottom Bar: Logo & Copyright */}
        <div className="pt-8 border-t border-line flex items-center justify-center sm:justify-start text-xs text-muted">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-4">
            <Link href={localePath(locale, "/")} className="inline-flex items-center group">
              <Image
                src="/web/logo-light.webp"
                alt="Suika Studio"
                width={512}
                height={197}
                className="h-6 w-auto block dark:hidden object-contain transition-transform group-hover:scale-[1.02]"
              />
              <Image
                src="/web/logo-dark.webp"
                alt="Suika Studio"
                width={512}
                height={199}
                className="h-6 w-auto hidden dark:block object-contain transition-transform group-hover:scale-[1.02]"
              />
            </Link>
            <span className="text-line-strong hidden sm:inline">
              •
            </span>
            <p className="font-mono text-xs">
              © {currentYear} {siteConfig.name}.{" "}
              {f.rights}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
