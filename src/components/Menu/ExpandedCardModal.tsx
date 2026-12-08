import { useEffect, type MouseEvent } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, MessageCircle, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import type { DessertSeries, SignatureTreat } from '@/data/desserts';
import type { Juice } from '@/data/juices';
import { BRAND, buildWhatsAppUrl } from '@/data/brand';
import { FssaiVegMark } from '@/components/FssaiVegMark/FssaiVegMark';

export interface OriginRect {
  left: number;
  top: number;
  width: number;
  height: number;
}

export function rectFromEvent(event: MouseEvent<HTMLElement>): OriginRect {
  const rect = event.currentTarget.getBoundingClientRect();
  return {
    left: rect.left,
    top: rect.top,
    width: rect.width,
    height: rect.height,
  };
}

export type ExpandedMenuItem =
  | {
      kind: 'series';
      originRect?: OriginRect;
      series: DessertSeries;
      variantIndex: number;
      showRouteCta?: boolean;
    }
  | {
      kind: 'treat';
      originRect?: OriginRect;
      treat: SignatureTreat;
    }
  | {
      kind: 'juice';
      originRect?: OriginRect;
      juice: Juice;
      showRouteCta?: boolean;
    };

interface ExpandedCardModalProps {
  item: ExpandedMenuItem | null;
  onClose: () => void;
  onSelectSeriesVariant?: (seriesId: DessertSeries['id'], nextIndex: number) => void;
}

const MODAL_EASE = [0.16, 1, 0.3, 1] as const;

/**
 * Apple Today-style centered showcase modal: glides smoothly from the clicked card's
 * screen position into center using GPU-only uniform scale + translate + opacity (zero stretch, wobble, or blur lag).
 */
export function ExpandedCardModal({
  item,
  onClose,
  onSelectSeriesVariant,
}: ExpandedCardModalProps) {
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!item) return;
    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [item, onClose]);

  const originOffset = (() => {
    if (prefersReducedMotion || typeof window === 'undefined' || !item?.originRect) {
      return { x: 0, y: prefersReducedMotion ? 0 : 18 };
    }
    const { left, top, width, height } = item.originRect;
    const maxShiftX = window.innerWidth * 0.28;
    const maxShiftY = window.innerHeight * 0.28;
    const rawX = left + width / 2 - window.innerWidth / 2;
    const rawY = top + height / 2 - window.innerHeight / 2;
    return {
      x: Math.max(-maxShiftX, Math.min(maxShiftX, rawX * 0.65)),
      y: Math.max(-maxShiftY, Math.min(maxShiftY, rawY * 0.65)),
    };
  })();

  const modalTransition = prefersReducedMotion
    ? { duration: 0.14 }
    : { duration: 0.34, ease: MODAL_EASE };

  return (
    <AnimatePresence>
      {item ? (
        <div
          key="expanded-card-overlay"
          className="fixed inset-0 z-[120] flex items-center justify-center p-4 sm:p-6 md:p-10"
        >
          {/* Scrim backdrop (lightweight opacity fade only — avoids GPU backdrop-blur stutter) */}
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0.12 : 0.24, ease: [0.22, 1, 0.36, 1] }}
            onClick={onClose}
            className="fixed inset-0 bg-[#1B0E09]/62"
          />

          {/* Centered showcase card emerging smoothly from clicked origin */}
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={
              item.kind === 'series'
                ? item.series.name
                : item.kind === 'treat'
                  ? item.treat.name
                  : item.juice.name
            }
            initial={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, x: originOffset.x, y: originOffset.y, scale: 0.78 }
            }
            animate={{ opacity: 1, x: 0, y: 0, scale: 1 }}
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, x: originOffset.x * 0.85, y: originOffset.y * 0.85, scale: 0.82 }
            }
            transition={modalTransition}
            onClick={(event) => event.stopPropagation()}
            style={{ willChange: 'transform, opacity' }}
            className="no-scrollbar relative z-10 w-full max-w-[920px] max-h-[88svh] overflow-y-auto rounded-[2rem] border border-[#351C14]/15 bg-[#F7F8E9] text-[#351C14] shadow-[0_32px_90px_rgba(14,20,38,0.38)]"
          >
            <div className="sticky md:absolute top-4 right-4 z-30 flex justify-end px-4 pt-4 md:p-0 pointer-events-none">
              <button
                type="button"
                onClick={onClose}
                aria-label="Close item details"
                className="btn-liquid [--btn-liquid-bg:#1866B7] [--btn-liquid-ink:#F7F8E9] pointer-events-auto inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#351C14] text-[#F7F8E9] shadow-[0_6px_16px_rgba(20,12,8,0.28)] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {item.kind === 'series' ? (
              <SeriesExpandedBody
                item={item}
                onSelectVariant={onSelectSeriesVariant}
                prefersReducedMotion={Boolean(prefersReducedMotion)}
              />
            ) : item.kind === 'treat' ? (
              <TreatExpandedBody
                item={item}
                prefersReducedMotion={Boolean(prefersReducedMotion)}
              />
            ) : (
              <JuiceExpandedBody
                item={item}
                prefersReducedMotion={Boolean(prefersReducedMotion)}
              />
            )}
          </motion.div>
        </div>
      ) : null}
    </AnimatePresence>
  );
}

