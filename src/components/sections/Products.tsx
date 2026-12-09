import { ArrowUpRight } from 'lucide-react';
import type { Locale } from '@/types';
import { getDictionary } from '@/i18n/getDictionary';
import { siteConfig } from '@/data/siteConfig';
import { DesktopSpotlightCard } from '@/components/ui/DesktopSpotlightCard';
import { FlowingText } from '@/components/ui/FlowingText';
import { ProjectPreview } from './ProjectPreview';
import { ShowcaseTitle } from './ShowcaseTitle';

const imageLabels: Record<Locale, { zoom: string; close: string }> = {
  en: { zoom: 'Zoom', close: 'Close image' },
  id: { zoom: 'Perbesar', close: 'Tutup gambar' },
};

export function Products({ locale }: { locale: Locale }) {
  const s = getDictionary(locale).showcaseSection;
  const labels = imageLabels[locale];

  const projects = [
    {
      key: 'suika-bot',
      tag: s.suikaBot.tag,
      tagClass: 'text-brand-fg',
      title: s.suikaBot.title,
      desc: s.suikaBot.desc,
      cta: s.suikaBot.inviteBtn,
      url: siteConfig.links.botInvite,
      thumbSrc: siteConfig.projectThumbs.suikaBot,
      fullSrc: siteConfig.projectImages.suikaBot,
    },
    {
      key: 'fekk-saldo',
      tag: s.fakeSaldo.tag,
      tagClass: 'text-muted',
      title: s.fakeSaldo.title,
      desc: s.fakeSaldo.desc,
      cta: s.fakeSaldo.openBtn,
      url: siteConfig.links.fakeSaldo,
      thumbSrc: siteConfig.projectThumbs.fakeSaldo,
      fullSrc: siteConfig.projectImages.fakeSaldo,
    },
  ];

  return (
    <section id="showcase" className="w-full py-28 sm:py-40 lg:py-52 scroll-mt-20 bg-elevated/60 border-y border-line relative">
      <div className="w-full px-6 sm:px-10 md:px-14 lg:px-20 xl:px-28 2xl:px-36">
        {/* Section Header */}
        <div className="border-b border-line pb-8 mb-24 sm:mb-36 max-w-5xl">
          <p className="text-xs font-mono uppercase tracking-widest text-muted">{s.tag}</p>
          <ShowcaseTitle key={s.title} text={s.title} />
        </div>

        {/* Core projects: text left, image right (desktop spotlight + mobile zoom) */}
        <div className="space-y-36 sm:space-y-52 lg:space-y-64">
          {projects.map((p) => (
            <div key={p.key} className="grid grid-cols-1 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-12 lg:gap-20 xl:gap-28 items-center">
              <div className="flex flex-col justify-center">
                <span className={`font-mono text-xs uppercase tracking-widest font-medium ${p.tagClass}`}>{p.tag}</span>
                <h3 className="mt-4 text-3xl sm:text-5xl font-heading tracking-tight text-fg">{p.title}</h3>
                <p className="mt-5 text-base sm:text-lg text-muted leading-relaxed font-normal">
                  <FlowingText text={p.desc} staggerMs={40} />
                </p>
                <div className="mt-8">
                  <a
                    href={p.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-accent pl-6 pr-4 py-2.5 text-xs sm:text-sm font-heading text-on-accent hover:opacity-90 transition-all hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
                  >
                    <span>{p.cta}</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </div>

              <div>
                <DesktopSpotlightCard className="group rounded-xl border border-line bg-surface p-2 sm:p-4">
                  <ProjectPreview
                    title={p.title}
                    url={p.url}
                    thumbSrc={p.thumbSrc}
                    fullSrc={p.fullSrc}
                    visitLabel={s.visitPage}
                    zoomLabel={labels.zoom}
                    closeLabel={labels.close}
                  />
                </DesktopSpotlightCard>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
