import { Component, type ErrorInfo, type ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('UI ErrorBoundary caught error:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#000000] text-[#F4F4F0] flex items-center justify-center px-6">
          <div className="max-w-md w-full border border-white/15 bg-[#0E0E0D] p-8 space-y-4">
            <p className="font-mono uppercase tracking-[0.16em] text-xs text-[#A3A39E]">
              KBANA Expeditions
            </p>
            <h1 className="kbana-type text-xl leading-tight text-[#FFFFFF]">
              Algo salió mal
            </h1>
            <p className="text-sm text-[#A3A39E] leading-relaxed">
              Ocurrió un error inesperado al cargar esta vista. Recargá la página para intentar nuevamente.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="w-full min-h-[48px] bg-[#FFFFFF] text-[#000000] text-xs font-semibold uppercase tracking-[0.14em] px-6 py-3 cursor-pointer"
            >
              Recargar
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
