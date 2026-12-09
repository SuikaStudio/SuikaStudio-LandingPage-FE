import type { Locale } from "@/types";
import { getDictionary } from "@/i18n/getDictionary";
import { FlowingText } from "@/components/ui/FlowingText";

export function Statement({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);

  return (
    <section
      id="manifesto"
      className="w-full border-t border-line py-24 sm:py-36 lg:py-44 scroll-mt-20"
    >
      <div className="w-full px-6 sm:px-10 md:px-14 lg:px-20 xl:px-28 2xl:px-36">
        <div className="">
          <p className="font-mono text-xs uppercase tracking-widest text-muted mb-6">
            MANIFESTO
          </p>
          <blockquote className="text-2xl sm:text-3xl lg:text-4xl font-heading tracking-tight text-fg leading-snug sm:leading-relaxed italic">
            <FlowingText
              text={t.statement.quote}
              prefix="“"
              suffix="”"
              staggerMs={26}
            />
          </blockquote>
        </div>
      </div>
    </section>
  );
}
