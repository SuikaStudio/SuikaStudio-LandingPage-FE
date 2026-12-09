import { Fragment } from 'react';
import Link from 'next/link';
import { ArrowRight, Mail } from 'lucide-react';
import type { Locale } from '@/types';
import { localePath } from '@/i18n/locale';
import type { LegalBlock, LegalContent, LegalMeta } from '@/i18n/legal';
import { siteConfig } from '@/data/siteConfig';
import { SectionToc } from '@/components/ui/SectionToc';

const linkClass = 'text-fg underline decoration-line-strong underline-offset-4 transition-colors hover:decoration-fg';

const TOKEN = /(\{email\}|\[[^\]]+\]\([^)]+\))/;

/** Renders `{email}` as a mailto link and `[label](href)` as a link (internal paths via next/link, in the current locale). */
function RichText({ text, email, locale }: { text: string; email: string; locale: Locale }) {
  return text.split(TOKEN).map((part, i) => {
    if (part === '{email}') {
      return (
        <a key={i} href={`mailto:${email}`} className={linkClass}>
          {email}
        </a>
      );
    }
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (link) {
      const [, label, href] = link;
      return href.startsWith('/') ? (
        <Link key={i} href={localePath(locale, href)} className={linkClass}>
          {label}
        </Link>
      ) : (
        <a key={i} href={href} target="_blank" rel="noopener noreferrer" className={linkClass}>
          {label}
        </a>
      );
    }
    return <Fragment key={i}>{part}</Fragment>;
  });
}

