import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Maximize2, MessageCircle } from 'lucide-react';
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from 'framer-motion';
import { DESSERT_SERIES, type DessertSeriesSlug } from '@/data/desserts';
import { JUICES_MENU } from '@/data/juices';
import { BRAND, buildWhatsAppUrl } from '@/data/brand';
import { FssaiVegMark } from '@/components/FssaiVegMark/FssaiVegMark';
import {
  APPLE_CARD_SPRING,
  ExpandedCardModal,
  type ExpandedMenuItem,
} from '@/components/Menu/ExpandedCardModal';

const PREVIEW_JUICES = JUICES_MENU.slice(0, 4);

export function FeaturedMenuPreview() {
  const [selectedSeriesId, setSelectedSeriesId] = useState<DessertSeriesSlug>(DESSERT_SERIES[0].id);
  const [variantMap, setVariantMap] = useState<Partial<Record<DessertSeriesSlug, number>>>({});
  const [expanded, setExpanded] = useState<
    | { kind: 'series'; id: DessertSeriesSlug }
    | { kind: 'juice'; id: string }
    | null
  >(null);
  const prefersReducedMotion = useReducedMotion();

  const activeSeries =
    DESSERT_SERIES.find((series) => series.id === selectedSeriesId) ?? DESSERT_SERIES[0];
  const activeVariantIndex = variantMap[activeSeries.id] ?? 0;
  const activeVariant = activeSeries.variants[activeVariantIndex] ?? activeSeries.variants[0];

  const whatsappHref = buildWhatsAppUrl(
    `Hi ${BRAND.name}, I would like to inquire about ordering ${activeSeries.name} (${activeVariant.name} · ₹${activeSeries.priceInr}).`
  );

  const expandedItem: ExpandedMenuItem | null = useMemo(() => {
    if (!expanded) return null;
    if (expanded.kind === 'series') {
      const series = DESSERT_SERIES.find((s) => s.id === expanded.id) ?? activeSeries;
      return {
        kind: 'series',
        layoutId: `home-series-${series.id}`,
        series,
        variantIndex: variantMap[series.id] ?? 0,
        showRouteCta: true,
      };
    }
    const juice = JUICES_MENU.find((j) => j.id === expanded.id);
    if (!juice) return null;
    return {
      kind: 'juice',
      layoutId: `home-juice-${juice.id}`,
      juice,
      showRouteCta: true,
    };
  }, [expanded, activeSeries, variantMap]);

  const seriesExpanded = expanded?.kind === 'series' && expanded.id === activeSeries.id;

  return (
    <section
      aria-labelledby="featured-menu-heading"
      className="bg-[#F7F8E9] text-[#351C14] py-16 md:py-24"
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-8 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10">
          <h2
            id="featured-menu-heading"
            className="font-display-anton text-[#0E4785] text-[clamp(2.8rem,5.6vw,4.75rem)] leading-[0.88] tracking-[0.01em]"
          >
            FIVE SIGNATURE SERIES &amp; JUICES
          </h2>
          <Link
            to="/desserts"
            className="btn-liquid [--btn-liquid-bg:#351C14] [--btn-liquid-ink:#F7F8E9] group inline-flex items-center gap-2.5 self-start md:self-auto rounded-full border-2 border-[#351C14] px-6 py-3 text-sm font-bold tracking-[0.05em] uppercase text-[#351C14]"
          >
            <span>VIEW FULL DESSERTS MENU</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        </div>

        <LayoutGroup id="home-menu-preview">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch">
            {/* Interactive 5 Dessert Series preview card */}
            <div className="lg:col-span-7 flex flex-col justify-between rounded-[2rem] border border-[#351C14]/15 bg-[#F5F2E6] p-6 sm:p-8">
              <div>
                <div
                  className="flex flex-wrap gap-2 pb-6"
                  role="tablist"
                  aria-label="Preview Lyl Laban dessert series"
                >
                  {DESSERT_SERIES.map((series) => {
                    const isActive = series.id === activeSeries.id;
                    return (
                      <button
                        key={series.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => setSelectedSeriesId(series.id)}
                        className={`rounded-full px-4 py-2 text-xs sm:text-[13px] font-bold tracking-[0.04em] uppercase cursor-pointer ${
                          isActive
                            ? 'bg-[#1866B7] text-[#F7F8E9] shadow-[0_6px_16px_rgba(24,102,183,0.26)]'
                            : 'btn-liquid [--btn-liquid-bg:#1866B7] [--btn-liquid-ink:#F7F8E9] bg-[#F7F8E9] text-[#351C14] border border-[#351C14]/18 hover:border-[#1866B7]'
                        }`}
                      >
                        {series.name}
                      </button>
                    );
                  })}
                </div>

                <motion.div
                  layoutId={prefersReducedMotion ? undefined : `home-series-${activeSeries.id}`}
                  transition={prefersReducedMotion ? { duration: 0.1 } : APPLE_CARD_SPRING}
                  className={`group relative rounded-[1.5rem] p-3 -m-3 transition-colors duration-200 ${
                    seriesExpanded
                      ? 'opacity-0 pointer-events-none'
                      : 'hover:bg-[#F7F8E9]/70'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setExpanded({ kind: 'series', id: activeSeries.id })}
                    aria-label={`Expand ${activeSeries.name} preview details`}
                    className="absolute inset-0 z-0 rounded-[1.5rem] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1866B7]"
                  />

                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
                    <div className="sm:col-span-6 relative z-10 pointer-events-none">
                      <motion.div
                        layoutId={prefersReducedMotion ? undefined : `home-series-${activeSeries.id}-media`}
                        className="relative aspect-[4/3] overflow-hidden rounded-[1.25rem] bg-[#351C14]/8 border border-[#351C14]/12"
                      >
                        <AnimatePresence mode="wait">
                          <motion.img
                            key={activeVariant.id}
                            src={activeVariant.image}
                            alt={`${activeSeries.name} — ${activeVariant.name}`}
                            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.98 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.98 }}
                            transition={{ duration: 0.25 }}
                            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                          />
                        </AnimatePresence>
                        <span
                          aria-hidden="true"
                          className="absolute top-2.5 right-2.5 inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#F7F8E9]/92 text-[#351C14] shadow-[0_4px_12px_rgba(20,12,8,0.18)] transition-transform duration-200 group-hover:scale-110"
                        >
                          <Maximize2 className="h-3.5 w-3.5" />
                        </span>
                      </motion.div>
                    </div>

                    <div className="sm:col-span-6 relative z-10 flex flex-col gap-3.5">
                      <div className="pointer-events-none flex items-center justify-between gap-3">
                        <span className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.05em] uppercase text-[#5F4336]">
                          <FssaiVegMark size="sm" />
                          <span>
                            {activeSeries.variants.length}{' '}
                            {activeSeries.variants.length === 1 ? 'Flavor' : 'Flavors'}
                          </span>
                        </span>
                        <span className="font-display-anton text-3xl text-[#0E4785] tabular-nums leading-none">
                          {BRAND.currencySymbol}
                          {activeSeries.priceInr}
                        </span>
                      </div>

                      <h3 className="pointer-events-none font-display-anton text-[2.2rem] sm:text-[2.6rem] leading-[0.9] text-[#351C14]">
                        {activeSeries.name}
                      </h3>

                      <p className="pointer-events-none text-[14px] sm:text-[15px] leading-relaxed text-[#5F4336]">
                        {activeSeries.description}
                      </p>

                      {/* Clickable Flavor Variant version switcher directly on Home left stage */}
                      <div
                        className="flex flex-wrap gap-1.5"
                        role="radiogroup"
                        aria-label={`${activeSeries.name} flavor versions`}
                      >
                        {activeSeries.variants.map((variant, idx) => {
                          const selected = idx === activeVariantIndex;
                          return (
                            <button
                              key={variant.id}
                              type="button"
                              role="radio"
                              aria-checked={selected}
                              onClick={(event) => {
                                event.stopPropagation();
                                setVariantMap((prev) => ({ ...prev, [activeSeries.id]: idx }));
                              }}
                              className={`rounded-full px-3 py-1 text-xs font-bold cursor-pointer ${
                                selected
                                  ? 'bg-[#351C14] text-[#F7F8E9]'
                                  : 'btn-liquid [--btn-liquid-bg:#351C14] [--btn-liquid-ink:#F7F8E9] bg-[#F7F8E9] text-[#351C14] border border-[#351C14]/18 hover:border-[#351C14]'
                              }`}
                            >
                              {variant.name}
                            </button>
                          );
                        })}
                      </div>

                      <p className="pointer-events-none pt-3 border-t border-[#351C14]/12 text-xs sm:text-[13px] font-medium text-[#351C14] leading-relaxed">
                        <strong className="font-bold">Featured: {activeVariant.name}</strong> —{' '}
                        {activeVariant.toppingNotes}
                      </p>
                    </div>
                  </div>
                </motion.div>
              </div>

              <div className="mt-7 pt-6 border-t border-[#351C14]/12 flex flex-wrap items-center gap-3">
                <Link
                  to={`/desserts?series=${activeSeries.id}`}
                  className="btn-liquid [--btn-liquid-bg:#1866B7] [--btn-liquid-ink:#F7F8E9] inline-flex items-center gap-2 rounded-full bg-[#351C14] px-6 py-3 text-xs sm:text-sm font-bold tracking-[0.04em] uppercase text-[#F7F8E9]"
                >
                  <span>EXPLORE {activeSeries.name}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-liquid [--btn-liquid-bg:#15803D] [--btn-liquid-ink:#F7F8E9] inline-flex items-center gap-2 rounded-full border border-[#351C14]/25 bg-[#F7F8E9] px-5 py-3 text-xs sm:text-sm font-bold tracking-[0.04em] uppercase text-[#351C14] hover:border-[#15803D]"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>INQUIRE VIA WHATSAPP</span>
                </a>
              </div>
            </div>

            {/* Royal Splash Blue Interactive Juices preview card */}
            <div className="lg:col-span-5 flex flex-col justify-between rounded-[2rem] bg-[#1866B7] text-[#F7F8E9] p-6 sm:p-8 shadow-[0_20px_48px_rgba(14,71,133,0.22)]">
              <div>
                <div className="flex items-center justify-between gap-3 pb-4">
                  <span className="inline-flex items-center rounded-full bg-[#F7F8E9]/16 px-3.5 py-1 text-xs font-bold tracking-[0.06em] uppercase text-[#F7F8E9]">
                    Preview Menu · Click Any Drink
                  </span>
                  <FssaiVegMark size="sm" />
                </div>

                <h3 className="font-display-anton text-[2.4rem] sm:text-[2.9rem] leading-[0.88]">
                  JUICES &amp; THICK SHAKES
                </h3>

                <p className="mt-3 text-[15px] leading-relaxed text-[#F7F8E9]/88">
                  Creamy pistachio shakes, Alphonso mango Kashta pours, and chilled hazelnut frappes spun to complement every dessert bowl.
                </p>

                <ul className="mt-5 space-y-2.5">
                  {PREVIEW_JUICES.map((juice) => {
                    const isOpen = expanded?.kind === 'juice' && expanded.id === juice.id;
                    return (
                      <li key={juice.id}>
                        <motion.button
                          type="button"
                          layoutId={prefersReducedMotion ? undefined : `home-juice-${juice.id}`}
                          transition={prefersReducedMotion ? { duration: 0.1 } : APPLE_CARD_SPRING}
                          onClick={() => setExpanded({ kind: 'juice', id: juice.id })}
                          aria-label={`Expand ${juice.name} drink details`}
                          className={`group flex w-full items-center gap-3.5 rounded-2xl bg-[#0E4785]/60 border border-[#F7F8E9]/16 p-2.5 pr-4 text-left transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#0E4785] hover:border-[#F7F8E9]/38 cursor-pointer ${
                            isOpen ? 'opacity-0 pointer-events-none' : ''
                          }`}
                        >
                          <motion.div
                            layoutId={prefersReducedMotion ? undefined : `home-juice-${juice.id}-media`}
                            className="h-14 w-16 shrink-0 overflow-hidden rounded-xl"
                          >
                            <img
                              src={juice.image}
                              alt={juice.name}
                              loading="lazy"
                              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                            />
                          </motion.div>
                          <div className="min-w-0 flex-1 space-y-0.5">
                            <p className="font-bold text-sm leading-snug text-[#F7F8E9]">{juice.name}</p>
                            <p className="text-xs leading-snug text-[#F7F8E9]/82">{juice.highlightNote}</p>
                          </div>
                          <div className="flex items-center gap-2 shrink-0">
                            <span className="font-display-anton text-xl text-[#F7F8E9] tabular-nums">
                              {BRAND.currencySymbol}
                              {juice.priceInr}
                            </span>
                            <Maximize2 className="h-3.5 w-3.5 text-[#F7F8E9]/70 transition-transform duration-200 group-hover:scale-110 group-hover:text-[#F7F8E9]" />
                          </div>
                        </motion.button>
                      </li>
                    );
                  })}
                </ul>
              </div>

              <div className="mt-7 pt-5 border-t border-[#F7F8E9]/18">
                <Link
                  to="/juices"
                  className="btn-liquid [--btn-liquid-bg:#351C14] [--btn-liquid-ink:#F7F8E9] group flex w-full items-center justify-center gap-2 rounded-full bg-[#F7F8E9] px-6 py-3.5 text-sm font-bold tracking-[0.04em] uppercase text-[#0E4785]"
                >
                  <span>EXPLORE JUICES PREVIEW</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          </div>

          <ExpandedCardModal
            item={expandedItem}
            onClose={() => setExpanded(null)}
            onSelectSeriesVariant={(seriesId, nextIndex) =>
              setVariantMap((prev) => ({ ...prev, [seriesId]: nextIndex }))
            }
          />
        </LayoutGroup>
      </div>
    </section>
  );
}
