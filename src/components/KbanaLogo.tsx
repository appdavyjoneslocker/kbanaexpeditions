export type KbanaLogoVariant =
  | 'outline-white'
  | 'outline-black'
  | 'solid-white'
  | 'solid-black'
  | 'adaptive';

interface KbanaLogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  variant?: KbanaLogoVariant;
  accentColor?: string;
  withAnnotation?: boolean;
  className?: string;
}

/**
 * Logotipo oficial KBANA optimizado en WebP (recortado sin márgenes, 480x125, ~6.6 KB).
 */
export function KbanaLogo({
  size = 'md',
  variant = 'outline-white',
  withAnnotation = false,
  className = '',
}: KbanaLogoProps) {
  const heightClass = {
    sm: 'h-6 sm:h-[26px]',
    md: 'h-7 sm:h-8',
    lg: 'h-9 sm:h-11',
    xl: 'h-12 sm:h-14',
  }[size];

  const isDarkInk = variant === 'outline-black' || variant === 'solid-white';
  const src = isDarkInk
    ? '/images/manual/kbana-logo-black.webp'
    : '/images/manual/kbana-logo-white.webp';

  const logoElement = (
    <img
      src={src}
      alt="KBANA"
      width={480}
      height={125}
      loading="eager"
      decoding="async"
      draggable={false}
      className={`block w-auto select-none shrink-0 object-contain ${heightClass} ${className}`}
    />
  );

  if (!withAnnotation) {
    return logoElement;
  }

  return (
    <span className="inline-flex flex-col items-start gap-1">
      <span className="kbana-script text-sm sm:text-base text-current/80 -rotate-3 pl-1">
        Se escribe:
      </span>
      {logoElement}
      <span className="kbana-script text-sm sm:text-base text-current/80 -rotate-2 self-end pr-1">
        se pronuncia Cabana
      </span>
    </span>
  );
}
