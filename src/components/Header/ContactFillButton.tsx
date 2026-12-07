import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';

interface ContactFillButtonProps {
  to?: string;
  label?: string;
  onClick?: () => void;
  className?: string;
  compact?: boolean;
}

/**
 * Royal Splash Blue outlined pill CTA featuring a bottom-up liquid fill hover
 * inverting text to Milk Cream, plus tactile Deep Cocoa spring compression on press.
 */
export function ContactFillButton({
  to = '/contact',
  label = 'CONTACT',
  onClick,
  className = '',
  compact = false,
}: ContactFillButtonProps) {
  const prefersReducedMotion = useReducedMotion();
  const [hovered, setHovered] = useState(false);
  const [pressed, setPressed] = useState(false);

  return (
    <motion.div
      className={`inline-flex ${className}`}
      whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
      transition={{ type: 'spring', stiffness: 520, damping: 28 }}
    >
      <Link
        to={to}
        onClick={onClick}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => {
          setHovered(false);
          setPressed(false);
        }}
        onPointerDown={() => setPressed(true)}
        onPointerUp={() => setPressed(false)}
        onFocus={() => setHovered(true)}
        onBlur={() => setHovered(false)}
        className={`relative inline-flex items-center justify-center overflow-hidden rounded-full border-[2.5px] font-bold uppercase transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#0E4785] ${
          compact
            ? 'px-6 py-2 text-[14px] tracking-[0.05em]'
            : 'w-full h-full px-5 sm:px-7 text-[17px] md:text-[23px] tracking-[0.02em]'
        } ${
          pressed
            ? 'border-[#351C14] bg-[#351C14] text-[#F7F8E9]'
            : hovered
              ? 'border-[#1866B7] text-[#F7F8E9]'
              : 'border-[#0E4785] text-[#0E4785] bg-transparent'
        }`}
      >
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 origin-bottom transition-transform duration-300 ease-out ${
            pressed ? 'bg-[#351C14]' : 'bg-[#1866B7]'
          } ${hovered || pressed ? 'scale-y-100' : 'scale-y-0'}`}
        />
        <span className="relative z-10 whitespace-nowrap leading-none">{label}</span>
      </Link>
    </motion.div>
  );
}
