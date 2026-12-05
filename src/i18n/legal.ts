/**
 * Shared shape of the long-form legal pages (design.md 11, 12).
 * In any text, `{email}` becomes a mailto link and `[label](/path)` becomes a link.
 */
export type LegalBlock =
  | { type: 'p'; text: string }
  | { type: 'h3'; text: string }
  | { type: 'list'; items: string[] }
  | { type: 'table'; head: string[]; rows: string[][] }
  | { type: 'parties'; items: { name: string; desc: string; links: { label: string; href: string }[] }[] }
  | { type: 'contact' };

export interface LegalContent<Id extends string> {
  metaDescription: string;
  tag: string;
  title: string;
  intro: string;
  effective: string;
  updated: string;
  tocLabel: string;
  summaryLabel: string;
  readMore: string;
  summary: { id: Id; name: string; points: string[] }[];
  sections: Record<Id, { title: string; blocks: LegalBlock[] }>;
}

export interface LegalMeta {
  effective: string;
  updated: string;
  email: string;
}
