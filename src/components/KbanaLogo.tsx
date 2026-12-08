interface KbanaLogoProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export function KbanaLogo({ size = 'md', className = '' }: KbanaLogoProps) {
  const sizeClasses = {
    sm: 'px-2.5 py-0.5 text-sm tracking-[0.06em]',
    md: 'px-3 py-1 text-base tracking-[0.07em]',
    lg: 'px-4 py-1.5 text-xl tracking-[0.08em]',
  }[size];

  return (
    <span
      className={`inline-flex items-center justify-center border border-[#F4F4F0] text-[#F4F4F0] kbana-type leading-none select-none whitespace-nowrap shrink-0 -skew-x-6 ${sizeClasses} ${className}`}
    >
      <span className="skew-x-6 inline-block">KBANA</span>
    </span>
  );
}
