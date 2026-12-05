import type { LogoMisuse } from '@/data/brand';
import { LogoImage, LogoPart } from './LogoImage';

/** Renders one deliberately wrong logo. `kind` decides how the preview is assembled. */
export function MisusePreview({ misuse, logogram = false }: { misuse: LogoMisuse; logogram?: boolean }) {
  const { kind = 'image', tone, imageClassName = '', imageStyle } = misuse;

  switch (kind) {
    case 'swap':
      return (
        <div className="flex items-center gap-1">
          <LogoPart part="wordmark" className="h-12" />
          <LogoPart part="logogram" className="h-12" />
        </div>
      );
    case 'retype':
      return (
        <div className="flex items-center gap-2">
          <LogoPart part="logogram" className="h-12" />
          <span className="text-lg font-bold leading-none tracking-tight text-grey-1200">
            Suika
            <br />
            Studio
          </span>
        </div>
      );
    case 'proportion':
      return (
        <div className="flex items-end gap-1">
          <LogoPart part="logogram" className="h-16" />
          <LogoPart part="wordmark" className="mb-1 h-6" />
        </div>
      );
    case 'letter':
      return (
        <span className="flex items-end text-3xl font-heading leading-none tracking-tight text-grey-1200">
          SUIK
          <LogoImage kind="logogram" alt="" className="h-8 w-8" />
        </span>
      );
    default:
      return logogram ? (
        <LogoImage kind="logogram" alt="" className={`h-16 w-16 sm:h-20 sm:w-20 ${imageClassName}`} style={imageStyle} />
      ) : (
        <LogoImage tone={tone} alt="" className={`h-auto w-full max-w-36 ${imageClassName}`} style={imageStyle} />
      );
  }
}
