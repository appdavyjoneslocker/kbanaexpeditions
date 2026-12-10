interface MinimalArrowProps {
  className?: string;
}

export function MinimalArrow({ className = '' }: MinimalArrowProps) {
  return (
    <svg
      viewBox="0 0 20 12"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.35}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={`w-[18px] h-[11px] shrink-0 transition-transform duration-200 ease-out group-hover:translate-x-1 ${className}`}
    >
      <path d="M1 6h17" />
      <path d="M13.5 1.5L18 6l-4.5 4.5" />
    </svg>
  );
}
