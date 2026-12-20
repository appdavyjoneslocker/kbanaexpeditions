import { useEffect, useRef, useState } from 'react';
import { Menu, Minus, Plus, X } from 'lucide-react';
import { BRAND_COPY, BRAND_IMAGES } from '../config/brand';
import {
  EXPERIENCE_PILLARS,
  FAQ_ITEMS,
  UPCOMING_EXPEDITIONS,
} from '../config/expeditions';
import { INSTAGRAM_HANDLE, INSTAGRAM_URL, MEDIA_ASSETS } from '../config/media';
import { EditorialBanner } from '../components/EditorialBanner';
import { InstagramIcon } from '../components/InstagramIcon';
import { KbanaLogo } from '../components/KbanaLogo';
import { MinimalArrow } from '../components/MinimalArrow';
import {
  RegistrationSection,
  type Destination2027,
} from '../components/RegistrationSection';
import { ThemeToggle, type ThemeMode } from '../components/ThemeToggle';

interface ProposalEditorialBWProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
}

const NAV_LINKS = [
  { label: 'Expediciones', href: '#expediciones' },
  { label: 'La Experiencia', href: '#experiencia' },
  { label: 'Comunidad', href: '#comunidad' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Inscripción', href: '#inscripcion' },
];

export function ProposalEditorialBW({
  theme,
  onToggleTheme,
}: ProposalEditorialBWProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [heroReady, setHeroReady] = useState(false);
  const [shouldLoadHeroVideo, setShouldLoadHeroVideo] = useState(false);
  const [selectedDestination, setSelectedDestination] =
    useState<Destination2027>('Mar Rojo');
  const [focusTrigger, setFocusTrigger] = useState(0);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const heroVideoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, []);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const connection = (
      navigator as Navigator & { connection?: { saveData?: boolean } }
    ).connection;
    if (connection?.saveData) return;

    let cancelled = false;
    let cleanupTimer = () => {};
    const rafId = window.requestAnimationFrame(() => {
      const timer = window.setTimeout(() => {
        if (!cancelled) setShouldLoadHeroVideo(true);
      }, 120);
      cleanupTimer = () => window.clearTimeout(timer);
    });

    return () => {
      cancelled = true;
      window.cancelAnimationFrame(rafId);
      cleanupTimer();
    };
  }, []);

  useEffect(() => {
    if (!shouldLoadHeroVideo) return;
    const video = heroVideoRef.current;
    if (!video) return;
    const { startTime, endTime, isTrimmedStream } = MEDIA_ASSETS.heroVideo;
    video.muted = true;

    const startPlayback = () => {
      if (!isTrimmedStream && video.currentTime < startTime) {
        try {
          video.currentTime = startTime;
        } catch {
          // Ignore seek errors
        }
      }
      video.play().catch(() => {});
    };

    const handleTimeUpdate = () => {
      if (!isTrimmedStream && video.currentTime >= endTime) {
        try {
          video.currentTime = startTime;
        } catch {
          // Ignore seek errors
        }
        video.play().catch(() => {});
      }
    };

    video.addEventListener('loadedmetadata', startPlayback);
    video.addEventListener('timeupdate', handleTimeUpdate);
    if (video.readyState >= 1) startPlayback();

    return () => {
      video.removeEventListener('loadedmetadata', startPlayback);
      video.removeEventListener('timeupdate', handleTimeUpdate);
    };
  }, [shouldLoadHeroVideo]);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const scrollToRegistration = (destination?: Destination2027) => {
    if (destination) setSelectedDestination(destination);
    scrollToSection('inscripcion');
    setFocusTrigger((prev) => prev + 1);
  };

  return (
    <div className="min-h-screen bg-[#FFFFFF] text-[#0A0A0A] theme-light selection:bg-[#0A0A0A] selection:text-[#FFFFFF]">
      {/* Header */}
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled || mobileMenuOpen
            ? 'bg-[#FFFFFF]/95 backdrop-blur-md border-b border-black/10'
            : 'bg-gradient-to-b from-[#000000]/65 via-[#000000]/20 to-transparent'
        }`}
      >
        <div className="max-w-[1360px] mx-auto px-6 sm:px-8 h-[68px] sm:h-[72px] flex items-center justify-between gap-4">
          <a
            href="#inicio"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
              setMobileMenuOpen(false);
            }}
            aria-label="KBANA Expeditions — Inicio"
            className="inline-flex items-center shrink-0 min-h-[44px] py-2 -ml-2 px-2 focus-visible:outline-none"
          >
            <KbanaLogo
              size="sm"
              variant={scrolled || mobileMenuOpen ? 'outline-black' : 'outline-white'}
            />
          </a>

          <nav
            aria-label="Navegación principal"
            className="hidden lg:flex items-center gap-7"
          >
            {NAV_LINKS.map((link) => (
              <button
                key={link.href}
                type="button"
                onClick={() => scrollToSection(link.href.replace('#', ''))}
                className={`text-xs font-medium uppercase tracking-[0.14em] transition-colors cursor-pointer whitespace-nowrap ${
                  scrolled
                    ? 'text-[#0A0A0A]/75 hover:text-[#0A0A0A]'
                    : 'text-[#FFFFFF]/85 hover:text-[#FFFFFF]'
                }`}
              >
                {link.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
            <div className="hidden lg:flex items-center">
              <ThemeToggle
                theme={scrolled ? theme : 'dark'}
                onToggle={onToggleTheme}
                variant="icon"
              />
            </div>

            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={`hidden sm:inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.12em] px-4 py-2 border transition-colors whitespace-nowrap ${
                scrolled
                  ? 'border-black/25 text-[#0A0A0A] hover:bg-[#0A0A0A] hover:text-[#FFFFFF] hover:border-[#0A0A0A]'
                  : 'border-white/35 text-[#FFFFFF] hover:bg-[#FFFFFF] hover:text-[#0A0A0A]'
              }`}
            >
              <span>Instagram</span>
              <InstagramIcon className="w-3.5 h-3.5" />
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
              aria-expanded={mobileMenuOpen}
              className={`lg:hidden inline-flex items-center justify-center min-w-[44px] min-h-[44px] border transition-colors cursor-pointer ${
                scrolled || mobileMenuOpen
                  ? 'border-black/25 text-[#0A0A0A] hover:bg-[#0A0A0A] hover:text-[#FFFFFF]'
                  : 'border-white/35 text-[#FFFFFF] hover:bg-[#FFFFFF] hover:text-[#0A0A0A]'
              }`}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        <div
          data-open={mobileMenuOpen}
          aria-hidden={!mobileMenuOpen}
          className="lg:hidden collapse-panel bg-[#FFFFFF] border-b border-black/10"
        >
          <div className="collapse-inner">
            <nav
              aria-label="Navegación móvil"
              className="px-6 py-4 flex flex-col divide-y divide-black/[0.08]"
            >
              {NAV_LINKS.map((link) => (
                <button
                  key={link.href}
                  type="button"
                  tabIndex={mobileMenuOpen ? 0 : -1}
                  onClick={() => scrollToSection(link.href.replace('#', ''))}
                  className="py-3.5 text-left text-xs font-medium uppercase tracking-[0.16em] text-[#0A0A0A] hover:opacity-65 transition-opacity cursor-pointer"
                >
                  {link.label}
                </button>
              ))}

              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                tabIndex={mobileMenuOpen ? 0 : -1}
                onClick={() => setMobileMenuOpen(false)}
                className="py-3.5 inline-flex items-center justify-between text-xs font-medium uppercase tracking-[0.16em] text-[#0A0A0A] hover:opacity-65 transition-opacity"
              >
                <span>Instagram</span>
                <InstagramIcon className="w-4 h-4" />
              </a>

              <ThemeToggle
                theme={theme}
                onToggle={() => {
                  onToggleTheme();
                  setMobileMenuOpen(false);
                }}
                variant="menu-row"
              />
            </nav>
          </div>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section
          id="inicio"
          className="relative min-h-[100svh] w-full flex flex-col justify-between overflow-hidden bg-[#0A0A0A]"
        >
          <div className="absolute inset-0 w-full h-full">
            <img
              src={MEDIA_ASSETS.heroVideo.poster}
              alt=""
              aria-hidden="true"
              fetchPriority="high"
              decoding="async"
              className="absolute inset-0 w-full h-full object-cover object-center"
            />
            <video
              ref={heroVideoRef}
              src={shouldLoadHeroVideo ? MEDIA_ASSETS.heroVideo.src : undefined}
              poster={MEDIA_ASSETS.heroVideo.poster}
              autoPlay={shouldLoadHeroVideo}
              muted
              loop
              playsInline
              preload={shouldLoadHeroVideo ? 'metadata' : 'none'}
              onLoadedData={() => setHeroReady(true)}
              onPlaying={() => setHeroReady(true)}
              aria-hidden="true"
              className={`relative z-[1] w-full h-full object-cover object-center transition-opacity duration-700 ${
                heroReady ? 'opacity-100' : 'opacity-0'
              }`}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-[2] bg-gradient-to-b from-black/60 via-black/25 to-black/85"
            />
          </div>

          <div className="relative z-10 w-full max-w-[1360px] mx-auto px-6 sm:px-8 pt-24 sm:pt-28">
            <p className="kbana-script text-lg sm:text-xl text-white/85">
              Se escribe KBANA · se pronuncia Cabana
            </p>
          </div>

          <div className="relative z-10 w-full max-w-[1360px] mx-auto px-6 sm:px-8 pb-12 sm:pb-16 lg:pb-20 pt-16 sm:pt-24">
            <div className="max-w-3xl">
              <h1 className="kbana-type text-white text-[clamp(2.25rem,6.2vw,5rem)] leading-[0.98] [text-wrap:balance] mb-5 sm:mb-6">
                {BRAND_COPY.heroHeadline}
              </h1>
              <p className="font-body text-base sm:text-xl text-white/90 leading-relaxed max-w-xl mb-8 sm:mb-10">
                {BRAND_COPY.heroSubheadline}
              </p>

              <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-7">
                <button
                  type="button"
                  onClick={() => scrollToRegistration('Mar Rojo')}
                  className="group w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-[#FFFFFF] hover:bg-[#F4F4F0] text-[#0A0A0A] text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] px-7 sm:px-8 py-4 transition-colors cursor-pointer"
                >
                  <span>¿Te sumás a la próxima?</span>
                  <MinimalArrow />
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSection('expediciones')}
                  className="inline-flex items-center justify-center sm:justify-start gap-2 min-h-[44px] text-xs sm:text-sm font-medium uppercase tracking-[0.14em] text-white/85 hover:text-white underline underline-offset-8 decoration-white/40 hover:decoration-white transition-colors py-3 cursor-pointer"
                >
                  <span>Ver próximas expediciones ↓</span>
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Manifesto */}
        <section
          id="quienes-somos"
          className="scroll-mt-16 bg-[#FFFFFF] text-[#0A0A0A]"
        >
          <div className="max-w-[1360px] mx-auto px-6 py-10 sm:px-8 sm:py-18 lg:py-22">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start">
              <div className="lg:col-span-5 min-w-0 space-y-4 sm:space-y-5">
                <h2 className="kbana-type text-[#0A0A0A] text-[clamp(1.85rem,4vw,3.35rem)] leading-[1.04] [text-wrap:balance]">
                  ¿Quiénes somos?
                </h2>
                <p className="kbana-script text-xl sm:text-2xl text-[#636360]">
                  {BRAND_COPY.manifestoTagline}
                </p>
              </div>

              <div className="lg:col-span-7 min-w-0 space-y-5 sm:space-y-6 text-base sm:text-lg leading-relaxed text-[#262626]">
                <p className="text-lg sm:text-xl font-medium leading-snug text-[#0A0A0A]">
                  {BRAND_COPY.manifestoIntro}
                </p>
                <p className="kbana-script text-2xl sm:text-[1.75rem] leading-snug text-[#525252]">
                  {BRAND_COPY.manifestoScript}
                </p>
                <p className="text-[#525252]">{BRAND_COPY.manifestoCommunity}</p>
                <p>{BRAND_COPY.manifestoExpeditions}</p>
                <p>{BRAND_COPY.manifestoMix}</p>
                <p className="pt-4 border-t border-black/10 kbana-type text-base sm:text-xl leading-snug text-[#0A0A0A]">
                  {BRAND_COPY.manifestoClosing}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Upcoming Expeditions (Ex-02 & Ex-03) */}
        <section
          id="expediciones"
          className="scroll-mt-16 bg-[#F5F5F2] text-[#0A0A0A] border-t border-black/10"
        >
          <div className="max-w-[1360px] mx-auto px-5 sm:px-8 py-12 sm:py-18 lg:py-22">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 sm:gap-5 pb-7 sm:pb-10">
              <div className="space-y-2.5 sm:space-y-3 max-w-2xl">
                <p className="font-mono uppercase tracking-[0.16em] text-[11px] sm:text-xs text-[#636360]">
                  Próximas salidas · Radar 2027
                </p>
                <h2 className="kbana-type text-[#0A0A0A] text-[clamp(1.75rem,3.6vw,3rem)] leading-[1.06] [text-wrap:balance]">
                  Próximas expediciones
                </h2>
              </div>
              <p className="text-sm sm:text-base text-[#525252] max-w-md leading-relaxed">
                Los cupos de cada expedición se abren primero para quienes están anotados en el formulario antes de publicarse en Instagram.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {UPCOMING_EXPEDITIONS.map((expedition) => (
                <article
                  key={expedition.number}
                  className="bg-[#FFFFFF] border border-black/[0.12] border-t-2 border-t-[#0A0A0A] p-5 sm:p-8 lg:p-10 flex flex-col justify-between gap-6 sm:gap-7"
                >
                  <div className="space-y-5">
                    <div className="space-y-2">
                      <h3 className="kbana-type text-[1.65rem] sm:text-[1.95rem] text-[#0A0A0A] leading-[1.06] [text-wrap:balance]">
                        {expedition.title}
                      </h3>
                      <p className="font-mono text-[11px] sm:text-xs uppercase tracking-[0.14em] text-[#636360] leading-relaxed">
                        {expedition.subtitle}
                      </p>
                    </div>

                    <div className="-mx-5 sm:-mx-8 lg:-mx-10 px-5 sm:px-8 lg:px-10 py-3.5 bg-[#0A0A0A]/[0.03] border-y border-black/10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                      <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#636360]">
                        Fecha tentativa
                      </span>
                      <span className="text-base sm:text-[1.05rem] font-semibold text-[#0A0A0A] tabular-nums">
                        {expedition.date}
                      </span>
                    </div>

                    <p className="text-[15px] sm:text-base text-[#525252] leading-[1.6]">
                      {expedition.description}
                    </p>
                  </div>

                  <div className="space-y-6">
                    <div className="divide-y divide-black/[0.08] border-t border-black/10">
                      {expedition.specs.map((spec) => (
                        <div
                          key={spec.label}
                          className="py-3.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 sm:gap-4"
                        >
                          <span className="font-mono uppercase tracking-[0.12em] text-[11px] sm:text-xs text-[#636360]">
                            {spec.label}
                          </span>
                          <span className="text-sm sm:text-base text-[#0A0A0A] font-medium sm:text-right">
                            {spec.value}
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="pt-1">
                      <button
                        type="button"
                        onClick={() => scrollToRegistration(expedition.targetDestination)}
                        aria-label={`${expedition.ctaLabel} sobre ${expedition.title}`}
                        className="group w-full min-h-[52px] inline-flex items-center justify-center gap-3 bg-[#0A0A0A] hover:bg-[#262626] active:scale-[0.99] text-[#FFFFFF] border border-[#0A0A0A] hover:border-[#262626] text-[11px] sm:text-xs font-semibold uppercase tracking-[0.12em] sm:tracking-[0.14em] px-5 sm:px-7 py-3.5 whitespace-nowrap transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A0A0A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFFFFF]"
                      >
                        <span>{expedition.ctaLabel}</span>
                        <MinimalArrow className="text-current shrink-0" />
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <EditorialBanner
          image={BRAND_IMAGES.mountainBanner}
          alt="Próximamente... nos vamos a la montaña — KBANA Expeditions"
          intrinsic
          intrinsicWidth={719}
          intrinsicHeight={240}
        />

        <RegistrationSection
          selectedDestination={selectedDestination}
          focusTrigger={focusTrigger}
          theme="light"
        />

        {/* Ex-01 Mar Rojo Logbook */}
        <section
          id="ex-01"
          className="scroll-mt-16 bg-[#FFFFFF] text-[#0A0A0A]"
        >
          <EditorialBanner
            image={BRAND_IMAGES.dolphinBanner}
            alt="Delfín nadando bajo el agua en el Mar Rojo — KBANA Expeditions"
            objectPosition="object-[50%_42%]"
            heightClass="h-[240px] sm:h-[360px] lg:h-[440px]"
            gentleParallax
          />

          <div className="max-w-[1360px] mx-auto px-6 py-10 sm:px-8 sm:py-18 lg:py-22">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start">
              <div className="lg:col-span-6 min-w-0 space-y-3 sm:space-y-4">
                <p className="font-mono uppercase tracking-[0.16em] text-xs text-[#636360]">
                  Bitácora · Expedición Inaugural
                </p>
                <h2 className="kbana-type text-[#0A0A0A] text-[clamp(1.9rem,4vw,3.4rem)] leading-[1.04] [text-wrap:balance]">
                  Ex-01 · Mar Rojo
                </h2>
                <p className="kbana-script text-xl sm:text-2xl text-[#636360]">
                  Delfines, pecios históricos y azul infinito
                </p>
              </div>

              <div className="lg:col-span-6 min-w-0 space-y-4">
                <p className="text-sm sm:text-base text-[#525252] leading-relaxed">
                  Nuestra primera expedición no podía haber empezado mejor. Dejamos tierra firme para adentrarnos en el corazón del Mar Rojo, entre paredes verticales cubiertas de coral, encuentros con delfines en libertad y pecios históricos que esconden décadas de historia bajo aguas con más de 30 metros de visibilidad.
                </p>
                <p className="text-sm sm:text-base text-[#262626] leading-relaxed">
                  Siete días explorando un auténtico paraíso submarino, compartiendo aventuras y creando recuerdos difíciles de superar.
                </p>
                <p className="kbana-script text-xl sm:text-2xl text-[#525252] pt-1">
                  La primera de muchas.
                </p>
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => scrollToRegistration('Mar Rojo')}
                    className="group w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-[#0A0A0A] hover:bg-[#262626] text-[#FFFFFF] text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] px-7 py-3.5 transition-colors cursor-pointer"
                  >
                    <span>¡Me apunto a la próxima!</span>
                    <MinimalArrow />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        <EditorialBanner
          image={BRAND_IMAGES.snowboardPeak}
          alt="Snowboarder en cumbre nevada — KBANA Expeditions"
          objectPosition="object-[50%_22%]"
        />

        {/* Community */}
        <section
          id="comunidad"
          className="scroll-mt-16 border-t border-black/10 bg-[#F6F6F3] text-[#0A0A0A]"
        >
          <div className="max-w-[1360px] mx-auto px-6 py-12 sm:px-8 sm:py-18">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
              <div className="space-y-3 max-w-2xl">
                <p className="font-mono uppercase tracking-[0.16em] text-xs text-[#636360]">
                  Comunidad · {INSTAGRAM_HANDLE}
                </p>
                <h2 className="kbana-type text-[#0A0A0A] text-[clamp(1.6rem,3.4vw,2.65rem)] leading-[1.08] [text-wrap:balance]">
                  Seguí el diario de a bordo en tiempo real.
                </h2>
                <p className="text-sm sm:text-base text-[#525252] leading-relaxed">
                  Crónicas de viaje, videos bajo el agua y adelantos de las próximas rutas antes de abrir la lista pública.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center gap-4 shrink-0">
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 border border-black/25 hover:border-[#0A0A0A] hover:bg-[#0A0A0A] hover:text-[#FFFFFF] text-[#0A0A0A] text-xs font-semibold uppercase tracking-[0.14em] px-7 py-4 transition-colors whitespace-nowrap"
                >
                  <span>Seguí a {INSTAGRAM_HANDLE}</span>
                  <InstagramIcon className="w-4 h-4 shrink-0" />
                </a>
                <button
                  type="button"
                  onClick={() => scrollToRegistration()}
                  className="inline-flex items-center justify-center sm:justify-start gap-2 text-xs font-medium uppercase tracking-[0.14em] text-[#525252] hover:text-[#0A0A0A] underline underline-offset-8 decoration-black/25 hover:decoration-black transition-colors py-2 cursor-pointer whitespace-nowrap"
                >
                  <span>Preinscripción directa ↑</span>
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section
          id="faq"
          className="scroll-mt-16 bg-[#FFFFFF] border-t border-black/10 px-6 py-10 sm:px-8 sm:py-18 lg:py-22"
        >
          <div className="max-w-[1360px] mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-10 lg:gap-16">
              <div className="lg:col-span-4 min-w-0 space-y-3 sm:space-y-5">
                <p className="font-mono uppercase tracking-widest text-xs text-[#636360]">
                  PREGUNTAS FRECUENTES
                </p>
                <h2 className="kbana-type text-[#0A0A0A] text-[clamp(1.7rem,3.4vw,2.75rem)] leading-[1.08] [text-wrap:balance]">
                  Antes de embarcar.
                </h2>
                <p className="text-sm sm:text-base text-[#525252] leading-relaxed">
                  Resolvemos las dudas habituales sobre certificaciones, vuelos, equipo y cómo funcionan nuestros cupos en grupo.
                </p>
              </div>

              <div className="lg:col-span-8 min-w-0 divide-y divide-black/10 border-t border-b border-black/12">
                {FAQ_ITEMS.map((item, idx) => {
                  const isOpen = openFaqIndex === idx;
                  return (
                    <div key={item.index}>
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                        className="w-full py-4 sm:py-6 flex items-start justify-between gap-4 sm:gap-6 text-left cursor-pointer group focus-visible:outline-none"
                      >
                        <div className="flex items-baseline gap-3.5 sm:gap-6 min-w-0">
                          <span className="font-mono text-xs tracking-widest text-[#636360] tabular-nums shrink-0">
                            {item.index}
                          </span>
                          <span className="font-body text-base sm:text-xl font-semibold text-[#0A0A0A] group-hover:opacity-65 transition-opacity leading-snug">
                            {item.question}
                          </span>
                        </div>
                        <span className="w-8 h-8 border border-black/20 flex items-center justify-center text-[#0A0A0A] group-hover:bg-[#0A0A0A] group-hover:text-[#FFFFFF] transition-colors shrink-0 mt-0.5">
                          {isOpen ? (
                            <Minus className="w-4 h-4" />
                          ) : (
                            <Plus className="w-4 h-4" />
                          )}
                        </span>
                      </button>

                      <div
                        data-open={isOpen}
                        aria-hidden={!isOpen}
                        className="collapse-panel"
                      >
                        <div className="collapse-inner">
                          <div className="pb-5 sm:pb-7 pl-7 sm:pl-11 pr-2 sm:pr-6 text-sm sm:text-base text-[#525252] leading-relaxed">
                            {item.answer}
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        <EditorialBanner
          image={BRAND_IMAGES.desertDunes}
          alt="Explorando dunas al atardecer — KBANA Expeditions"
          objectPosition="object-[50%_40%]"
        />

        {/* Experience Section */}
        <section
          id="experiencia"
          className="scroll-mt-16 bg-[#F6F6F3] border-t border-black/10 px-6 py-10 sm:px-8 sm:py-18 lg:py-22"
        >
          <div className="max-w-[1360px] mx-auto space-y-10 sm:space-y-14">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-16 items-end">
              <div className="lg:col-span-7 space-y-3">
                <p className="font-mono uppercase tracking-[0.16em] text-xs text-[#636360]">
                  La experiencia KBANA · Cómo viajamos
                </p>
                <h2 className="kbana-type text-[#0A0A0A] text-[clamp(1.65rem,3.4vw,2.75rem)] leading-[1.08] [text-wrap:balance]">
                  Buceo real, ritmo de barco y cero fricción logística.
                </h2>
              </div>
              <div className="lg:col-span-5">
                <p className="kbana-script text-xl sm:text-2xl text-[#636360]">
                  Salir · Explorar · Competir · Bailar · Conocer gente
                </p>
              </div>
            </div>

            {/* 3 Pillars */}
            <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-black/10 border-t border-b border-black/12">
              {EXPERIENCE_PILLARS.map((pillar) => (
                <div
                  key={pillar.number}
                  className="py-6 sm:py-8 md:px-7 first:md:pl-0 last:md:pr-0 space-y-2.5"
                >
                  <p className="font-mono uppercase tracking-[0.15em] text-xs text-[#636360] tabular-nums">
                    Pilar {pillar.number}
                  </p>
                  <h3 className="kbana-type text-base sm:text-lg leading-[1.2] text-[#0A0A0A]">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-[#525252] leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* High-contrast dark footer */}
      <footer className="bg-[#0A0A0A] text-[#F4F4F0] border-t border-black/15">
        <div className="max-w-[1360px] mx-auto px-6 py-10 sm:px-8 sm:py-16">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 pb-8 border-b border-white/[0.12]">
            <div className="space-y-3">
              <a
                href="#inicio"
                onClick={(e) => {
                  e.preventDefault();
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                aria-label="KBANA Expeditions — Volver arriba"
                className="inline-flex items-center"
              >
                <KbanaLogo size="sm" variant="outline-white" />
              </a>
              <p className="text-sm text-[#A3A39E] max-w-sm leading-relaxed">
                No seguimos rutas. Las creamos. Expediciones de buceo, deporte y comunidad.
              </p>
            </div>

            <nav
              aria-label="Navegación del pie de página"
              className="flex flex-wrap items-center gap-x-6 gap-y-3"
            >
              {NAV_LINKS.map((link) => (
                <button
                  key={link.href}
                  type="button"
                  onClick={() => scrollToSection(link.href.replace('#', ''))}
                  className="text-xs font-medium uppercase tracking-[0.14em] text-[#A3A39E] hover:text-[#FFFFFF] transition-colors cursor-pointer whitespace-nowrap"
                >
                  {link.label}
                </button>
              ))}
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-[#F4F4F0] hover:opacity-75 transition-opacity whitespace-nowrap"
              >
                <span>{INSTAGRAM_HANDLE}</span>
                <InstagramIcon className="w-3.5 h-3.5 shrink-0" />
              </a>
            </nav>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 font-mono text-[11px] uppercase tracking-[0.14em] text-[#A3A39E]">
            <p>© {new Date().getFullYear()} KBANA Expeditions</p>
            <p>Se escribe KBANA · Se pronuncia Cabana</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
