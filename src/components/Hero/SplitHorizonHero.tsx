import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import garnishLeft from '@plates/garnish-bottom-left.webp';
import garnishRight from '@plates/garnish-bottom-right.webp';
import { BRAND } from '@/data/brand';
import { HERO_FLAGSHIPS } from '@/data/desserts';
import { FssaiVegMark } from '../FssaiVegMark/FssaiVegMark';

const CYCLE_INTERVAL_MS = 4100;

export function SplitHorizonHero() {
  const prefersReducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [swipeDir, setSwipeDir] = useState<1 | -1>(1);
  const [entranceDone, setEntranceDone] = useState(Boolean(prefersReducedMotion));
  const [paused, setPaused] = useState(false);

  const activeItem = HERO_FLAGSHIPS[activeIndex];
  const mobileSwipeRef = useRef<{ x: number; y: number } | null>(null);

  const stepFlagship = (delta: 1 | -1) => {
    setSwipeDir(delta);
    setActiveIndex((prev) => (prev + delta + HERO_FLAGSHIPS.length) % HERO_FLAGSHIPS.length);
  };

  useEffect(() => {
    if (prefersReducedMotion) {
      setEntranceDone(true);
      return;
    }
    const timer = window.setTimeout(() => setEntranceDone(true), 880);
    return () => window.clearTimeout(timer);
  }, [prefersReducedMotion]);

  useEffect(() => {
    if (!entranceDone || paused || prefersReducedMotion) return;
    const id = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_FLAGSHIPS.length);
    }, CYCLE_INTERVAL_MS);
    return () => window.clearInterval(id);
  }, [entranceDone, paused, prefersReducedMotion]);

  const scrollToStory = () => {
    const el = document.getElementById('story-stack');
    if (!el) return;
    // Offset by the compact scrolled fixed header (~72px) so "HOW CAIRO'S MILK RITUAL CAME ALIVE" lands cleanly below it
    const targetTop = Math.max(0, el.getBoundingClientRect().top + window.scrollY - 72);
    window.scrollTo({
      top: targetTop,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  };

  return (
    <section
      aria-label="Lyl Laban flagship showcase"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      className="relative w-full overflow-hidden bg-[#F7F8E9] min-h-[680px] md:h-[100svh] md:min-h-[700px] md:max-h-[900px]"
    >
      {/* Split-horizon tonal ground: Milk Cream upper 69.92%, Royal Splash Blue lower 30.08% */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[69.92%] bg-[#F7F8E9]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[30.08%] bg-[#1866B7]"
      />

      {/* Desktop calibrated Option B spatial stage (md+) */}
      <div className="hidden md:block relative mx-auto h-full w-full max-w-[1440px]">
        {/* Z-10 Headline Layer behind dessert cutout (user-requested behind-cup blue-outlined CRAFTED FRESH) */}
        <div
          data-hero-thesis
          className="pointer-events-none relative z-10 h-full w-full select-none"
        >
          <div
            style={{ left: '9.88%', top: '16.5%', width: '80.96%', height: '27.6%' }}
            className="absolute flex items-center justify-center overflow-hidden"
          >
            <motion.h1
              initial={prefersReducedMotion ? false : { y: '105%' }}
              animate={{ y: '0%' }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="font-display-anton text-[#0E4785] text-[clamp(6.8rem,15.6vw,14.2rem)] leading-[0.88] tracking-[0.012em] whitespace-nowrap"
            >
              EGYPT&apos;S MILK
            </motion.h1>
          </div>

          <div
            style={{ left: '5.38%', top: '43.6%', width: '89.68%', height: '26.32%' }}
            className="absolute flex items-end justify-center overflow-hidden"
          >
            <motion.p
              initial={prefersReducedMotion ? false : { y: '105%' }}
              animate={{ y: '0%' }}
              transition={{ duration: 0.48, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="font-display-anton hero-stroke-blue text-[clamp(6.4rem,15.2vw,13.8rem)] leading-[0.84] tracking-[0.012em] whitespace-nowrap"
            >
              CRAFTED FRESH
            </motion.p>
          </div>
        </div>

        {/* Z-20 Central enlarged tilted dessert cutout, grounded floor contact shadow & bokeh pistachio garnishes */}
        <div className="pointer-events-none absolute inset-0 z-20" aria-live="polite">
          {/* Grounded deep-blue floor contact shadow tying cup into Royal Splash Blue band */}
          <div
            aria-hidden="true"
            style={{
              left: '35%',
              top: '76.5%',
              width: '30%',
              height: '7%',
              background:
                'radial-gradient(ellipse at center, rgba(10,32,74,0.48) 0%, rgba(10,32,74,0.16) 45%, rgba(10,32,74,0) 74%)',
            }}
            className="absolute"
          />

          <motion.img
            src={garnishLeft}
            alt=""
            aria-hidden="true"
            animate={
              prefersReducedMotion
                ? undefined
                : { y: [0, -6, 0], rotate: [-2, 2, -2] }
            }
            transition={{ duration: 6.2, repeat: Infinity, ease: 'easeInOut' }}
            style={{ left: '17.15%', top: '63.02%', width: '8.28%', height: '12.76%' }}
            className="absolute object-cover select-none"
            draggable={false}
          />
          <motion.img
            src={garnishRight}
            alt=""
            aria-hidden="true"
            animate={
              prefersReducedMotion
                ? undefined
                : { y: [0, 7, 0], rotate: [2, -2, 2] }
            }
            transition={{ duration: 5.8, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
            style={{ left: '70.93%', top: '61.46%', width: '11.05%', height: '14.06%' }}
            className="absolute object-cover select-none"
            draggable={false}
          />

          <motion.div
            initial={prefersReducedMotion ? false : { y: 40, opacity: 0.9 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.52, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
            style={{ left: '29.5%', top: '22.5%', width: '41%', height: '60.5%' }}
            className="absolute flex items-center justify-center"
          >
            <motion.div
              animate={prefersReducedMotion ? undefined : { y: [-5, 5, -5] }}
              transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
              className="w-full h-full flex items-center justify-center"
            >
              <AnimatePresence mode="wait">
                <motion.img
                  key={activeItem.id}
                  src={activeItem.image}
                  alt={activeItem.alt}
                  initial={
                    prefersReducedMotion
                      ? { opacity: 1, rotate: -7 }
                      : { opacity: 0, y: 18, scale: 0.95, rotate: -10 }
                  }
                  animate={{ opacity: 1, y: 0, scale: 1, rotate: -7 }}
                  exit={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, y: -14, scale: 0.96, rotate: -4 }
                  }
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className="h-full w-full object-contain drop-shadow-[0_24px_34px_rgba(12,24,48,0.42)] select-none"
                  draggable={false}
                />
              </AnimatePresence>
            </motion.div>
          </motion.div>
        </div>

        {/* Z-30 Lower Royal Splash Blue anchor controls */}
        <motion.div
          initial={prefersReducedMotion ? false : { y: 16, opacity: 0.9 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.42, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
          className="contents"
        >
          {/* FSSAI 100% Veg proof */}
          <div
            style={{ left: '3.49%', top: '82.68%', width: '22.67%', height: '7.16%' }}
            className="absolute z-30 flex items-center gap-3 text-[#F7F8E9]"
          >
            <FssaiVegMark size="lg" className="!w-10 !h-10 p-[3px]" />
            <span className="font-sans text-[17px] lg:text-[20px] font-bold tracking-[0.02em] leading-none whitespace-nowrap">
              {BRAND.fssaiPromise}
            </span>
          </div>

          {/* Active flavor chip (tighter hug matching comp proportions) */}
          <div
            style={{ left: '34.81%', top: '83.5%', width: '30.38%', height: '5.5%' }}
            className="absolute z-30 flex items-center justify-center"
          >
            <Link
              to={`/desserts?series=${activeItem.seriesSlug}`}
              className="btn-liquid [--btn-liquid-bg:#0E4785] [--btn-liquid-ink:#F7F8E9] flex h-full w-full items-center justify-center gap-1.5 rounded-full bg-[#F7F8E9] px-4 text-[14px] lg:text-[16px] font-bold tracking-[-0.01em] uppercase text-[#2A180C] shadow-[0_8px_22px_rgba(12,28,60,0.2)] tabular-nums whitespace-nowrap"
            >
              <span>{activeItem.seriesName}</span>
              <span aria-hidden="true">·</span>
              <span>{activeItem.variantName}</span>
              <span aria-hidden="true">·</span>
              <span>₹{activeItem.priceInr}</span>
            </Link>
          </div>

          {/* 4 interactive cycle dots */}
          <div
            style={{ left: '69.04%', top: '84.38%', width: '6.69%', height: '3.65%' }}
            className="absolute z-30 flex items-center justify-between"
            role="group"
            aria-label="Switch hero flagship dessert"
          >
            {HERO_FLAGSHIPS.map((item, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Show ${item.seriesName} ${item.variantName}`}
                  aria-pressed={isSelected}
                  className="group flex h-7 w-5 items-center justify-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F7F8E9] cursor-pointer"
                >
                  <span
                    className={`block rounded-full transition-all duration-300 ${
                      isSelected
                        ? 'h-3 w-3 bg-[#F7F8E9]'
                        : 'h-2.5 w-2.5 bg-[#F7F8E9]/45 group-hover:bg-[#F7F8E9]/85'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* EXPLORE MENU primary CTA */}
          <div
            style={{ left: '79.51%', top: '83.2%', width: '16.93%', height: '6.1%' }}
            className="absolute z-30 flex items-center justify-center"
          >
            <Link
              data-hero-action
              to="/desserts"
              className="btn-liquid [--btn-liquid-bg:#351C14] [--btn-liquid-ink:#F7F8E9] group flex h-full w-full items-center justify-center gap-1.5 rounded-full bg-[#F7F8E9] px-5 text-[15px] lg:text-[17px] font-bold tracking-[0.015em] uppercase text-[#351C14] shadow-[0_8px_22px_rgba(12,28,60,0.22)] whitespace-nowrap"
            >
              <span>EXPLORE MENU</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </div>

          {/* Bottom margin peek: Anchored Deep Cocoa pull-tab with crisp perforated tear seam on hover */}
          <div
            style={{ left: '33.72%', top: '92.97%', width: '32.56%', height: '7.03%' }}
            className="group absolute z-30"
          >
            {/* Recessed tear slot anchored to the bottom #351C14 story edge (never floats with a blue gap) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-4 bg-[#221009] border-t-2 border-dashed border-[#F7F8E9]/55 shadow-[inset_0_4px_10px_rgba(0,0,0,0.45)] opacity-0 transition-opacity duration-200 group-hover:opacity-100"
            />
            <button
              type="button"
              onClick={scrollToStory}
              aria-label="Scroll to Real Kashta Craft story section"
              className="relative z-10 flex h-full w-full flex-col items-center justify-center gap-0.5 rounded-t-[3.25rem] bg-[#351C14] pt-[6px] pb-[4px] text-[#F7F8E9] border-b-2 border-dashed border-transparent shadow-[0_-6px_22px_rgba(20,12,8,0.18)] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-2.5 group-hover:border-[#F7F8E9]/65 group-active:-translate-y-1 cursor-pointer"
            >
              <span
                aria-hidden="true"
                className="h-1 w-9 rounded-full bg-[#F7F8E9]/45 transition-all duration-300 group-hover:w-14 group-hover:bg-[#F7F8E9]/90"
              />
              <span className="font-display-anton text-[22px] lg:text-[27px] tracking-[0.04em] leading-none">
                REAL KASHTA CRAFT
              </span>
            </button>
          </div>
        </motion.div>
      </div>

      {/* Mobile clean stacked Option B layout (< 768px) */}
      <div className="flex md:hidden relative z-20 h-full min-h-[700px] flex-col justify-between pt-24">
        <div className="relative flex-1 flex flex-col items-center justify-center px-3 pt-2">
          <div className="relative z-10 w-full text-center select-none pointer-events-none">
            <h1 className="font-display-anton text-[#0E4785] text-[clamp(3.4rem,16.5vw,5.1rem)] leading-[0.88]">
              EGYPT&apos;S MILK
            </h1>
            <p className="font-display-anton hero-stroke-blue text-[clamp(3.2rem,15.5vw,4.9rem)] leading-[0.88] mt-1">
              CRAFTED FRESH
            </p>
          </div>

          <div
            onPointerDown={(event) => {
              mobileSwipeRef.current = { x: event.clientX, y: event.clientY };
              setPaused(true);
            }}
            onPointerUp={(event) => {
              const start = mobileSwipeRef.current;
              mobileSwipeRef.current = null;
              setPaused(false);
              if (!start) return;
              const dx = event.clientX - start.x;
              const dy = event.clientY - start.y;
              if (Math.abs(dx) >= 30 && Math.abs(dx) >= Math.abs(dy)) {
                stepFlagship(dx < 0 ? 1 : -1);
              }
            }}
            onPointerCancel={() => {
              mobileSwipeRef.current = null;
              setPaused(false);
            }}
            className="relative z-20 -mt-10 -mb-6 w-[278px] h-[258px] flex items-center justify-center touch-pan-y select-none cursor-grab active:cursor-grabbing"
          >
            <AnimatePresence mode="wait" custom={swipeDir}>
              <motion.div
                key={activeItem.id}
                custom={swipeDir}
                initial={
                  prefersReducedMotion
                    ? { opacity: 1, rotate: -6 }
                    : { opacity: 0, x: swipeDir * 44, y: 6, rotate: -6 - swipeDir * 3 }
                }
                animate={{ opacity: 1, x: 0, y: 0, rotate: -6 }}
                exit={
                  prefersReducedMotion
                    ? { opacity: 0 }
                    : { opacity: 0, x: -swipeDir * 44, y: -6, rotate: -6 + swipeDir * 3 }
                }
                transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
                className="flex h-full w-full items-center justify-center pointer-events-none"
              >
                <img
                  src={activeItem.image}
                  alt={activeItem.alt}
                  draggable={false}
                  className="max-h-full max-w-full object-contain drop-shadow-[0_18px_28px_rgba(12,24,48,0.38)]"
                />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        <div className="relative z-10 flex flex-col items-center gap-3.5 bg-[#1866B7] px-4 pt-9 pb-0">
          <div className="flex flex-col items-center gap-2.5 w-full">
            <Link
              to={`/desserts?series=${activeItem.seriesSlug}`}
              className="btn-liquid [--btn-liquid-bg:#0E4785] [--btn-liquid-ink:#F7F8E9] inline-flex items-center justify-center gap-1.5 rounded-full bg-[#F7F8E9] px-5 py-2 text-xs font-bold tracking-[0.02em] uppercase text-[#351C14] tabular-nums"
            >
              <span>{activeItem.seriesName}</span>
              <span aria-hidden="true">·</span>
              <span>{activeItem.variantName}</span>
              <span aria-hidden="true">·</span>
              <span>₹{activeItem.priceInr}</span>
            </Link>

            <div className="flex items-center gap-2" role="group" aria-label="Switch flagship dessert">
              {HERO_FLAGSHIPS.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Show ${item.seriesName}`}
                  aria-pressed={idx === activeIndex}
                  className="p-1.5"
                >
                  <span
                    className={`block h-2.5 w-2.5 rounded-full ${
                      idx === activeIndex ? 'bg-[#F7F8E9]' : 'bg-[#F7F8E9]/45'
                    }`}
                  />
                </button>
              ))}
            </div>
          </div>

          <div className="flex w-full items-center justify-between gap-2 pb-1">
            <div className="flex items-center gap-2 text-[#F7F8E9]">
              <FssaiVegMark size="sm" />
              <span className="text-[11px] font-bold tracking-[0.06em] uppercase">
                {BRAND.fssaiPromise}
              </span>
            </div>

            <Link
              to="/desserts"
              className="btn-liquid [--btn-liquid-bg:#351C14] [--btn-liquid-ink:#F7F8E9] inline-flex items-center gap-1.5 rounded-full bg-[#F7F8E9] px-4 py-2 text-xs font-bold tracking-[0.04em] uppercase text-[#351C14]"
            >
              <span>EXPLORE MENU</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="group relative w-full max-w-[320px]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-3 bg-[#221009] border-t-2 border-dashed border-[#F7F8E9]/55 opacity-0 transition-opacity duration-200 group-hover:opacity-100"
            />
            <button
              type="button"
              onClick={scrollToStory}
              className="relative z-10 flex w-full flex-col items-center gap-1 rounded-t-[2.25rem] bg-[#351C14] px-5 pt-3 pb-2 text-center text-[#F7F8E9] border-b-2 border-dashed border-transparent shadow-[0_-4px_18px_rgba(20,12,8,0.18)] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-2 group-hover:border-[#F7F8E9]/65 group-active:-translate-y-0.5 cursor-pointer"
            >
              <span
                aria-hidden="true"
                className="h-1 w-8 rounded-full bg-[#F7F8E9]/45 transition-all duration-300 group-hover:w-12 group-hover:bg-[#F7F8E9]/90"
              />
              <span className="font-display-anton text-2xl tracking-[0.02em] leading-none">
                REAL KASHTA CRAFT
              </span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