function SeriesExpandedBody({
  item,
  onSelectVariant,
  prefersReducedMotion,
}: {
  item: Extract<ExpandedMenuItem, { kind: 'series' }>;
  onSelectVariant?: (seriesId: DessertSeries['id'], nextIndex: number) => void;
  prefersReducedMotion: boolean;
}) {
  const { series, variantIndex, showRouteCta } = item;
  const activeVariant = series.variants[variantIndex] ?? series.variants[0];
  const whatsappUrl = buildWhatsAppUrl(
    `Hi ${BRAND.name}, I'd like to inquire about ordering ${series.name} (${activeVariant.name} · ${BRAND.currencySymbol}${series.priceInr}).`
  );

  return (
    <div className="grid grid-cols-1 md:grid-cols-12 items-stretch -mt-14 md:mt-0">
      <div
        className="md:col-span-6 relative aspect-[16/10] md:aspect-auto md:min-h-[430px] w-full overflow-hidden bg-[#351C14]/8"
      >
        <AnimatePresence mode="wait">
          <motion.img
            key={activeVariant.id}
            src={activeVariant.image}
            alt={`${series.name} — ${activeVariant.name}`}
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.24 }}
            className="h-full w-full object-cover"
          />
        </AnimatePresence>
        {activeVariant.badge ? (
          <span className="absolute top-4 left-4 rounded-full bg-[#351C14] px-3.5 py-1.5 text-xs font-bold tracking-[0.06em] uppercase text-[#F7F8E9]">
            {activeVariant.badge}
          </span>
        ) : null}
      </div>

      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.28, delay: 0.08 }}
        className="md:col-span-6 p-6 sm:p-8 md:pr-14 flex flex-col justify-between gap-5"
      >
        <div className="space-y-4">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h2 className="font-display-anton text-[2.4rem] sm:text-[3.1rem] leading-[0.88] text-[#351C14]">
                {series.name}
              </h2>
              <div className="mt-2 flex items-center gap-2.5">
                <FssaiVegMark size="sm" />
                <span className="text-xs font-bold tracking-[0.06em] uppercase text-[#5F4336]">
                  {series.shortTag} · {BRAND.fssaiPromise}
                </span>
              </div>
            </div>
            <span className="font-display-anton text-[2.4rem] sm:text-[2.85rem] leading-none text-[#0E4785] tabular-nums">
              {BRAND.currencySymbol}
              {series.priceInr}
            </span>
          </div>

          <p className="text-[14px] sm:text-[15px] leading-relaxed text-[#5F4336]">
            {series.description}
          </p>

          <p className="pt-3 border-t border-[#351C14]/12 text-xs sm:text-[13px] font-medium text-[#351C14]">
            <strong className="font-bold text-[#0E4785]">Layer Base:</strong> {series.baseFormat}
          </p>

          <div>
            <p className="text-xs font-bold tracking-[0.06em] uppercase text-[#351C14]/80 mb-2">
              Flavor Variants ({series.variants.length})
            </p>
            <div
              className="flex flex-wrap gap-2"
              role="radiogroup"
              aria-label={`${series.name} flavor variants`}
            >
              {series.variants.map((variant, idx) => {
                const selected = idx === variantIndex;
                return (
                  <button
                    key={variant.id}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    onClick={() => onSelectVariant?.(series.id, idx)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-bold cursor-pointer ${
                      selected
                        ? 'bg-[#1866B7] text-[#F7F8E9]'
                        : 'btn-liquid [--btn-liquid-bg:#1866B7] [--btn-liquid-ink:#F7F8E9] bg-[#F5F2E6] text-[#351C14] border border-[#351C14]/18 hover:border-[#1866B7]'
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

        <div className="pt-2 flex flex-wrap items-center gap-3">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-liquid [--btn-liquid-bg:#351C14] [--btn-liquid-ink:#F7F8E9] inline-flex flex-1 sm:flex-none items-center justify-center gap-2 rounded-full bg-[#1866B7] px-6 py-3 text-xs sm:text-sm font-bold tracking-[0.04em] uppercase text-[#F7F8E9]"
          >
            <MessageCircle className="h-4 w-4 shrink-0" />
            <span>Inquire / Order via WhatsApp</span>
            <ArrowUpRight className="h-4 w-4 shrink-0" />
          </a>

          {showRouteCta ? (
            <Link
              to={`/desserts?series=${series.id}`}
              className="btn-liquid [--btn-liquid-bg:#351C14] [--btn-liquid-ink:#F7F8E9] inline-flex items-center gap-2 rounded-full border border-[#351C14]/25 bg-[#F5F2E6] px-5 py-3 text-xs sm:text-sm font-bold tracking-[0.04em] uppercase text-[#351C14]"
            >
              <span>Open Desserts Page</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          ) : null}
        </div>
      </motion.div>
    </div>
  );
}

function TreatExpandedBody({
  item,
  prefersReducedMotion,
}: {
  item: Extract<ExpandedMenuItem, { kind: 'treat' }>;
  prefersReducedMotion: boolean;
}) {
  const { treat } = item;
  const whatsappUrl = buildWhatsAppUrl(
    `Hi ${BRAND.name}, I'd like to inquire about ordering Signature Treat: ${treat.name} (${BRAND.currencySymbol}${treat.priceInr}).`
  );

  return (
    <div className="grid grid-cols-1 md:grid-cols-12 items-stretch -mt-14 md:mt-0">
      <div
        className="md:col-span-6 aspect-[16/10] md:aspect-auto md:min-h-[390px] w-full overflow-hidden bg-[#351C14]/8"
      >
        <img
          src={treat.image}
          alt={treat.name}
          className="h-full w-full object-cover"
        />
      </div>

      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.28, delay: 0.08 }}
        className="md:col-span-6 p-6 sm:p-8 md:pr-14 flex flex-col justify-between gap-5"
      >
        <div className="space-y-4">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h2 className="font-display-anton text-[2.3rem] sm:text-[2.9rem] leading-[0.88] text-[#351C14]">
                {treat.name}
              </h2>
              <div className="mt-2 flex items-center gap-2.5">
                <FssaiVegMark size="sm" />
                <span className="text-xs font-bold tracking-[0.06em] uppercase text-[#5F4336]">
                  Signature Treat · {BRAND.fssaiPromise}
                </span>
              </div>
            </div>
            <span className="font-display-anton text-[2.4rem] sm:text-[2.85rem] leading-none text-[#0E4785] tabular-nums">
              {BRAND.currencySymbol}
              {treat.priceInr}
            </span>
          </div>

          <p className="text-[14px] sm:text-[15px] leading-relaxed text-[#5F4336]">
            {treat.description}
          </p>

          <p className="pt-3 border-t border-[#351C14]/12 text-xs sm:text-sm font-semibold text-[#351C14]">
            Tasting Profile: {treat.tastingNotes}
          </p>
        </div>

        <div className="pt-2">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-liquid [--btn-liquid-bg:#1866B7] [--btn-liquid-ink:#F7F8E9] inline-flex items-center justify-center gap-2 rounded-full bg-[#351C14] px-7 py-3.5 text-xs sm:text-sm font-bold tracking-[0.04em] uppercase text-[#F7F8E9]"
          >
            <MessageCircle className="h-4 w-4" />
            <span>Inquire / Order via WhatsApp</span>
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </motion.div>
    </div>
  );
}

function JuiceExpandedBody({
  item,
  prefersReducedMotion,
}: {
  item: Extract<ExpandedMenuItem, { kind: 'juice' }>;
  prefersReducedMotion: boolean;
}) {
  const { juice, showRouteCta } = item;
  const whatsappUrl = buildWhatsAppUrl(
    `Hi ${BRAND.name}, is ${juice.name} (${BRAND.currencySymbol}${juice.priceInr}) available at the store today?`
  );

  return (
    <div className="grid grid-cols-1 md:grid-cols-12 items-stretch -mt-14 md:mt-0">
      <div
        className="md:col-span-6 relative aspect-[16/10] md:aspect-auto md:min-h-[390px] w-full overflow-hidden bg-[#1866B7]/10"
      >
        <img
          src={juice.image}
          alt={juice.name}
          className="h-full w-full object-cover"
        />
        <span className="absolute top-4 left-4 rounded-full bg-[#1866B7] px-3.5 py-1.5 text-xs font-bold tracking-[0.06em] uppercase text-[#F7F8E9]">
          {juice.category}
        </span>
      </div>

      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.28, delay: 0.08 }}
        className="md:col-span-6 p-6 sm:p-8 md:pr-14 flex flex-col justify-between gap-5"
      >
        <div className="space-y-4">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h2 className="font-display-anton text-[2.3rem] sm:text-[2.9rem] leading-[0.88] text-[#351C14]">
                {juice.name}
              </h2>
              <div className="mt-2 flex items-center gap-2.5">
                <FssaiVegMark size="sm" />
                <span className="text-xs font-bold tracking-[0.06em] uppercase text-[#5F4336]">
                  Preview Beverage · {BRAND.fssaiPromise}
                </span>
              </div>
            </div>
            <span className="font-display-anton text-[2.4rem] sm:text-[2.85rem] leading-none text-[#0E4785] tabular-nums">
              {BRAND.currencySymbol}
              {juice.priceInr}
            </span>
          </div>

          <p className="text-[14px] sm:text-[15px] leading-relaxed text-[#5F4336]">
            {juice.description}
          </p>

          <p className="pt-3 border-t border-[#351C14]/12 text-xs sm:text-sm font-semibold text-[#351C14]">
            {juice.highlightNote}
          </p>
        </div>

        <div className="pt-2 flex flex-wrap items-center gap-3">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-liquid [--btn-liquid-bg:#351C14] [--btn-liquid-ink:#F7F8E9] inline-flex flex-1 sm:flex-none items-center justify-center gap-2 rounded-full bg-[#1866B7] px-6 py-3.5 text-xs sm:text-sm font-bold tracking-[0.04em] uppercase text-[#F7F8E9]"
          >
            <MessageCircle className="h-4 w-4" />
            <span>Ask Store Availability</span>
            <ArrowUpRight className="h-4 w-4" />
          </a>

          {showRouteCta ? (
            <Link
              to="/juices"
              className="btn-liquid [--btn-liquid-bg:#351C14] [--btn-liquid-ink:#F7F8E9] inline-flex items-center gap-2 rounded-full border border-[#351C14]/25 bg-[#F5F2E6] px-5 py-3.5 text-xs sm:text-sm font-bold tracking-[0.04em] uppercase text-[#351C14]"
            >
              <span>Full Juices Menu</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          ) : null}
        </div>
      </motion.div>
    </div>
  );
}
