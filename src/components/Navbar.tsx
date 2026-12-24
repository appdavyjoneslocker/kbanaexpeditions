import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { INSTAGRAM_URL } from '../config/media';
import { KbanaLogo } from './KbanaLogo';
import { InstagramIcon } from './InstagramIcon';
import { ThemeToggle, type ThemeMode } from './ThemeToggle';

interface NavbarProps {
  onNavigate?: (id: string) => void;
  theme?: ThemeMode;
  onToggleTheme?: () => void;
}

const NAV_LINKS = [
  { label: 'Expediciones', href: '#expediciones' },
  { label: 'Comunidad', href: '#comunidad' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Inscripción', href: '#inscripcion' },
];

export function Navbar({
  onNavigate,
  theme = 'dark',
  onToggleTheme,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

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

  const handleLinkClick = (href: string) => {
    setMobileMenuOpen(false);
    const id = href.replace('#', '');
    if (onNavigate) {
      onNavigate(id);
    } else {
      const target = document.getElementById(id);
      target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled || mobileMenuOpen
          ? 'bg-[#000000]/92 backdrop-blur-md border-b border-white/[0.12]'
          : 'bg-gradient-to-b from-[#000000]/75 via-[#000000]/25 to-transparent'
      }`}
    >
      <div className="max-w-[1360px] mx-auto px-6 sm:px-8 h-[68px] sm:h-[72px] flex items-center justify-between lg:grid lg:grid-cols-[1fr_auto_1fr] gap-4">
        <a
          href="#inicio"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
            setMobileMenuOpen(false);
          }}
          aria-label="KBANA Expeditions — Inicio"
          className="inline-flex items-center shrink-0 min-h-[44px] py-2 -ml-2 px-2 lg:justify-self-start focus-visible:outline-none"
        >
          <KbanaLogo size="sm" variant="outline-white" />
        </a>

        <nav
          aria-label="Navegación principal"
          className="hidden lg:flex items-center justify-center gap-7 lg:justify-self-center"
        >
          {NAV_LINKS.map((link) => (
            <button
              key={link.href}
              type="button"
              onClick={() => handleLinkClick(link.href)}
              className="text-xs font-medium uppercase tracking-[0.14em] text-[#F4F4F0]/80 hover:text-[#FFFFFF] transition-colors cursor-pointer whitespace-nowrap"
            >
              {link.label}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0 lg:justify-self-end">
          {onToggleTheme && (
            <div className="hidden lg:flex items-center">
              <ThemeToggle
                theme={theme}
                onToggle={onToggleTheme}
                variant="icon"
              />
            </div>
          )}

          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-2 border border-white/25 hover:border-white hover:bg-white hover:text-[#000000] text-[#F4F4F0] text-xs font-medium uppercase tracking-[0.12em] px-4 py-2 transition-colors whitespace-nowrap"
          >
            <span>Instagram</span>
            <InstagramIcon className="w-3.5 h-3.5" />
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={mobileMenuOpen}
            className="lg:hidden inline-flex items-center justify-center min-w-[44px] min-h-[44px] border border-white/25 text-[#F4F4F0] hover:bg-white hover:text-[#000000] transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      <div
        data-open={mobileMenuOpen}
        aria-hidden={!mobileMenuOpen}
        className="lg:hidden collapse-panel bg-[#000000] border-b border-white/[0.12]"
      >
        <div className="collapse-inner">
          <nav
            aria-label="Navegación móvil"
            className="px-6 py-4 flex flex-col divide-y divide-white/[0.08]"
          >
            {NAV_LINKS.map((link) => (
              <button
                key={link.href}
                type="button"
                tabIndex={mobileMenuOpen ? 0 : -1}
                onClick={() => handleLinkClick(link.href)}
                className="py-3.5 text-left text-xs font-medium uppercase tracking-[0.16em] text-[#F4F4F0] hover:opacity-70 transition-opacity cursor-pointer"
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
              className="py-3.5 inline-flex items-center justify-between text-xs font-medium uppercase tracking-[0.16em] text-[#F4F4F0] hover:opacity-70 transition-opacity"
            >
              <span>Instagram</span>
              <InstagramIcon className="w-4 h-4" />
            </a>

            {onToggleTheme && (
              <ThemeToggle
                theme={theme}
                onToggle={() => {
                  onToggleTheme();
                  setMobileMenuOpen(false);
                }}
                variant="menu-row"
              />
            )}
          </nav>
        </div>
      </div>
    </header>
  );
}
