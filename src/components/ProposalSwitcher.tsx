import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

export type ProposalId = 'monolito' | 'editorial-bn';

interface ProposalSwitcherProps {
  activeProposal: ProposalId;
  onSelectProposal: (id: ProposalId) => void;
}

const PROPOSALS: Array<{ id: ProposalId; code: string; label: string }> = [
  { id: 'monolito', code: '01', label: 'Tema Oscurito' },
  { id: 'editorial-bn', code: '02', label: 'Tema Clarito' },
];

export function ProposalSwitcher({
  activeProposal,
  onSelectProposal,
}: ProposalSwitcherProps) {
  const [minimized, setMinimized] = useState(false);

  if (minimized) {
    return (
      <div className="fixed bottom-4 right-4 z-[60]">
        <button
          type="button"
          onClick={() => setMinimized(false)}
          className="inline-flex items-center gap-2 bg-[#0A0A0A]/95 text-[#FFFFFF] border border-white/25 px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.14em] shadow-lg cursor-pointer hover:bg-[#171717] transition-colors"
        >
          <span>Temas</span>
          <ChevronUp className="w-3.5 h-3.5" />
        </button>
      </div>
    );
  }

  return (
    <aside
      aria-label="Selector de propuestas de diseño"
      className="fixed bottom-3 left-1/2 -translate-x-1/2 z-[60] max-w-[calc(100vw-1.5rem)]"
    >
      <div className="flex items-center gap-1 sm:gap-1.5 bg-[#0A0A0A]/95 backdrop-blur-md border border-white/25 p-1 shadow-2xl">
        {PROPOSALS.map((item) => {
          const isActive = activeProposal === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectProposal(item.id)}
              aria-pressed={isActive}
              className={`px-3 sm:px-4 py-2 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.1em] transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                isActive
                  ? 'bg-[#FFFFFF] text-[#000000] font-semibold'
                  : 'text-[#A3A39E] hover:text-[#FFFFFF]'
              }`}
            >
              <span className="tabular-nums mr-1.5">{item.code}</span>
              <span>{item.label}</span>
            </button>
          );
        })}

        <button
          type="button"
          onClick={() => setMinimized(true)}
          aria-label="Minimizar barra de propuestas"
          title="Minimizar"
          className="p-2 text-[#A3A39E] hover:text-[#FFFFFF] transition-colors cursor-pointer shrink-0"
        >
          <ChevronDown className="w-3.5 h-3.5" />
        </button>
      </div>
    </aside>
  );
}
