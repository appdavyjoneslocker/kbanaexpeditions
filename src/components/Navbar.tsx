import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { KbanaLogo } from './KbanaLogo';
import { InstagramIcon } from './InstagramIcon';
import { ThemeToggle } from './ThemeToggle';
import { INSTAGRAM_HANDLE, INSTAGRAM_URL } from '../config/media';

const NAV_LINKS = [
  { href: '#expediciones', id: 'expediciones', label: 'Expediciones' },
  { href: '#experiencia', id: 'experiencia', label: 'La Experiencia' },
  { href: '#comunidad', id: 'comunidad', label: 'Comunidad' },
  { href: '#faq', id: 'faq', label: 'FAQ' },
];

interface NavbarProps {
  onToggleTheme: () => void;
}

export function Navbar({ onToggleTheme }: NavbarProps) {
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
          ? 'bg-[#000000]/92 backdrop-blur-md border-white/[0.12]'
          : 'bg-[#000000]/45 backdrop-blur-sm border-white/[0.08]'
      }`}
    >
      <div className="max-w-[1360px] mx-auto px-6 sm:px-8 h-[68px] sm:h-[72px] flex items-center justify-between gap-6 sm:gap-8">
        {/* Zone 1: Brand wordmark (10° manual logo) */}
        <a
          href="#hero"
          aria-label="KBANA Expeditions — Inicio"
          className="inline-flex items-center pl-[3px] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#F4F4F0]"
        >
          <KbanaLogo size="md" variant="outline-white" />
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="Navegación principal"
          className="hidden md:flex items-center gap-7 lg:gap-9 text-xs font-medium tracking-[0.14em] uppercase"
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

        {/* Zone 3: Minimalist theme toggle + primary action (desktop) + mobile menu toggle */}
        <div className="flex items-center gap-2.5 shrink-0">
          <div className="hidden md:inline-flex">
            <ThemeToggle theme="dark" onToggle={onToggleTheme} variant="icon" />
          </div>

          <a
            href="#inscripcion"
            className="hidden md:inline-flex items-center justify-center bg-[#FFFFFF] hover:bg-[#F4F4F0] text-[#000000] text-xs font-semibold uppercase tracking-[0.14em] px-4 py-2 transition-colors whitespace-nowrap shrink-0"
          >
            Inscripción
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 -mr-2 text-[#F4F4F0] hover:opacity-75 transition-opacity cursor-pointer shrink-0"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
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
              {[...NAV_LINKS, { href: '#inscripcion', id: 'inscripcion', label: 'Inscripción' }].map(
                (link) => {
                  const isActive = activeSection === link.id;
                  return (
                    <a
                      key={link.href}
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className={`py-4 text-xs uppercase tracking-[0.16em] transition-opacity flex items-center justify-between ${
                        isActive ? 'text-[#F4F4F0] font-semibold' : 'text-[#A3A39E]'
                      }`}
                    >
                      <span>{link.label}</span>
                      {isActive && <span aria-hidden="true">→</span>}
                    </a>
                  );
                }
              )}
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="py-4 text-xs uppercase tracking-[0.16em] text-[#A3A39E] hover:text-[#F4F4F0] transition-colors flex items-center"
              >
                <span className="inline-flex items-center gap-2">
                  <span>{INSTAGRAM_HANDLE}</span>
                  <InstagramIcon className="w-3.5 h-3.5 shrink-0" />
                </span>
              </a>
              <ThemeToggle
                theme="dark"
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
  );
}
