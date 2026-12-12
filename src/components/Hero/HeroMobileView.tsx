import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { AnimatePresence, m } from 'framer-motion';
import { BRAND } from '@/data/brand';
import { HERO_FLAGSHIPS } from '@/data/desserts';
import { FssaiVegMark } from '../FssaiVegMark/FssaiVegMark';

interface HeroMobileViewProps {
  activeIndex: number;
  setActiveIndex: (idx: number) => void;
  onStep: (delta: 1 | -1) => void;
  onPauseChange: (paused: boolean) => void;
  onScrollToStory: () => void;
  prefersReducedMotion: boolean;
}

export function HeroMobileView({
  activeIndex,
  setActiveIndex,
  onStep,
  onPauseChange,
  onScrollToStory,
  prefersReducedMotion,
}: HeroMobileViewProps) {
  const [swipeDir, setSwipeDir] = useState<1 | -1>(1);
  const swipeStartRef = useRef<{ x: number; y: number } | null>(null);
  const activeItem = HERO_FLAGSHIPS[activeIndex];

  const handleStep = (delta: 1 | -1) => {
    setSwipeDir(delta);
    onStep(delta);
  };

  return (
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
            swipeStartRef.current = { x: event.clientX, y: event.clientY };
            onPauseChange(true);
          }}
          onPointerUp={(event) => {
            const start = swipeStartRef.current;
            swipeStartRef.current = null;
            onPauseChange(false);
            if (!start) return;
            const dx = event.clientX - start.x;
            const dy = event.clientY - start.y;
            if (Math.abs(dx) >= 30 && Math.abs(dx) >= Math.abs(dy)) {
              handleStep(dx < 0 ? 1 : -1);
            }
          }}
          onPointerCancel={() => {
            swipeStartRef.current = null;
            onPauseChange(false);
          }}
          className="relative z-20 -mt-10 -mb-6 w-[278px] h-[258px] flex items-center justify-center touch-pan-y select-none cursor-grab active:cursor-grabbing"
        >
          <AnimatePresence mode="wait" custom={swipeDir}>
            <m.div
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
            </m.div>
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
            onClick={onScrollToStory}
            className="relative z-10 flex w-full flex-col items-center gap-1 rounded-t-[2.25rem] bg-[#351C14] px-5 pt-3 pb-2 text-center text-[#F7F8E9] border-b-2 border-dashed border-transparent shadow-[0_-4px_18px_rgba(20,12,8,0.18)] transition-[transform,border-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-2 group-hover:border-[#F7F8E9]/65 group-active:-translate-y-0.5 cursor-pointer"
          >
            <span
              aria-hidden="true"
              className="h-1 w-8 rounded-full bg-[#F7F8E9]/45 transition-[width,background-color] duration-300 group-hover:w-12 group-hover:bg-[#F7F8E9]/90"
            />
            <span className="font-display-anton text-2xl tracking-[0.02em] leading-none">
              REAL KASHTA CRAFT
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
