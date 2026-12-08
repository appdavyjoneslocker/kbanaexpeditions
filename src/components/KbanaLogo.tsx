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
 * Logotipo oficial KBANA según Manual de Marca:
 * - Inclinación exacta de 10° (-skew-x-[10deg]) que rompe con la estabilidad
 *   y pone a la marca en movimiento (tanto marco como tipografía siguen los 10°).
 * - Tipografía geométrica ancha en mayúsculas (Moderniz).
 */
export function KbanaLogo({
  size = 'md',
  variant = 'outline-white',
  accentColor = '#1E5C8B',
  withAnnotation = false,
  className = '',
}: KbanaLogoProps) {
  const sizeConfig = {
    sm: 'px-3 py-1 text-xs sm:text-sm border-[1.5px]',
    md: 'px-3.5 py-1 text-sm sm:text-base border-[2px]',
    lg: 'px-5 py-1.5 text-lg sm:text-2xl border-[2px]',
    xl: 'px-7 py-2.5 text-2xl sm:text-4xl border-[2.5px]',
  }[size];

  const getVariantStyle = (): {
    className: string;
    style?: Record<string, string>;
  } => {
    switch (variant) {
      case 'outline-black':
        return {
          className: 'bg-transparent border-[#0A0A0A] text-[#0A0A0A]',
        };
      case 'solid-white':
        return {
          className: 'bg-[#FFFFFF] border-[#0A0A0A] text-[#0A0A0A]',
        };
      case 'solid-black':
        return {
          className: 'bg-[#0A0A0A] border-[#FFFFFF] text-[#FFFFFF]',
        };
      case 'adaptive':
        return {
          className: 'text-[#FFFFFF]',
          style: {
            backgroundColor: accentColor,
            borderColor: '#FFFFFF',
          },
        };
      case 'outline-white':
      default:
        return {
          className: 'bg-transparent border-[#FFFFFF] text-[#FFFFFF]',
        };
    }
  };

  const variantStyle = getVariantStyle();

  const logoElement = (
    <span
      style={{
        transform: 'skewX(-10deg)',
        ...variantStyle.style,
      }}
      className={`inline-flex items-center justify-center leading-none select-none whitespace-nowrap shrink-0 font-display font-bold uppercase tracking-[0.06em] ${sizeConfig} ${variantStyle.className} ${className}`}
    >
      KBANA
    </span>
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
