import { ArrowUpRight, Maximize2, MessageCircle } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import type { DessertSeries } from '@/data/desserts';
import { BRAND, buildWhatsAppUrl } from '@/data/brand';
import { FssaiVegMark } from '@/components/FssaiVegMark/FssaiVegMark';
import { APPLE_CARD_SPRING } from './ExpandedCardModal';

interface DessertSeriesCardProps {
  series: DessertSeries;
  selectedVariantIndex: number;
  onSelectVariant: (nextIndex: number) => void;
  onExpand: () => void;
  isExpanded?: boolean;
  highlighted?: boolean;
}

export function DessertSeriesCard({
  series,
  selectedVariantIndex,
  onSelectVariant,
  onExpand,
  isExpanded = false,
  highlighted = false,
}: DessertSeriesCardProps) {
  const prefersReducedMotion = useReducedMotion();
  const layoutId = `dessert-series-${series.id}`;

  const activeVariant = series.variants[selectedVariantIndex] ?? series.variants[0];
  const whatsappUrl = buildWhatsAppUrl(
    `Hi ${BRAND.name}, I'd like to inquire about ordering ${series.name} (${activeVariant.name} · ${BRAND.currencySymbol}${series.priceInr}).`
  );

  return (
    <motion.article
      layoutId={prefersReducedMotion ? undefined : layoutId}
      transition={prefersReducedMotion ? { duration: 0.1 } : APPLE_CARD_SPRING}
      className={`group relative flex flex-col justify-between rounded-[1.75rem] border bg-[#F5F2E6] p-5 sm:p-6 transition-all duration-300 ${
        isExpanded
          ? 'opacity-0 pointer-events-none'
          : highlighted
            ? 'border-[#1866B7] shadow-[0_14px_34px_rgba(24,102,183,0.16)] hover:-translate-y-1'
            : 'border-[#351C14]/14 hover:-translate-y-1 hover:border-[#1866B7]/45 hover:shadow-[0_16px_36px_rgba(53,28,20,0.1)]'
      }`}
    >
      {/* Stretched accessible trigger so clicking card body/photo glides it cleanly to center */}
      <button
        type="button"
        onClick={onExpand}
        aria-label={`Expand ${series.name} dessert details`}
        className="absolute inset-0 z-0 rounded-[1.75rem] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#1866B7]"
      />

      <div>
        <motion.div
          layoutId={prefersReducedMotion ? undefined : `${layoutId}-media`}
          className="relative z-10 pointer-events-none aspect-[4/3] w-full overflow-hidden rounded-[1.25rem] bg-[#351C14]/8 border border-[#351C14]/10"
        >
          <AnimatePresence mode="wait">
            <motion.img
              key={activeVariant.id}
              src={activeVariant.image}
              alt={`${series.name} — ${activeVariant.name}`}
              loading="lazy"
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.22 }}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />
          </AnimatePresence>

          {activeVariant.badge ? (
            <span className="absolute top-3 left-3 rounded-full bg-[#351C14] px-3 py-1 text-xs font-bold tracking-[0.06em] uppercase text-[#F7F8E9]">
              {activeVariant.badge}
            </span>
          ) : null}

          <span
            aria-hidden="true"
            className="absolute top-3 right-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#F7F8E9]/92 text-[#351C14] shadow-[0_4px_12px_rgba(20,12,8,0.18)] transition-transform duration-200 group-hover:scale-110"
          >
            <Maximize2 className="h-3.5 w-3.5" />
          </span>
        </motion.div>

        <div className="relative z-10 pointer-events-none mt-5 flex items-start justify-between gap-4">
          <div>
            <h2 className="font-display-anton text-[2rem] sm:text-[2.35rem] leading-[0.9] text-[#351C14]">
              {series.name}
            </h2>
            <div className="mt-2 flex items-center gap-2">
              <FssaiVegMark size="sm" />
              <span className="text-xs font-bold tracking-[0.05em] uppercase text-[#5F4336]">
                {series.shortTag}
              </span>
            </div>
          </div>

          <span className="font-display-anton text-[2rem] sm:text-[2.25rem] leading-none text-[#0E4785] tabular-nums shrink-0">
            {BRAND.currencySymbol}
            {series.priceInr}
          </span>
        </div>

        <p className="relative z-10 pointer-events-none mt-3 text-[14px] sm:text-[15px] leading-relaxed text-[#5F4336]">
          {series.description}
        </p>

        {/* Interactive Flavor Variant switcher */}
        <div className="relative z-10 mt-5">
          <p className="pointer-events-none text-xs font-bold tracking-[0.06em] uppercase text-[#351C14]/75 mb-2.5">
            Select Flavor Variant ({series.variants.length})
          </p>
          <div
            className="flex flex-wrap gap-2"
            role="radiogroup"
            aria-label={`${series.name} flavor variants`}
          >
            {series.variants.map((variant, index) => {
              const isSelected = index === selectedVariantIndex;
              return (
                <button
                  key={variant.id}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  onClick={(event) => {
                    event.stopPropagation();
                    onSelectVariant(index);
                  }}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-bold cursor-pointer ${
                    isSelected
                      ? 'bg-[#1866B7] text-[#F7F8E9]'
                      : 'btn-liquid [--btn-liquid-bg:#1866B7] [--btn-liquid-ink:#F7F8E9] bg-[#F7F8E9] text-[#351C14] border border-[#351C14]/18 hover:border-[#1866B7]'
                  }`}
                >
                  {variant.name}
                </button>
              );
            })}
          </div>

          <p className="pointer-events-none mt-3 pt-3 border-t border-[#351C14]/12 text-xs sm:text-[13px] leading-relaxed text-[#351C14]">
            <strong className="font-bold">{activeVariant.name}:</strong> {activeVariant.toppingNotes}
          </p>
        </div>
      </div>

      <div className="relative z-10 mt-6 pt-4 border-t border-[#351C14]/12 flex items-center justify-between gap-3">
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(event) => event.stopPropagation()}
          className="btn-liquid [--btn-liquid-bg:#351C14] [--btn-liquid-ink:#F7F8E9] inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#1866B7] px-5 py-3 text-xs sm:text-sm font-bold tracking-[0.04em] uppercase text-[#F7F8E9]"
        >
          <MessageCircle className="h-4 w-4 shrink-0" />
          <span>Inquire / Order via WhatsApp</span>
          <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
        </a>
      </div>
    </motion.article>
  );
}
