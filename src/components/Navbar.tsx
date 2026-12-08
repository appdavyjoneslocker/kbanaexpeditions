import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { KbanaLogo } from './KbanaLogo';
import { INSTAGRAM_HANDLE, INSTAGRAM_URL } from '../config/media';

const NAV_LINKS = [
  { href: '#expediciones', id: 'expediciones', label: 'Expediciones' },
  { href: '#experiencia', id: 'experiencia', label: 'La Experiencia' },
  { href: '#comunidad', id: 'comunidad', label: 'Comunidad' },
  { href: '#faq', id: 'faq', label: 'FAQ' },
  { href: '#inscripcion', id: 'inscripcion', label: 'Inscripción' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState<string>('');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? Math.min(1, Math.max(0, y / docHeight)) : 0);

      // Scroll-spy active section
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

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-200 border-b ${
        scrolled
          ? 'bg-[#000000]/90 backdrop-blur-md border-white/[0.12]'
          : 'bg-[#000000]/45 backdrop-blur-sm border-white/[0.08]'
      }`}
    >
      <div className="max-w-[1360px] mx-auto px-6 sm:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-4 sm:gap-8">
        {/* Brand wordmark */}
        <a
          href="#hero"
          aria-label="KBANA Expeditions — Inicio"
          className="inline-flex items-center whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#F4F4F0]"
        >
          <KbanaLogo size="md" />
        </a>

        {/* Clean single-line editorial navigation links with active scroll-spy underline */}
        <nav
          aria-label="Navegación principal"
          className="hidden md:flex items-center gap-7 lg:gap-9 font-mono uppercase tracking-widest text-xs"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.href}
                href={link.href}
                aria-current={isActive ? 'location' : undefined}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 after:absolute after:left-0 after:bottom-0 after:h-[1px] after:bg-[#F4F4F0] after:transition-all after:duration-200 focus-visible:outline-none focus-visible:text-[#F4F4F0] ${
                  isActive
                    ? 'text-[#F4F4F0] after:w-full'
                    : 'text-[#A3A39E] hover:text-[#F4F4F0] after:w-0 hover:after:w-full'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Clean borderless mobile menu icon */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
          className="md:hidden inline-flex items-center justify-center w-11 h-11 -mr-2 text-[#F4F4F0] hover:opacity-75 transition-opacity cursor-pointer shrink-0"
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Subtle 1px scroll progress bar */}
      <div
        aria-hidden="true"
        className="h-[1px] bg-[#F4F4F0]/70 origin-left transition-transform duration-75"
        style={{ transform: `scaleX(${scrollProgress})` }}
      />

      {/* Mobile navigation drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="md:hidden bg-[#000000]/98 backdrop-blur-xl border-t border-white/[0.12] px-6 py-4"
          >
            <nav
              aria-label="Navegación móvil"
              className="flex flex-col divide-y divide-white/[0.12]"
            >
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className={`py-4 font-mono uppercase tracking-widest text-xs transition-opacity flex items-center justify-between ${
                      isActive ? 'text-[#F4F4F0] font-medium' : 'text-[#A3A39E]'
                    }`}
                  >
                    <span>{link.label}</span>
                    {isActive && <span aria-hidden="true">●</span>}
                  </a>
                );
              })}
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="py-4 font-mono uppercase tracking-widest text-xs text-[#A3A39E] hover:text-[#F4F4F0] transition-colors flex items-center justify-between"
              >
                <span>{INSTAGRAM_HANDLE}</span>
                <span aria-hidden="true">↗</span>
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
