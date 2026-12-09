import type { Locale } from '@/types';
import { GithubIcon, InstagramIcon, TikTokIcon, FacebookIcon } from '@/components/ui/Icons';
import { getDictionary } from '@/i18n/getDictionary';
import { siteConfig } from '@/data/siteConfig';
import { CommunityReveal } from './CommunityReveal';

/** Hidden until the title finishes typing (CommunityReveal sets data-typed). */
const reveal =
  'transition-[opacity,translate] duration-700 ease-out opacity-0 group-data-[typed=true]/cta:opacity-100 group-data-[typed=true]/cta:translate-y-0';

const socialChannels = [
  { name: 'GitHub', href: siteConfig.links.github, Icon: GithubIcon },
  { name: 'Instagram', href: siteConfig.links.instagram, Icon: InstagramIcon },
  { name: 'TikTok', href: siteConfig.links.tiktok, Icon: TikTokIcon },
  { name: 'Facebook', href: siteConfig.links.facebook, Icon: FacebookIcon },
];

export function CommunityCta({ locale }: { locale: Locale }) {
  const t = getDictionary(locale).community;

  return (
    <section id="community" className="w-full py-28 sm:py-36 border-t border-line">
      <div className="w-full px-6 sm:px-10 md:px-14 lg:px-20 xl:px-28 2xl:px-36 mx-auto text-center">
        <CommunityReveal
          key={t.title}
          title={t.title}
          tag={
            // Step 2 (after the title finishes typing): tag
            <p className={`text-xs font-mono uppercase tracking-widest text-muted delay-100 translate-y-2.5 ${reveal}`}>{t.tag}</p>
          }
        >
          {/* Step 3: subtitle */}
          <p className={`mt-4 text-base sm:text-lg text-muted delay-[550ms] translate-y-3.5 ${reveal}`}>{t.subtitle}</p>

          {/* Step 4: social buttons */}
          <div
            className={`mt-10 flex flex-wrap items-center justify-center gap-3 delay-[1050ms] translate-y-4 pointer-events-none group-data-[typed=true]/cta:pointer-events-auto ${reveal}`}
          >
            {socialChannels.map(({ name, href, Icon }) => (
              <a
                key={name}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-line bg-elevated px-4 py-2.5 text-xs font-medium text-muted hover:text-fg hover:bg-subtle hover:-translate-y-0.5 active:translate-y-0 transition-all cursor-pointer"
              >
                <Icon className="h-4 w-4" />
                <span>{name}</span>
              </a>
            ))}
          </div>
        </CommunityReveal>
      </div>
    </section>
  );
}
