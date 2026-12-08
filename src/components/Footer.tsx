import { KbanaLogo } from './KbanaLogo';
import { INSTAGRAM_HANDLE, INSTAGRAM_URL } from '../config/media';

interface FooterProps {
  onNavigateToForm: () => void;
}

export function Footer({ onNavigateToForm }: FooterProps) {
  return (
    <footer className="bg-[#000000] border-t border-white/[0.12] px-6 py-16 sm:px-8 sm:py-20">
      <div className="max-w-[1360px] mx-auto">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 pb-12 border-b border-white/[0.12]">
          <div className="space-y-4">
            <KbanaLogo size="md" />
            <p className="text-sm text-[#A3A39E] max-w-md">
              No sabemos quedarnos quietos. Expediciones de buceo diseñadas para explorar los mejores fondos marinos en grupo.
            </p>
          </div>

          <div className="w-full md:w-auto flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 sm:gap-4">
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 border border-white/[0.25] hover:border-[#F4F4F0] hover:bg-[#F4F4F0] text-[#F4F4F0] hover:text-[#000000] font-mono uppercase tracking-widest text-xs px-5 py-3.5 transition-colors"
            >
              <span>{INSTAGRAM_HANDLE}</span>
              <span aria-hidden="true">↗</span>
            </a>

            <button
              type="button"
              onClick={onNavigateToForm}
              className="inline-flex items-center justify-center gap-2 bg-white hover:bg-[#F4F4F0] text-[#000000] font-mono uppercase tracking-widest text-xs font-medium px-6 py-3.5 transition-colors cursor-pointer"
            >
              <span>Inscribirme ahora</span>
              <span aria-hidden="true">↑</span>
            </button>
          </div>
        </div>

        <div className="pt-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 font-mono uppercase tracking-widest text-[11px] text-[#A3A39E]">
          <p>© {new Date().getFullYear()} KBANA EXPEDITIONS</p>
          <div className="flex flex-wrap items-center gap-5 sm:gap-6">
            <a href="#expediciones" className="hover:text-[#F4F4F0] transition-colors">
              EXPEDICIONES
            </a>
            <a href="#experiencia" className="hover:text-[#F4F4F0] transition-colors">
              LA EXPERIENCIA
            </a>
            <a href="#comunidad" className="hover:text-[#F4F4F0] transition-colors">
              COMUNIDAD
            </a>
            <a href="#faq" className="hover:text-[#F4F4F0] transition-colors">
              FAQ
            </a>
            <a href="#inscripcion" className="hover:text-[#F4F4F0] transition-colors">
              INSCRIPCIÓN
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
