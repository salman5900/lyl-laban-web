import { useState } from 'react';
import { ArrowUpRight, MessageCircle } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import type { DessertSeries } from '@/data/desserts';
import { BRAND, buildWhatsAppUrl } from '@/data/brand';
import { FssaiVegMark } from '@/components/FssaiVegMark/FssaiVegMark';

interface DessertSeriesCardProps {
  series: DessertSeries;
  highlighted?: boolean;
}

export function DessertSeriesCard({ series, highlighted = false }: DessertSeriesCardProps) {
  const [selectedVariantIndex, setSelectedVariantIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  const activeVariant = series.variants[selectedVariantIndex] ?? series.variants[0];
  const whatsappUrl = buildWhatsAppUrl(
    `Hi ${BRAND.name}, I'd like to inquire about ordering ${series.name} (${activeVariant.name} · ${BRAND.currencySymbol}${series.priceInr}).`
  );

  return (
    <article
      className={`flex flex-col justify-between rounded-[1.75rem] border bg-[#F5F2E6] p-5 sm:p-6 transition-shadow duration-200 ${
        highlighted
          ? 'border-[#1866B7] shadow-[0_14px_34px_rgba(24,102,183,0.16)]'
          : 'border-[#351C14]/14 hover:shadow-[0_12px_28px_rgba(53,28,20,0.08)]'
      }`}
    >
      <div>
        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[1.25rem] bg-[#351C14]/8 border border-[#351C14]/10">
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
              className="h-full w-full object-cover"
            />
          </AnimatePresence>

          {activeVariant.badge ? (
            <span className="absolute top-3 left-3 rounded-full bg-[#351C14] px-3 py-1 text-[11px] font-bold tracking-[0.06em] uppercase text-[#F7F8E9]">
              {activeVariant.badge}
            </span>
          ) : null}
        </div>

        <div className="mt-5 flex items-start justify-between gap-4">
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

        <p className="mt-3 text-[14px] sm:text-[15px] leading-relaxed text-[#5F4336]">
          {series.description}
        </p>

        {/* Interactive Flavor Variant switcher */}
        <div className="mt-5">
          <p className="text-xs font-bold tracking-[0.06em] uppercase text-[#351C14]/75 mb-2.5">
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
                  onClick={() => setSelectedVariantIndex(index)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors duration-150 cursor-pointer ${
                    isSelected
                      ? 'bg-[#1866B7] text-[#F7F8E9]'
                      : 'bg-[#F7F8E9] text-[#351C14] border border-[#351C14]/18 hover:border-[#1866B7]'
                  }`}
                >
                  {variant.name}
                </button>
              );
            })}
          </div>

          <p className="mt-3 pt-3 border-t border-[#351C14]/12 text-xs sm:text-[13px] leading-relaxed text-[#351C14]">
            <strong className="font-bold">{activeVariant.name}:</strong> {activeVariant.toppingNotes}
          </p>
        </div>
      </div>

      <div className="mt-6 pt-4 border-t border-[#351C14]/12 flex items-center justify-between gap-3">
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#1866B7] px-5 py-3 text-xs sm:text-sm font-bold tracking-[0.04em] uppercase text-[#F7F8E9] transition-colors duration-200 hover:bg-[#351C14]"
        >
          <MessageCircle className="h-4 w-4 shrink-0" />
          <span>Inquire / Order via WhatsApp</span>
          <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
        </a>
      </div>
    </article>
  );
}
