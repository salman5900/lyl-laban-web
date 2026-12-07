interface FssaiVegMarkProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

/**
 * Authentic Indian FSSAI green vegetarian symbol (square frame with centered circle).
 */
export function FssaiVegMark({ className = '', size = 'md' }: FssaiVegMarkProps) {
  const dim = size === 'sm' ? 'w-4 h-4' : size === 'lg' ? 'w-7 h-7' : 'w-6 h-6';
  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center bg-[#FAF7F0] p-[2px] rounded-[2px] ${dim} ${className}`}
      aria-hidden="true"
    >
      <svg viewBox="0 0 24 24" className="w-full h-full" fill="none">
        <rect
          x="1.5"
          y="1.5"
          width="21"
          height="21"
          rx="1.5"
          stroke="#15803D"
          strokeWidth="2.2"
          fill="#FAF7F0"
        />
        <circle cx="12" cy="12" r="5.5" fill="#15803D" />
      </svg>
    </span>
  );
}