function Block({ block, email, locale }: { block: LegalBlock; email: string; locale: Locale }) {
  switch (block.type) {
    case 'p':
      return (
        <p className="text-base leading-relaxed text-muted sm:text-body">
          <RichText text={block.text} email={email} locale={locale} />
        </p>
      );
    case 'h3':
      return <h3 className="pt-4 text-xl font-heading tracking-tight text-fg">{block.text}</h3>;
    case 'list':
      return (
        <ul className="list-disc space-y-2 pl-6 text-base leading-relaxed text-muted marker:text-line-strong sm:text-body">
          {block.items.map((item) => (
            <li key={item}>
              <RichText text={item} email={email} locale={locale} />
            </li>
          ))}
        </ul>
      );
    case 'table':
      return (
        <div className="overflow-hidden rounded-lg border border-line">
          {/* Desktop: real table. Mobile: stacked rows, so nothing scrolls sideways. */}
          <table className="w-full text-left text-sm max-sm:hidden">
            <thead className="bg-elevated text-fg">
              <tr>
                {block.head.map((h) => (
                  <th key={h} scope="col" className="px-6 py-4 font-heading">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row) => (
                <tr key={row[0]} className="border-t border-line align-top">
                  {row.map((cell, i) => (
                    <td key={i} className={`px-6 py-4 leading-relaxed ${i === 0 ? 'text-fg' : 'text-muted'}`}>
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
          <dl className="divide-y divide-line sm:hidden">
            {block.rows.map((row) => (
              <div key={row[0]} className="space-y-2 p-4 text-sm">
                <dt className="font-heading text-fg">{row[0]}</dt>
                {row.slice(1).map((cell, i) => (
                  <dd key={i} className="leading-relaxed text-muted">
                    <span className="block font-mono text-xs uppercase tracking-widest">{block.head[i + 1]}</span>
                    {cell}
                  </dd>
                ))}
              </div>
            ))}
          </dl>
        </div>
      );
    case 'parties':
      return (
        <ul className="grid grid-cols-[minmax(0,1fr)] gap-4 sm:grid-cols-2">
          {block.items.map((party) => (
            <li key={party.name} className="rounded-lg bg-elevated p-6">
              <p className="font-heading text-fg">{party.name}</p>
              <p className="mt-2 text-sm leading-relaxed text-muted">{party.desc}</p>
              <ul className="mt-4 space-y-1 text-sm">
                {party.links.map((link) => (
                  <li key={link.href}>
                    <a href={link.href} target="_blank" rel="noopener noreferrer" className={linkClass}>
                      {link.label} ↗
                    </a>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      );
    case 'contact':
      return (
        <div className="flex flex-col gap-4 rounded-xl bg-elevated p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div>
            <p className="font-heading text-fg">{siteConfig.name}</p>
            <p className="mt-1 font-mono text-sm text-muted">{siteConfig.domain}</p>
          </div>
          <a
            href={`mailto:${email}`}
            className="inline-flex items-center gap-2 self-start rounded-full bg-accent py-2.5 pl-6 pr-4 text-sm font-heading text-on-accent transition-opacity hover:opacity-90 sm:self-auto"
          >
            {email}
            <Mail className="h-4 w-4" />
          </a>
        </div>
      );
  }
}

interface LegalDocumentProps<Id extends string> {
  ids: readonly Id[];
  content: Record<Locale, LegalContent<Id>>;
  meta: LegalMeta;
  locale: Locale;
}

/** Long-form legal page: header, summary cards, sticky contents, numbered sections (design.md 11.6, 12.3). */
export function LegalDocument<Id extends string>({ ids, content, meta, locale }: LegalDocumentProps<Id>) {
  const c = content[locale];
  const date = (iso: string) =>
    new Intl.DateTimeFormat(locale === 'id' ? 'id-ID' : 'en-GB', { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(iso));
  const labels = Object.fromEntries(ids.map((id) => [id, c.sections[id].title])) as Record<Id, string>;

  return (
    <>
      <header className="border-b border-line py-12 sm:pt-24 sm:pb-18">
        <p className="font-mono text-xs uppercase tracking-widest text-muted">{c.tag}</p>
        <h1 className="mt-4 max-w-4xl text-4xl font-heading leading-[1.1] tracking-tight text-fg sm:text-6xl lg:text-h1">
          {c.title}
        </h1>
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-body">{c.intro}</p>
        <div className="mt-8 flex flex-wrap gap-2">
          <span className="rounded-full bg-subtle px-4 py-2 font-mono text-xs text-muted">
            {c.effective} {date(meta.effective)}
          </span>
          <span className="rounded-full bg-subtle px-4 py-2 font-mono text-xs text-muted">
            {c.updated} {date(meta.updated)}
          </span>
        </div>
      </header>

      <section id="summary" aria-label={c.summaryLabel} className="py-12 sm:py-18">
        <p className="font-mono text-xs uppercase tracking-widest text-muted">{c.summaryLabel}</p>
        <ul className="mt-6 grid grid-cols-[minmax(0,1fr)] gap-4 md:grid-cols-3 md:gap-6">
          {c.summary.map((card) => (
            <li key={card.id} className="flex flex-col rounded-xl bg-elevated p-6 sm:p-8">
              <p className="text-xl font-heading tracking-tight text-fg">{card.name}</p>
              <ul className="mt-4 flex-1 space-y-2 text-sm leading-relaxed text-muted">
                {card.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              <a href={`#${card.id}`} className="group mt-6 inline-flex items-center gap-2 text-sm text-fg">
                <span className="underline-offset-4 group-hover:underline">{c.readMore}</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </a>
            </li>
          ))}
        </ul>
      </section>

      <div className="grid grid-cols-[minmax(0,1fr)] gap-12 border-t border-line pt-12 lg:grid-cols-[200px_minmax(0,1fr)] lg:gap-16 lg:pt-18">
        <SectionToc ids={ids} labels={labels} label={c.tocLabel} />
        <div className="min-w-0 max-w-3xl">
          {ids.map((id, i) => (
            <section
              key={id}
              id={id}
              aria-labelledby={`${id}-title`}
              className="scroll-mt-32 border-t border-line py-12 first:border-t-0 first:pt-0 lg:scroll-mt-28"
            >
              <p className="font-mono text-xs uppercase tracking-widest text-muted">{String(i + 1).padStart(2, '0')}</p>
              <h2 id={`${id}-title`} className="mt-2 text-3xl font-heading tracking-tight text-fg sm:text-4xl">
                {c.sections[id].title}
              </h2>
              <div className="mt-6 space-y-4">
                {c.sections[id].blocks.map((block, j) => (
                  <Block key={j} block={block} email={meta.email} locale={locale} />
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </>
  );
}
