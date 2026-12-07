import { ArrowUpRight, Maximize2, MessageCircle } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import type { SignatureTreat } from '@/data/desserts';
import { BRAND, buildWhatsAppUrl } from '@/data/brand';
import { FssaiVegMark } from '@/components/FssaiVegMark/FssaiVegMark';
import { APPLE_CARD_SPRING } from './ExpandedCardModal';

interface SignatureTreatCardProps {
  treat: SignatureTreat;
  onExpand: () => void;
  isExpanded?: boolean;
}

export function SignatureTreatCard({
  treat,
  onExpand,
  isExpanded = false,
}: SignatureTreatCardProps) {
  const prefersReducedMotion = useReducedMotion();
  const layoutId = `signature-treat-${treat.id}`;

  const whatsappUrl = buildWhatsAppUrl(
    `Hi ${BRAND.name}, I'd like to inquire about ordering Signature Treat: ${treat.name} (${BRAND.currencySymbol}${treat.priceInr}).`
  );

  return (
    <motion.article
      layoutId={prefersReducedMotion ? undefined : layoutId}
      transition={prefersReducedMotion ? { duration: 0.1 } : APPLE_CARD_SPRING}
      className={`group relative flex flex-col justify-between rounded-[1.5rem] border border-[#351C14]/14 bg-[#F7F8E9] p-5 transition-all duration-300 ${
        isExpanded
          ? 'opacity-0 pointer-events-none'
          : 'hover:-translate-y-1 hover:border-[#1866B7]/45 hover:shadow-[0_14px_32px_rgba(53,28,20,0.1)]'
      }`}
    >
      <button
        type="button"
        onClick={onExpand}
        aria-label={`Expand ${treat.name} details`}
        className="absolute inset-0 z-0 rounded-[1.5rem] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#1866B7]"
      />

      <div>
        <motion.div
          layoutId={prefersReducedMotion ? undefined : `${layoutId}-media`}
          className="relative z-10 pointer-events-none aspect-[4/3] w-full overflow-hidden rounded-[1.1rem] bg-[#351C14]/8 border border-[#351C14]/10"
        >
          <img
            src={treat.image}
            alt={treat.name}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
          <span
            aria-hidden="true"
            className="absolute top-2.5 right-2.5 inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#F7F8E9]/92 text-[#351C14] shadow-[0_4px_12px_rgba(20,12,8,0.18)] transition-transform duration-200 group-hover:scale-110"
          >
            <Maximize2 className="h-3.5 w-3.5" />
          </span>
        </motion.div>

        <div className="relative z-10 pointer-events-none mt-4 flex items-start justify-between gap-3">
          <div>
            <h3 className="font-display-anton text-[1.85rem] leading-[0.9] text-[#351C14]">
              {treat.name}
            </h3>
            <div className="mt-1.5 flex items-center gap-2">
              <FssaiVegMark size="sm" />
              <span className="text-xs font-bold tracking-[0.05em] uppercase text-[#5F4336]">
                Signature Treat
              </span>
            </div>
          </div>
          <span className="font-display-anton text-[1.85rem] leading-none text-[#0E4785] tabular-nums shrink-0">
            {BRAND.currencySymbol}
            {treat.priceInr}
          </span>
        </div>

        <p className="relative z-10 pointer-events-none mt-2.5 text-sm leading-relaxed text-[#5F4336]">
          {treat.description}
        </p>
        <p className="relative z-10 pointer-events-none mt-2 text-xs font-semibold text-[#351C14]/80">
          {treat.tastingNotes}
        </p>
      </div>

      <div className="relative z-10 mt-5 pt-4 border-t border-[#351C14]/10">
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(event) => event.stopPropagation()}
          className="btn-liquid [--btn-liquid-bg:#351C14] [--btn-liquid-ink:#F7F8E9] inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#351C14]/24 bg-[#F5F2E6] px-4 py-2.5 text-xs font-bold tracking-[0.04em] uppercase text-[#351C14]"
        >
          <MessageCircle className="h-3.5 w-3.5" />
          <span>Inquire via WhatsApp</span>
          <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
      </div>
    </motion.article>
  );
}
