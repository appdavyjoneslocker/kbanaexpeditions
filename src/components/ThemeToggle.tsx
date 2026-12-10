import { Moon, Sun } from 'lucide-react';

export type ThemeMode = 'dark' | 'light';

interface ThemeToggleProps {
  theme: ThemeMode;
  onToggle: () => void;
  variant?: 'menu-row' | 'icon';
}

/**
 * Minimalist, low-emphasis theme switch.
 * - `menu-row`: tucked quietly at the bottom of the mobile dropdown menu.
 * - `icon`: understated desktop header icon toggle.
 */
export function ThemeToggle({
  theme,
  onToggle,
  variant = 'menu-row',
}: ThemeToggleProps) {
  const isLight = theme === 'light';

  if (variant === 'icon') {
    return (
      <button
        type="button"
        onClick={onToggle}
        aria-label={isLight ? 'Cambiar a tema oscuro' : 'Cambiar a tema claro'}
        title={isLight ? 'Tema oscuro' : 'Tema claro'}
        className={`inline-flex items-center justify-center w-8 h-8 rounded-full transition-opacity cursor-pointer opacity-55 hover:opacity-100 focus-visible:outline-none focus-visible:opacity-100 ${
          isLight
            ? 'text-[#0A0A0A] hover:bg-black/[0.06] focus-visible:ring-1 focus-visible:ring-[#0A0A0A]'
            : 'text-[#F4F4F0] hover:bg-white/[0.08] focus-visible:ring-1 focus-visible:ring-[#F4F4F0]'
        }`}
      >
        {isLight ? (
          <Moon className="w-3.5 h-3.5" strokeWidth={1.75} />
        ) : (
          <Sun className="w-3.5 h-3.5" strokeWidth={1.75} />
        )}
      </button>
    );
  }

  return (
    <div className="pt-3.5 pb-1 flex items-center justify-between gap-4">
      <div className="flex items-center gap-2">
        <span
          className={`text-[11px] uppercase tracking-[0.14em] ${
            isLight ? 'text-[#636360]' : 'text-[#8E8E89]'
          }`}
        >
          Tema
        </span>
        <span
          className={`text-[11px] ${
            isLight ? 'text-[#8E8E89]' : 'text-[#6E6E6A]'
          }`}
        >
          · {isLight ? 'Clarito' : 'Oscurito'}
        </span>
      </div>

      <button
        type="button"
        role="switch"
        aria-checked={isLight}
        aria-label={isLight ? 'Cambiar a tema oscurito' : 'Cambiar a tema clarito'}
        onClick={onToggle}
        className={`relative inline-flex items-center w-11 h-6 rounded-full p-0.5 transition-colors duration-200 cursor-pointer border focus-visible:outline-none ${
          isLight
            ? 'bg-black/[0.07] border-black/15 focus-visible:ring-1 focus-visible:ring-[#0A0A0A]'
            : 'bg-white/[0.08] border-white/15 focus-visible:ring-1 focus-visible:ring-[#F4F4F0]'
        }`}
      >
        <span
          className={`inline-flex items-center justify-center w-[18px] h-[18px] rounded-full transition-transform duration-200 shadow-sm ${
            isLight
              ? 'translate-x-5 bg-[#0A0A0A] text-[#FFFFFF]'
              : 'translate-x-0 bg-[#F4F4F0] text-[#0A0A0A]'
          }`}
        >
          {isLight ? (
            <Sun className="w-2.5 h-2.5" strokeWidth={2.2} />
          ) : (
            <Moon className="w-2.5 h-2.5" strokeWidth={2.2} />
          )}
        </span>
      </button>
    </div>
  );
}
