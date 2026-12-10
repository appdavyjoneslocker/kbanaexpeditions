import { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react';
import { Menu, Pause, Play, Plus, Minus, Volume2, VolumeX, X } from 'lucide-react';
import { KbanaLogo } from '../components/KbanaLogo';
import { ThemeToggle } from '../components/ThemeToggle';
import { EditorialBanner } from '../components/EditorialBanner';
import {
  RegistrationSection,
  type Destination2027,
} from '../components/RegistrationSection';
import { BRAND_COPY, BRAND_IMAGES } from '../config/brand';
import {
  EXPERIENCE_PILLARS,
  EXPEDITION_SPECS,
  FAQ_ITEMS,
  ITINERARY_STAGES,
  UPCOMING_EXPEDITIONS,
} from '../config/expeditions';
import { INSTAGRAM_HANDLE, INSTAGRAM_URL, MEDIA_ASSETS } from '../config/media';

interface ProposalEditorialBWProps {
  selectedDestination: Destination2027;
  focusTrigger: number;
  onNavigateToForm: (destination?: Destination2027) => void;
  onToggleTheme: () => void;
}

const NAV_LINKS = [
  { href: '#expediciones', id: 'expediciones', label: 'Expediciones' },
  { href: '#experiencia', id: 'experiencia', label: 'La Experiencia' },
  { href: '#comunidad', id: 'comunidad', label: 'Comunidad' },
  { href: '#faq', id: 'faq', label: 'FAQ' },
];

export function ProposalEditorialBW({
  selectedDestination,
  focusTrigger,
  onNavigateToForm,
  onToggleTheme,
}: ProposalEditorialBWProps) {
  const heroSectionRef = useRef<HTMLElement>(null);
  const heroVideoRef = useRef<HTMLVideoElement>(null);
  const [heroReady, setHeroReady] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress: heroScrollProgress } = useScroll({
    target: heroSectionRef,
    offset: ['start start', 'end start'],
  });
  const heroMediaY = useTransform(heroScrollProgress, [0, 1], ['0%', '8%']);
  const heroMediaScale = useTransform(heroScrollProgress, [0, 1], [1.08, 1.14]);

  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState('');
  const [mobileOpen, setMobileOpen] = useState(false);

  const capsulesSectionRef = useRef<HTMLElement>(null);
  const mobileTrackRef = useRef<HTMLDivElement>(null);
  const capsuleRefs = useRef<Array<HTMLVideoElement | null>>([]);
  const [nearCapsules, setNearCapsules] = useState(false);
  const [activeMobileReel, setActiveMobileReel] = useState(0);
  const [activeAudioIdx, setActiveAudioIdx] = useState<number | null>(null);
  const [pausedMap, setPausedMap] = useState<Record<number, boolean>>({});
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? Math.min(1, Math.max(0, y / docHeight)) : 0);

      const offset = y + 160;
      let current = '';
      for (const link of NAV_LINKS) {
        const el = document.getElementById(link.id);
        if (el && el.offsetTop <= offset) {
          current = link.id;
        }
      }
      setActiveSection(current);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  useEffect(() => {
    const el = capsulesSectionRef.current;
    if (!el) return;
    if (typeof IntersectionObserver === 'undefined') {
      setNearCapsules(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setNearCapsules(true);
          observer.disconnect();
        }
      },
      { rootMargin: '400px 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!nearCapsules) return;
    capsuleRefs.current.forEach((video, idx) => {
      if (!video) return;
      video.muted = activeAudioIdx !== idx;
      if (pausedMap[idx]) {
        video.pause();
      } else {
        video.play().catch(() => {});
      }
    });
  }, [nearCapsules, activeAudioIdx, pausedMap]);

  const scrollToMobileReel = (idx: number) => {
    const track = mobileTrackRef.current;
    if (track) {
      track.scrollTo({ left: idx * track.clientWidth, behavior: 'smooth' });
    }
    setActiveMobileReel(idx);
  };

  const handleMobileTrackScroll = () => {
    const track = mobileTrackRef.current;
    if (!track || track.clientWidth === 0) return;
    const nextIdx = Math.round(track.scrollLeft / track.clientWidth);
    if (
      nextIdx !== activeMobileReel &&
      nextIdx >= 0 &&
      nextIdx < MEDIA_ASSETS.reels.length
    ) {
      setActiveMobileReel(nextIdx);
    }
  };

  return (
    <div className="min-h-screen overflow-x-clip bg-[#FFFFFF] text-[#0A0A0A] selection:bg-[#0A0A0A] selection:text-[#FFFFFF]">
      {/* Clean 3-Zone Light Header */}
      <header
        className={`sticky top-0 z-50 transition-colors duration-200 border-b ${
          scrolled
            ? 'bg-[#FFFFFF]/95 backdrop-blur-md border-black/[0.12]'
            : 'bg-[#FFFFFF]/90 backdrop-blur-sm border-black/[0.08]'
        }`}
      >
        <div className="max-w-[1360px] mx-auto px-6 sm:px-8 h-[68px] sm:h-[72px] flex items-center justify-between gap-6 sm:gap-8">
          <a
            href="#hero"
            aria-label="KBANA Expeditions — Inicio"
            className="inline-flex items-center pl-[3px] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#0A0A0A]"
          >
            <KbanaLogo size="md" variant="solid-white" />
          </a>

          <nav
            aria-label="Navegación principal"
            className="hidden md:flex items-center gap-7 lg:gap-9 text-xs font-semibold uppercase tracking-[0.14em]"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? 'location' : undefined}
                  className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:bg-[#0A0A0A] after:transition-all after:duration-200 ${
                    isActive
                      ? 'text-[#0A0A0A] after:w-full'
                      : 'text-[#636360] hover:text-[#0A0A0A] after:w-0 hover:after:w-full'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2.5 shrink-0">
            <div className="hidden md:inline-flex">
              <ThemeToggle theme="light" onToggle={onToggleTheme} variant="icon" />
            </div>

            <button
              type="button"
              onClick={() => onNavigateToForm('Mar Rojo')}
              className="hidden md:inline-flex items-center justify-center bg-[#0A0A0A] hover:bg-[#262626] text-[#FFFFFF] text-xs font-semibold uppercase tracking-[0.14em] px-4 py-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Inscripción
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((p) => !p)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
              className="md:hidden inline-flex items-center justify-center w-10 h-10 -mr-2 text-[#0A0A0A] cursor-pointer"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        <div
          aria-hidden="true"
          className="h-[1.5px] bg-[#0A0A0A] origin-left transition-transform duration-75"
          style={{ transform: `scaleX(${scrollProgress})` }}
        />

        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="md:hidden bg-[#FFFFFF] border-t border-black/10 px-6 py-4"
            >
              <nav className="flex flex-col divide-y divide-black/10 text-xs font-semibold uppercase tracking-[0.14em]">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="py-4 flex items-center justify-between"
                  >
                    <span>{link.label}</span>
                    {activeSection === link.id && <span aria-hidden="true">→</span>}
                  </a>
                ))}
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onNavigateToForm('Mar Rojo');
                  }}
                  className="py-4 text-left flex items-center justify-between"
                >
                  <span>Inscripción</span>
                  <span aria-hidden="true">↓</span>
                </button>
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileOpen(false)}
                  className="py-4 text-[#636360] flex items-center justify-between"
                >
                  <span>{INSTAGRAM_HANDLE}</span>
                  <span aria-hidden="true">↗</span>
                </a>
                <ThemeToggle
                  theme="light"
                  onToggle={() => {
                    setMobileOpen(false);
                    onToggleTheme();
                  }}
                  variant="menu-row"
                />
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main>
        {/* 1. Split Hero Compacto & Limpio */}
        <section
          ref={heroSectionRef}
          id="hero"
          className="max-w-[1360px] mx-auto px-6 sm:px-8 pt-5 pb-6 sm:py-10 lg:py-12"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-stretch">
            {/* Left White Editorial Block */}
            <div className="lg:col-span-6 min-w-0 flex flex-col justify-between space-y-5 sm:space-y-6 py-0 sm:py-1">
              <div className="space-y-3 sm:space-y-4">
                <p className="kbana-script text-xl sm:text-2xl text-[#525252] -rotate-1">
                  Se escribe KBANA · se pronuncia Cabana
                </p>

                <h1 className="kbana-type text-[#0A0A0A] text-[clamp(2rem,5.2vw,3.85rem)] leading-[1.04] [text-wrap:balance]">
                  {BRAND_COPY.heroHeadline}
                </h1>

                <p className="text-base sm:text-xl text-[#3F3F3D] max-w-[42ch] leading-relaxed">
                  {BRAND_COPY.heroSubheadline}
                </p>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4 pt-1 sm:pt-2">
                <button
                  type="button"
                  onClick={() => onNavigateToForm('Mar Rojo')}
                  className="group w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#0A0A0A] hover:bg-[#262626] text-[#FFFFFF] text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] px-7 py-4 transition-colors cursor-pointer"
                >
                  <span>¿Te vienes a la próxima?</span>
                  <span
                    aria-hidden="true"
                    className="leading-none group-hover:translate-x-0.5 transition-transform"
                  >
                    →
                  </span>
                </button>

                <a
                  href="#expediciones"
                  className="inline-flex items-center justify-center gap-2 border border-black/25 hover:border-black text-[#0A0A0A] text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] px-6 py-4 transition-colors"
                >
                  <span>Ver Ex-01 y Manifiesto</span>
                  <span aria-hidden="true">↓</span>
                </a>
              </div>
            </div>

            {/* Right Full-Height Ocean Video Showcase (cropped clean of top watermark) */}
            <div className="lg:col-span-6 min-w-0 relative min-h-[380px] sm:min-h-[480px] bg-[#0A0A0A] overflow-hidden">
              <motion.div
                style={
                  prefersReducedMotion
                    ? { scale: 1.08 }
                    : { y: heroMediaY, scale: heroMediaScale }
                }
                className="absolute inset-0 will-change-transform"
              >
                <img
                  src={MEDIA_ASSETS.heroVideo.poster}
                  alt="Expedición submarina KBANA en el Mar Rojo"
                  fetchPriority="high"
                  className="absolute inset-0 w-full h-full object-cover object-center"
                />
                <video
                  ref={heroVideoRef}
                  src={MEDIA_ASSETS.heroVideo.src}
                  poster={MEDIA_ASSETS.heroVideo.poster}
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="auto"
                  onPlaying={() => setHeroReady(true)}
                  className={`absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-500 ${
                    heroReady ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              </motion.div>
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20"
              />
              <div className="absolute top-5 left-5 right-5 flex items-center justify-between gap-4">
                <KbanaLogo size="sm" variant="adaptive" accentColor="#1E5C8B" />
                <span className="kbana-script text-xl text-white/95">
                  Mar Rojo · Vida a bordo
                </span>
              </div>
              <div className="absolute bottom-5 left-5 right-5 text-white flex flex-wrap items-end justify-between gap-4">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-white/75">
                    27°43&apos;N 34°15&apos;E
                  </p>
                  <p className="kbana-type text-sm sm:text-base mt-1">
                    Ex-01 · Arrecifes &amp; Pecios
                  </p>
                </div>
                <span className="kbana-script text-lg text-white/90">
                  +30m visibilidad
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Manifiesto + Banner Montaña + Bitácora Ex-01 */}
        <section
          id="expediciones"
          className="scroll-mt-16 border-t border-black/15"
        >
          {/* ¿Qué es KBANA? */}
          <div className="max-w-[1360px] mx-auto px-6 sm:px-8 pt-6 pb-8 sm:py-14 space-y-5 sm:space-y-8">
            <div className="border-b border-black/15 pb-3 space-y-1.5">
              <span className="block font-mono uppercase tracking-[0.16em] text-xs font-semibold text-[#0A0A0A]">
                ¿Qué es KBANA?
              </span>
              <div className="flex items-center justify-between gap-3">
                <span className="font-mono uppercase tracking-[0.14em] sm:tracking-[0.16em] text-[10px] sm:text-[11px] text-[#525252]">
                  Movimiento
                </span>
                <span className="font-mono text-[10px] sm:text-[11px] tracking-[0.12em] sm:tracking-[0.2em] text-[#525252] text-right">
                  {BRAND_COPY.vowelLessTokens.join(' · ')}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-12 items-start">
              <div className="lg:col-span-6 min-w-0 space-y-3 sm:space-y-5">
                <h2 className="kbana-type text-[#0A0A0A] text-[clamp(1.75rem,3.8vw,3rem)] leading-[1.06] [text-wrap:balance]">
                  No seguimos rutas. Las creamos.
                </h2>
                <p className="kbana-script text-2xl sm:text-[28px] text-[#0A0A0A] -rotate-1">
                  {BRAND_COPY.manifestoTagline}
                </p>
              </div>

              <div className="lg:col-span-6 min-w-0 space-y-3 sm:space-y-4">
                <p className="text-base sm:text-lg text-[#1F1F1E] leading-relaxed">
                  {BRAND_COPY.manifestoIntro} {BRAND_COPY.manifestoActions}
                </p>

                <p className="text-sm sm:text-base text-[#525252] leading-relaxed">
                  {BRAND_COPY.manifestoMix}
                </p>
              </div>
            </div>

            <div className="pt-4 border-t border-black/15 flex flex-wrap items-center justify-between gap-3">
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#525252]">
                {BRAND_COPY.actionWords.join(' ')}
              </span>
              <span className="kbana-script text-lg sm:text-xl text-[#525252]">
                Con el lugar. Con el cuerpo. Con otros.
              </span>
            </div>
          </div>

          {/* Horizontal Snowy Mountain Banner right between Manifesto & Ex-01 */}
          <EditorialBanner
            image={BRAND_IMAGES.alpineClouds}
            alt="Cumbre nevada emergiendo entre las nubes"
            metaLeft="MNTN · Movimiento sin fronteras"
            headline="Diseñado para perderse, no para encajar."
            handwrittenNote="Con el lugar. Con el cuerpo. Con otros."
            accentColor="#4A6B82"
            objectPosition="object-[center_62%]"
          />

          {/* Ex-01 Logbook */}
          <div className="max-w-[1360px] mx-auto px-6 sm:px-8 py-8 sm:py-14">
            <div className="pb-6 sm:pb-10">
              <div className="flex flex-wrap items-center justify-between gap-2 font-mono uppercase tracking-[0.15em] text-[11px] sm:text-xs text-[#525252] mb-3 sm:mb-4">
                <span>Bitácora Ex-01 · Edición inaugural</span>
                <span>27°43&apos;N 34°15&apos;E · Mar Rojo, Egipto</span>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-12 items-end">
                <div className="lg:col-span-7 min-w-0 space-y-4">
                  <h2 className="kbana-type text-[#0A0A0A] text-[clamp(1.65rem,3.6vw,2.9rem)] leading-[1.08] [text-wrap:balance]">
                    Ex-01: Mar Rojo, pecios y azul infinito
                  </h2>
                  <p className="text-base sm:text-xl text-[#262626] leading-relaxed max-w-2xl">
                    Nuestra primera gran aventura en el mar donde todo buceador quiere estar.
                  </p>
                </div>

                <div className="lg:col-span-5 min-w-0">
                  <p className="text-sm sm:text-base text-[#525252] leading-relaxed">
                    Dejamos tierra firme para sumergirnos en uno de los ecosistemas marinos más vivos del planeta: paredes verticales cubiertas de coral blando, delfines en libertad y pecios históricos con más de 30 metros de visibilidad.
                  </p>
                </div>
              </div>
            </div>

            <motion.div
              initial={prefersReducedMotion ? false : { scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="h-px bg-black/15 origin-left"
            />

            {/* 4-Column Spec Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-black/[0.12] border-b border-black/15">
              {EXPEDITION_SPECS.map((spec, idx) => (
                <motion.div
                  key={spec.label}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: 0.45,
                    delay: idx * 0.06,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="bg-[#FFFFFF] py-4 sm:p-5 lg:first:pl-0 lg:last:pr-0 min-w-0"
                >
                  <div className="font-mono uppercase tracking-[0.15em] text-[11px] sm:text-xs text-[#525252] mb-1.5">
                    {spec.label}
                  </div>
                  <div className="text-sm sm:text-base font-semibold text-[#0A0A0A] tabular-nums">
                    {spec.value}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Itinerary */}
            <div className="pt-7 sm:pt-10">
              <div className="font-mono uppercase tracking-[0.15em] text-xs text-[#525252] pb-3.5">
                Itinerario de ruta · Ex-01
              </div>
              <motion.div
                initial={prefersReducedMotion ? false : { scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                className="h-px bg-black/15 origin-left"
              />

              <div className="grid grid-cols-1 lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-black/15 border-b border-black/15">
                {ITINERARY_STAGES.map((stage, idx) => (
                  <motion.div
                    key={stage.index}
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: 0.48,
                      delay: idx * 0.08,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="py-5 sm:py-7 lg:py-9 lg:px-8 lg:first:pl-0 lg:last:pr-0 min-w-0 flex flex-col justify-between space-y-3 sm:space-y-4"
                  >
                    <div className="space-y-2.5 sm:space-y-3">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <span className="font-mono uppercase tracking-[0.15em] text-xs text-[#525252] tabular-nums">
                          Punto {stage.index}
                        </span>
                        <span className="font-mono uppercase tracking-[0.15em] text-[11px] text-[#737373]">
                          {stage.location}
                        </span>
                      </div>
                      <h3 className="kbana-type text-base sm:text-lg text-[#0A0A0A] leading-[1.18]">
                        {stage.title}
                      </h3>
                    </div>
                    <p className="text-sm sm:text-base text-[#525252] leading-relaxed">
                      {stage.description}
                    </p>
                  </motion.div>
                ))}
              </div>

              <div className="pt-6 sm:pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 sm:gap-6">
                <p className="font-mono uppercase tracking-[0.14em] text-xs text-[#525252] leading-relaxed">
                  Una semana de buceo intenso y vida a bordo en grupo reducido
                </p>
                <button
                  type="button"
                  onClick={() => onNavigateToForm('Mar Rojo')}
                  className="group w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#0A0A0A] hover:bg-[#262626] text-[#FFFFFF] text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] px-7 py-4 transition-colors duration-150 cursor-pointer shrink-0"
                >
                  <span>Apuntarme a la próxima</span>
                  <span
                    aria-hidden="true"
                    className="leading-none transition-transform duration-150 group-hover:translate-x-0.5"
                  >
                    →
                  </span>
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Panoramic PDF Banner 2: Snowboard Peaks */}
        <EditorialBanner
          image={BRAND_IMAGES.snowboardPeak}
          alt="Snowboarder frente a cumbres nevadas"
          metaLeft="MNTN · Nieve & Altura"
          headline="Salir. Explorar. Competir. Bailar."
          handwrittenNote="Siempre en movimiento"
          accentColor="#4A6B82"
          objectPosition="object-[center_42%]"
        />

        {/* 3. Banda Negra Inmersiva: Cápsulas 9:16 + 3 Pilares */}
        <section
          ref={capsulesSectionRef}
          id="experiencia"
          className="scroll-mt-16 bg-[#000000] text-[#F4F4F0] px-6 sm:px-8 py-10 sm:py-18"
        >
          <div className="max-w-[1360px] mx-auto space-y-8 sm:space-y-14">
            {/* Header */}
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 sm:gap-6 border-b border-white/[0.14] pb-6 sm:pb-8">
              <div className="space-y-3">
                <p className="font-mono uppercase tracking-[0.15em] text-xs text-[#A3A39E]">
                  La experiencia KBANA · Cómo viajamos
                </p>
                <h2 className="kbana-type text-white text-[clamp(1.6rem,3.4vw,2.75rem)] leading-[1.08] [text-wrap:balance] max-w-3xl">
                  Buceo real, ritmo de barco y cero fricción logística.
                </h2>
              </div>
              <p className="kbana-script text-2xl text-[#A3A39E] shrink-0">
                Salir · Explorar · Competir · Bailar · Conocer gente
              </p>
            </div>

            {/* Mobile Horizontal Swipe Hint & Tabs */}
            <div className="md:hidden flex items-center justify-between border-b border-white/[0.12] pb-3">
              <span className="font-mono uppercase tracking-[0.14em] text-[11px] text-[#A3A39E]">
                Desliza cápsulas
              </span>
              <div className="flex items-center gap-3">
                {MEDIA_ASSETS.reels.map((reel, idx) => (
                  <button
                    key={reel.id}
                    type="button"
                    onClick={() => scrollToMobileReel(idx)}
                    className={`font-mono text-[11px] uppercase tracking-[0.12em] py-1 cursor-pointer ${
                      idx === activeMobileReel
                        ? 'text-white border-b border-white'
                        : 'text-[#A3A39E]'
                    }`}
                  >
                    0{idx + 1}
                  </button>
                ))}
              </div>
            </div>

            {/* Video Trio: Horizontal Snap on Mobile, 3-Column Strip on Desktop */}
            <div
              ref={mobileTrackRef}
              onScroll={handleMobileTrackScroll}
              className="flex md:grid md:grid-cols-3 gap-6 overflow-x-auto md:overflow-visible snap-x snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden -mx-6 px-6 md:mx-0 md:px-0"
            >
              {MEDIA_ASSETS.reels.map((reel, idx) => {
                const isMuted = activeAudioIdx !== idx;
                const isPaused = Boolean(pausedMap[idx]);
                return (
                  <div
                    key={reel.id}
                    className="w-[82vw] max-w-[360px] md:w-auto md:max-w-none shrink-0 snap-center space-y-4 min-w-0"
                  >
                    <div className="relative aspect-[9/16] bg-[#0B0B0B] overflow-hidden">
                      <img
                        src={reel.poster}
                        alt=""
                        aria-hidden="true"
                        loading="lazy"
                        className="absolute inset-0 w-full h-full object-cover"
                      />
                      <video
                        ref={(el) => {
                          capsuleRefs.current[idx] = el;
                        }}
                        src={nearCapsules ? reel.src : undefined}
                        poster={reel.poster}
                        autoPlay={nearCapsules}
                        loop
                        muted={isMuted}
                        playsInline
                        preload={nearCapsules ? 'metadata' : 'none'}
                        onClick={() =>
                          setPausedMap((prev) => ({ ...prev, [idx]: !prev[idx] }))
                        }
                        className="relative z-[1] w-full h-full object-cover cursor-pointer"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-x-0 bottom-0 z-[2] h-36 bg-gradient-to-t from-black/85 to-transparent pointer-events-none"
                      />

                      <div className="absolute top-3 right-3 z-10 flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() =>
                            setPausedMap((prev) => ({ ...prev, [idx]: !prev[idx] }))
                          }
                          aria-label={isPaused ? 'Reproducir' : 'Pausar'}
                          className="w-10 h-10 bg-black/70 border border-white/25 text-white flex items-center justify-center cursor-pointer hover:bg-white hover:text-black transition-colors"
                        >
                          {isPaused ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setActiveAudioIdx((curr) => (curr === idx ? null : idx))
                          }
                          aria-label={isMuted ? 'Activar sonido' : 'Silenciar'}
                          className="w-10 h-10 bg-black/70 border border-white/25 text-white flex items-center justify-center cursor-pointer hover:bg-white hover:text-black transition-colors"
                        >
                          {isMuted ? (
                            <VolumeX className="w-4 h-4" />
                          ) : (
                            <Volume2 className="w-4 h-4" />
                          )}
                        </button>
                      </div>

                      <div className="absolute bottom-4 left-4 right-4 z-[3] pointer-events-none">
                        <span className="font-mono text-[11px] uppercase tracking-[0.15em] text-white/75 block">
                          {reel.shortLabel}
                        </span>
                        <p className="text-sm text-white mt-1 leading-snug">{reel.caption}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* 3 Experience Pillars */}
            <div className="grid grid-cols-1 lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-white/[0.12] border-t border-b border-white/[0.12]">
              {EXPERIENCE_PILLARS.map((pillar) => (
                <div
                  key={pillar.number}
                  className="py-6 sm:py-8 lg:py-10 lg:px-8 lg:first:pl-0 lg:last:pr-0 space-y-2.5 sm:space-y-3 min-w-0"
                >
                  <div className="font-mono uppercase tracking-[0.15em] text-xs text-[#A3A39E] tabular-nums">
                    Pilar {pillar.number}
                  </div>
                  <h3 className="kbana-type text-base sm:text-lg leading-[1.2] text-[#F4F4F0]">
                    {pillar.title}
                  </h3>
                  <p className="text-sm sm:text-base text-[#A3A39E] leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Panoramic PDF Banner 3: Desert Dunes Sunset */}
        <EditorialBanner
          image={BRAND_IMAGES.desertDunes}
          alt="Sandboard al atardecer sobre dunas y oasis"
          metaLeft="ADVNTR · Dunas & Atardecer"
          headline="No viajamos para desconectar. Viajamos para conectar."
          handwrittenNote="Con el lugar y el cuerpo"
          accentColor="#C87A3B"
          objectPosition="object-[center_62%]"
        />

        {/* 4. Próximos Destinos (Ex-02 & Ex-03) + Comunidad */}
        <section
          id="comunidad"
          className="scroll-mt-16 max-w-[1360px] mx-auto px-6 sm:px-8 py-10 sm:py-18"
        >
          <div className="pb-6 sm:pb-8 border-b border-black/15 flex flex-col lg:flex-row lg:items-end justify-between gap-4 sm:gap-8">
            <div className="min-w-0 space-y-2.5 sm:space-y-3">
              <p className="font-mono uppercase tracking-[0.15em] text-xs text-[#525252]">
                Próximos destinos · Lista prioritaria
              </p>
              <h2 className="kbana-type text-[#0A0A0A] text-[clamp(1.6rem,3.4vw,2.6rem)] leading-[1.08] [text-wrap:balance] max-w-2xl">
                Lo siguiente que estamos trazando en el mapa.
              </h2>
            </div>

            <p className="text-sm sm:text-base text-[#525252] max-w-md leading-relaxed">
              Las plazas de cada expedición se abren primero para quienes están apuntados en el formulario antes de publicarse en Instagram.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 border-b border-black/15 divide-y lg:divide-y-0 lg:divide-x divide-black/15">
            {UPCOMING_EXPEDITIONS.map((dest) => (
              <article
                key={dest.code}
                className="py-7 sm:py-9 lg:py-12 lg:first:pr-12 lg:last:pl-12 min-w-0 flex flex-col justify-between space-y-5 sm:space-y-7"
              >
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1.5 font-mono uppercase tracking-[0.14em] text-[11px] sm:text-xs text-[#525252]">
                    <span className="text-[#0A0A0A] font-medium">{dest.code}</span>
                    <span>{dest.status}</span>
                  </div>

                  <h3 className="kbana-type text-lg sm:text-xl leading-[1.15] text-[#0A0A0A] [text-wrap:balance]">
                    {dest.title}
                  </h3>

                  <p className="text-base sm:text-lg text-[#262626] leading-relaxed">
                    {dest.subtitle}
                  </p>

                  <p className="text-sm sm:text-base text-[#525252] leading-relaxed">
                    {dest.description}
                  </p>
                </div>

                <div className="space-y-6">
                  <dl className="divide-y divide-black/15 border-t border-b border-black/15">
                    {dest.specs.map((spec) => (
                      <div
                        key={spec.label}
                        className="py-3.5 flex items-center justify-between gap-4 text-xs sm:text-sm"
                      >
                        <dt className="font-mono uppercase tracking-[0.14em] text-[11px] sm:text-xs text-[#525252] shrink-0">
                          {spec.label}
                        </dt>
                        <dd className="text-[#0A0A0A] font-medium text-right min-w-0">
                          {spec.value}
                        </dd>
                      </div>
                    ))}
                  </dl>

                  <div>
                    <button
                      type="button"
                      onClick={() => onNavigateToForm(dest.targetDestination)}
                      className="group w-full sm:w-auto inline-flex items-center justify-center gap-2 border border-black/35 hover:border-[#0A0A0A] hover:bg-[#0A0A0A] text-[#0A0A0A] hover:text-[#FFFFFF] text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] px-6 py-4 transition-colors duration-150 cursor-pointer"
                    >
                      <span>{dest.ctaLabel}</span>
                      <span
                        aria-hidden="true"
                        className="leading-none transition-transform duration-150 group-hover:translate-x-0.5"
                      >
                        →
                      </span>
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* @kbanaexpeditions Community Band */}
          <div className="pt-8 sm:pt-12 flex flex-col lg:flex-row lg:items-end justify-between gap-6 sm:gap-8">
            <div className="min-w-0 max-w-2xl space-y-2.5 sm:space-y-3">
              <p className="font-mono uppercase tracking-[0.15em] text-xs text-[#525252]">
                Comunidad · {INSTAGRAM_HANDLE}
              </p>
              <h3 className="kbana-type text-xl sm:text-2xl leading-[1.12] text-[#0A0A0A] [text-wrap:balance]">
                Sigue el diario de a bordo en tiempo real.
              </h3>
              <p className="text-sm sm:text-base text-[#525252] leading-relaxed">
                En Instagram compartimos las inmersiones de cada jornada, los momentos en cubierta, las fechas exactas antes del lanzamiento y el día a día de cada grupo.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 sm:gap-4 shrink-0">
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center gap-2 bg-[#0A0A0A] hover:bg-[#262626] text-[#FFFFFF] text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] px-6 py-4 transition-colors duration-150"
              >
                <span>Seguir a {INSTAGRAM_HANDLE}</span>
                <span
                  aria-hidden="true"
                  className="leading-none transition-transform duration-150 group-hover:translate-x-0.5"
                >
                  →
                </span>
              </a>

              <button
                type="button"
                onClick={() => onNavigateToForm('Puedo ir a los dos')}
                className="inline-flex items-center justify-center gap-2 border border-black/35 hover:border-[#0A0A0A] hover:bg-[#0A0A0A] text-[#0A0A0A] hover:text-[#FFFFFF] text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] px-6 py-4 transition-colors duration-150 cursor-pointer"
              >
                <span>Preinscripción directa</span>
                <span aria-hidden="true">↓</span>
              </button>
            </div>
          </div>
        </section>

        {/* 5. FAQ Completo */}
        <section
          id="faq"
          className="scroll-mt-16 border-t border-black/15 max-w-[1360px] mx-auto px-6 sm:px-8 py-10 sm:py-18"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-10 lg:gap-14">
            <div className="lg:col-span-4 min-w-0 space-y-3 sm:space-y-4">
              <p className="font-mono uppercase tracking-[0.15em] text-xs text-[#525252]">
                Preguntas frecuentes
              </p>
              <h2 className="kbana-type text-[#0A0A0A] text-[clamp(1.65rem,3.4vw,2.65rem)] leading-[1.08] [text-wrap:balance]">
                Antes de embarcar.
              </h2>
              <p className="text-sm sm:text-base text-[#525252] leading-relaxed">
                Resolvemos las dudas habituales sobre titulaciones, vuelos, equipo y cómo funcionan nuestras plazas en grupo.
              </p>
            </div>

            <div className="lg:col-span-8 min-w-0 divide-y divide-black/15 border-t border-b border-black/15">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={item.index}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="w-full py-4 sm:py-6 flex items-start justify-between gap-4 sm:gap-6 text-left cursor-pointer group focus-visible:outline-none"
                    >
                      <div className="flex items-baseline gap-3.5 sm:gap-6 min-w-0">
                        <span className="font-mono text-xs tracking-widest text-[#737373] tabular-nums shrink-0">
                          {item.index}
                        </span>
                        <span className="font-body text-base sm:text-xl font-semibold text-[#0A0A0A] group-hover:opacity-70 transition-opacity leading-snug">
                          {item.question}
                        </span>
                      </div>
                      <span className="w-8 h-8 border border-black/20 flex items-center justify-center text-[#0A0A0A] group-hover:bg-[#0A0A0A] group-hover:text-[#FFFFFF] transition-colors shrink-0 mt-0.5">
                        {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                          className="overflow-hidden"
                        >
                          <div className="pb-5 sm:pb-6 pl-7 sm:pl-11 pr-2 sm:pr-6 text-sm sm:text-base text-[#525252] leading-relaxed">
                            {item.answer}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 6. Formulario Real (#form) en Blanco */}
        <RegistrationSection
          selectedDestination={selectedDestination}
          focusTrigger={focusTrigger}
          theme="light"
        />
      </main>

      {/* Footer Negro de Alto Contraste */}
      <footer className="bg-[#000000] text-[#F4F4F0] px-6 py-10 sm:px-8 sm:py-16">
        <div className="max-w-[1360px] mx-auto">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 pb-10 border-b border-white/[0.12]">
            <div className="space-y-3">
              <KbanaLogo size="md" variant="outline-white" />
              <p className="text-sm text-[#A3A39E] max-w-md leading-relaxed">
                {BRAND_COPY.heroSubheadline}
              </p>
              <p className="kbana-script text-lg text-[#F4F4F0]/75">
                {BRAND_COPY.manifestoTagline}
              </p>
            </div>

            <div className="w-full md:w-auto flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 sm:gap-4">
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 border border-white/[0.25] hover:border-[#F4F4F0] hover:bg-[#F4F4F0] text-[#F4F4F0] hover:text-[#000000] font-mono uppercase tracking-[0.14em] text-xs px-5 py-3.5 transition-colors"
              >
                <span>{INSTAGRAM_HANDLE}</span>
                <span aria-hidden="true">↗</span>
              </a>

              <button
                type="button"
                onClick={() => onNavigateToForm('Puedo ir a los dos')}
                className="inline-flex items-center justify-center gap-2 bg-[#FFFFFF] hover:bg-[#F4F4F0] text-[#000000] text-xs font-semibold uppercase tracking-[0.14em] px-6 py-3.5 transition-colors cursor-pointer"
              >
                <span>Inscribirme ahora</span>
                <span aria-hidden="true">↑</span>
              </button>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 font-mono uppercase tracking-[0.14em] text-[11px] text-[#A3A39E]">
            <p>© {new Date().getFullYear()} KBANA Expeditions</p>
            <div className="flex flex-wrap items-center gap-5 sm:gap-6">
              <a href="#expediciones" className="hover:text-[#F4F4F0] transition-colors">
                Expediciones
              </a>
              <a href="#experiencia" className="hover:text-[#F4F4F0] transition-colors">
                La Experiencia
              </a>
              <a href="#comunidad" className="hover:text-[#F4F4F0] transition-colors">
                Comunidad
              </a>
              <a href="#faq" className="hover:text-[#F4F4F0] transition-colors">
                FAQ
              </a>
              <a href="#inscripcion" className="hover:text-[#F4F4F0] transition-colors">
                Inscripción
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
