import { useEffect, useRef, useState } from 'react';

interface EditorialBannerProps {
  image: string;
  alt: string;
  headline?: string;
  handwrittenNote?: string;
  metaLeft?: string;
  accentColor?: string;
  objectPosition?: string;
  heightClass?: string;
  gentleParallax?: boolean;
  intrinsic?: boolean;
  intrinsicWidth?: number;
  intrinsicHeight?: number;
}

/**
 * Compact panoramic full-width photo divider.
 * Uses pure GPU-composited CSS scroll parallax and IntersectionObserver reveal.
 */
export function EditorialBanner({
  image,
  alt,
  objectPosition = 'object-center',
  heightClass = 'h-[135px] sm:h-[190px] lg:h-[225px]',
  gentleParallax = false,
  intrinsic = false,
  intrinsicWidth,
  intrinsicHeight,
}: EditorialBannerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced || typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(container);

    if (intrinsic) {
      return () => observer.disconnect();
    }

    let rafId = 0;
    const maxShift = gentleParallax ? 3.5 : 9;
    const scale = gentleParallax ? 1.08 : 1.22;

    const updateParallax = () => {
      rafId = 0;
      const img = imgRef.current;
      if (!img) return;
      const rect = container.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      const progress = Math.max(
        0,
        Math.min(1, (vh - rect.top) / (vh + rect.height))
      );
      const yPercent = (progress * 2 - 1) * maxShift;
      img.style.transform = `translate3d(0, ${yPercent.toFixed(2)}%, 0) scale(${scale})`;
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(updateParallax);
    };

    updateParallax();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [gentleParallax, intrinsic]);

  if (intrinsic) {
    return (
      <div
        ref={containerRef}
        className="relative w-full overflow-hidden bg-[#CBD6E2] select-none"
      >
        <div
          className={`w-full banner-reveal ${visible ? 'is-visible' : ''}`}
        >
          <img
            src={image}
            alt={alt}
            width={intrinsicWidth}
            height={intrinsicHeight}
            loading="lazy"
            decoding="async"
            className="block w-full h-auto"
          />
        </div>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className={`relative w-full overflow-hidden bg-[#0A0A0A] select-none ${heightClass}`}
    >
      <div
        className={`w-full h-full banner-reveal ${visible ? 'is-visible' : ''}`}
      >
        <img
          ref={imgRef}
          src={image}
          alt={alt}
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          className={`w-full h-full object-cover will-change-transform ${
            gentleParallax ? 'scale-[1.08]' : 'scale-[1.22]'
          } ${objectPosition}`}
        />
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/15 via-transparent to-black/25"
      />
    </div>
  );
}
