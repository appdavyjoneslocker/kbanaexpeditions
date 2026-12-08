import { KbanaLogo } from './KbanaLogo';

interface EditorialBannerProps {
  image: string;
  alt: string;
  headline: string;
  handwrittenNote: string;
  metaLeft?: string;
  accentColor: string;
  objectPosition?: string;
}

/**
 * Compact panoramic full-width photo divider sourced from the KBANA brand manual.
 * Eliminates dead vertical space between sections while bringing multi-sport
 * outdoor & ocean photography across the page.
 */
export function EditorialBanner({
  image,
  alt,
  headline,
  handwrittenNote,
  metaLeft,
  accentColor,
  objectPosition = 'object-center',
}: EditorialBannerProps) {
  return (
    <div className="relative w-full h-[135px] sm:h-[190px] lg:h-[225px] overflow-hidden bg-[#0A0A0A] select-none">
      <img
        src={image}
        alt={alt}
        loading="lazy"
        decoding="async"
        referrerPolicy="no-referrer"
        className={`w-full h-full object-cover ${objectPosition}`}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/35 to-black/60"
      />
      <div className="relative z-10 max-w-[1360px] mx-auto h-full px-6 sm:px-8 py-5 flex items-end justify-between gap-6">
        <div className="min-w-0 space-y-1">
          {metaLeft && (
            <p className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.18em] text-white/75">
              {metaLeft}
            </p>
          )}
          <p className="kbana-type text-white text-sm sm:text-xl lg:text-2xl leading-tight [text-wrap:balance]">
            {headline}
          </p>
        </div>

        <div className="flex flex-col items-end gap-2 shrink-0">
          <KbanaLogo size="sm" variant="adaptive" accentColor={accentColor} />
          <span className="kbana-script text-base sm:text-xl text-white/95 -rotate-2 hidden sm:inline-block">
            {handwrittenNote}
          </span>
        </div>
      </div>
    </div>
  );
}
