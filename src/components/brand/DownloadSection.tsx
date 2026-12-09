import { Download } from 'lucide-react';
import type { Locale } from '@/types';
import { getDictionary } from '@/i18n/getDictionary';
import { logoDownloads } from '@/data/brand';
import { BrandSection } from './BrandSection';
import { LogoImage } from './LogoImage';

export function DownloadSection({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const b = t.brandPage;
  const d = b.downloads;

  return (
    <BrandSection id="downloads" title={b.sections.downloads}>
      <div>
        <p className="max-w-2xl text-base leading-relaxed text-muted sm:text-body">{d.desc}</p>
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {logoDownloads.map((file) => {
            const fileName = file.file.split('/').pop() ?? file.file;
            return (
              <div key={file.file} className="flex flex-col overflow-hidden rounded-xl border border-line bg-elevated">
                <div className={`flex h-24 items-center justify-center p-4 ${file.tone === 'dark' ? 'bg-grey-1200' : 'bg-grey-0'}`}>
                  <LogoImage
                    kind={file.lockup}
                    tone={file.tone}
                    className={file.lockup === 'horizontal' ? 'h-auto w-full max-w-28' : 'h-16 w-16'}
                  />
                </div>
                <div className="flex flex-1 flex-col p-4">
                  <p className="font-heading text-fg">{b.logo.lockups[file.lockup].title}</p>
                  <p className="mt-1 text-sm text-muted">{file.tone === 'dark' ? d.onDark : d.onLight}</p>
                  <p className="mt-3 font-mono text-xs leading-relaxed text-muted">
                    PNG · {file.width}×{file.height}
                    <br />
                    {file.sizeKb} KB
                  </p>
                  <a
                    href={file.file}
                    download={`suika-studio-${fileName}`}
                    className="mt-4 inline-flex w-fit items-center gap-2 rounded-full border border-line bg-surface py-1.5 pl-4 pr-3 text-sm font-heading text-fg transition-colors hover:bg-subtle"
                  >
                    {d.download}
                    <Download className="h-4 w-4" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
        <p className="mt-8 text-sm text-muted">{d.moreFormats}</p>
      </div>
    </BrandSection>
  );
}
