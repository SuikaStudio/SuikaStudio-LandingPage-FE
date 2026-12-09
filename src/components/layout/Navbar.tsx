"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { GithubIcon } from "@/components/ui/Icons";
import type { Locale } from "@/types";
import type { Dictionary } from "@/i18n/dictionaries";
import { siteConfig } from "@/data/siteConfig";
import { localePath, stripLocale } from "@/i18n/locale";
import { ThemeToggle } from "./ThemeToggle";
import { LanguageToggle } from "./LanguageToggle";

/** `labels` come from the server page, so the client bundle carries no dictionary (design.md 14.4). */
export function Navbar({ locale, labels }: { locale: Locale; labels: Dictionary["nav"] }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");
  const isHome = stripLocale(usePathname()) === "/";
  const home = localePath(locale, "/");

  const navLinks = [
    { href: `${home}#showcase`, label: labels.showcase },
    { href: `${home}#about`, label: labels.about },
    { href: `${home}#faq`, label: labels.faq },
  ];

  // Scroll spy: a section is active while it crosses the band 15–45% down the viewport; none while the hero does.
  // IntersectionObserver instead of reading rects on every scroll event, which forced a style/layout pass
  // mid-scroll and made phones drop frames (design.md 15.3).
  useEffect(() => {
    if (!isHome) return;
    const sectionIds = ["showcase", "about", "faq"];
    const inBand = new Set<string>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) inBand.add(e.target.id);
          else inBand.delete(e.target.id);
        }
        // The lowest matching section wins, as before; outside every band the last value stays.
        const current = sectionIds.filter((id) => inBand.has(id)).pop();
        if (current) setActiveSection(`${home}#${current}`);
        else if (inBand.has("hero")) setActiveSection("");
      },
      { rootMargin: "-15% 0px -55% 0px" },
    );
    for (const id of ["hero", ...sectionIds]) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, [isHome, home]);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-line bg-surface/85 backdrop-blur-md transition-colors">
      <div className="relative w-full px-6 sm:px-10 md:px-14 lg:px-20 xl:px-28 2xl:px-36 flex h-16 sm:h-20 items-center justify-between">
        {/* Brand Logo (Icon Only) */}
        <Link
          href={home}
          aria-label="Suika Studio"
          className="flex items-center group shrink-0"
        >
          <Image
            src="/web/logo-icon-96.webp"
            alt="Suika Studio"
            width={40}
            height={40}
            className="h-9 w-9 sm:h-10 sm:w-10 object-contain transition-transform duration-300 group-hover:scale-105 group-hover:-rotate-3 select-none"
            priority
          />
        </Link>

        {/* Center Desktop Navigation Links with Active Section Watching */}
        <nav className="hidden md:flex items-center gap-2 text-sm font-medium absolute left-1/2 -translate-x-1/2">
          {navLinks.map((link) => {
            const isActive = isHome && activeSection === link.href;

            return (
              <Link
                key={link.href}
                href={link.href}
                className={`px-4 py-1.5 rounded-full transition-all duration-200 ${
                  isActive
                    ? "bg-subtle text-fg"
                    : "text-muted hover:text-fg hover:bg-elevated"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Right Utility Actions */}
        <div className="hidden md:flex items-center gap-2">
          <LanguageToggle />
          <ThemeToggle />
          <a
            href={siteConfig.links.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub Suika Studio"
            title="GitHub"
            className="flex items-center justify-center w-9 h-9 rounded-full border border-line bg-elevated text-muted hover:text-fg hover:bg-subtle transition-colors cursor-pointer"
          >
            <GithubIcon className="w-4 h-4" />
          </a>
        </div>

        {/* Mobile Menu Trigger & Controls */}
        <div className="flex items-center gap-2 md:hidden">
          <LanguageToggle />
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? labels.closeMenu : labels.openMenu}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-line bg-elevated text-muted hover:text-fg hover:bg-subtle transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? (
              <X className="h-4 w-4" />
            ) : (
              <Menu className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu (Edge to Edge) */}
      {mobileMenuOpen && (
        <div className="border-t border-line bg-surface/95 px-6 py-4 md:hidden backdrop-blur-md animate-in fade-in-0 duration-150">
          <nav className="flex flex-col gap-2">
            {navLinks.map((link) => {
              const isActive = isHome && activeSection === link.href;

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`rounded-sm px-3 py-2 text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-subtle text-fg"
                      : "text-muted hover:text-fg hover:bg-elevated"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
            <a
              href={siteConfig.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-sm px-3 py-2 text-sm font-medium text-muted hover:text-fg hover:bg-elevated transition-colors"
            >
              <GithubIcon className="w-4 h-4" />
              <span>GitHub</span>
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
