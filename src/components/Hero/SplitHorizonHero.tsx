import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { AnimatePresence, m, useReducedMotion } from 'framer-motion';
import garnishLeft from '@plates/garnish-bottom-left.webp';
import garnishRight from '@plates/garnish-bottom-right.webp';
import { BRAND } from '@/data/brand';
import { HERO_FLAGSHIPS } from '@/data/desserts';
import { FssaiVegMark } from '../FssaiVegMark/FssaiVegMark';
import { HeroMobileView } from './HeroMobileView';

const CYCLE_INTERVAL_MS = 4100;

export function SplitHorizonHero() {
  const prefersReducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [entranceDone, setEntranceDone] = useState(Boolean(prefersReducedMotion));
  const [paused, setPaused] = useState(false);

  const activeItem = HERO_FLAGSHIPS[activeIndex];

  const stepFlagship = (delta: 1 | -1) => {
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
            <m.h1
              initial={prefersReducedMotion ? false : { y: '105%' }}
              animate={{ y: '0%' }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="font-display-anton text-[#0E4785] text-[clamp(6.8rem,15.6vw,14.2rem)] leading-[0.88] tracking-[0.012em] whitespace-nowrap"
            >
              EGYPT&apos;S MILK
            </m.h1>
          </div>

          <div
            style={{ left: '5.38%', top: '43.6%', width: '89.68%', height: '26.32%' }}
            className="absolute flex items-end justify-center overflow-hidden"
          >
            <m.p
              initial={prefersReducedMotion ? false : { y: '105%' }}
              animate={{ y: '0%' }}
              transition={{ duration: 0.48, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="font-display-anton hero-stroke-blue text-[clamp(6.4rem,15.2vw,13.8rem)] leading-[0.84] tracking-[0.012em] whitespace-nowrap"
            >
              CRAFTED FRESH
            </m.p>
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

          <m.img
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
          <m.img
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

          <m.div
            initial={prefersReducedMotion ? false : { y: 40, opacity: 0.9 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.52, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
            style={{ left: '29.5%', top: '22.5%', width: '41%', height: '60.5%' }}
            className="absolute flex items-center justify-center"
          >
            <m.div
              animate={prefersReducedMotion ? undefined : { y: [-5, 5, -5] }}
              transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
              className="w-full h-full flex items-center justify-center"
            >
              <AnimatePresence mode="wait">
                <m.img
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
            </m.div>
          </m.div>
        </div>

        {/* Z-30 Lower Royal Splash Blue anchor controls */}
        <m.div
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
                    className={`block rounded-full transition-[width,height,background-color] duration-300 ${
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
              className="relative z-10 flex h-full w-full flex-col items-center justify-center gap-0.5 rounded-t-[3.25rem] bg-[#351C14] pt-[6px] pb-[4px] text-[#F7F8E9] border-b-2 border-dashed border-transparent shadow-[0_-6px_22px_rgba(20,12,8,0.18)] transition-[transform,border-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-2.5 group-hover:border-[#F7F8E9]/65 group-active:-translate-y-1 cursor-pointer"
            >
              <span
                aria-hidden="true"
                className="h-1 w-9 rounded-full bg-[#F7F8E9]/45 transition-[width,background-color] duration-300 group-hover:w-14 group-hover:bg-[#F7F8E9]/90"
              />
              <span className="font-display-anton text-[22px] lg:text-[27px] tracking-[0.04em] leading-none">
                REAL KASHTA CRAFT
              </span>
            </button>
          </div>
        </m.div>
      </div>

      <HeroMobileView
        activeIndex={activeIndex}
        setActiveIndex={setActiveIndex}
        onStep={stepFlagship}
        onPauseChange={setPaused}
        onScrollToStory={scrollToStory}
        prefersReducedMotion={Boolean(prefersReducedMotion)}
      />
    </section>
  );
}
