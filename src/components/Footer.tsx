import { INSTAGRAM_HANDLE, INSTAGRAM_URL } from '../config/media';
import { KbanaLogo } from './KbanaLogo';
import { InstagramIcon } from './InstagramIcon';

interface FooterProps {
  onNavigate?: (id: string) => void;
}

const FOOTER_LINKS = [
  { label: 'Expediciones', href: '#expediciones' },
  { label: 'La Experiencia', href: '#experiencia' },
  { label: 'Comunidad', href: '#comunidad' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Inscripción', href: '#inscripcion' },
];

export function Footer({ onNavigate }: FooterProps) {
  const handleLinkClick = (href: string) => {
    const id = href.replace('#', '');
    if (onNavigate) {
      onNavigate(id);
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <footer className="bg-[#000000] border-t border-white/[0.12] text-[#F4F4F0]">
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
            {FOOTER_LINKS.map((link) => (
              <button
                key={link.href}
                type="button"
                onClick={() => handleLinkClick(link.href)}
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
  );
}
