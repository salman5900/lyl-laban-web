import { useRef } from 'react';
import { Check } from 'lucide-react';
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'framer-motion';
import { STORY_CARDS, type StoryCard } from '@/data/story';
import { FssaiVegMark } from '@/components/FssaiVegMark/FssaiVegMark';

const SURFACE_STYLES: Record<
  StoryCard['surface'],
  {
    bg: string;
    text: string;
    muted: string;
    numeralClass: string;
    badgeBg: string;
    border: string;
    checkBg: string;
  }
> = {
  cocoa: {
    bg: 'bg-[#351C14]',
    text: 'text-[#F7F8E9]',
    muted: 'text-[#F7F8E9]/82',
    numeralClass: 'hero-stroke-cream',
    badgeBg: 'bg-[#F7F8E9]/12 text-[#F7F8E9]',
    border: 'border-[#F7F8E9]/16',
    checkBg: 'bg-[#1866B7] text-[#F7F8E9]',
  },
  royal: {
    bg: 'bg-[#1866B7]',
    text: 'text-[#F7F8E9]',
    muted: 'text-[#F7F8E9]/88',
    numeralClass: 'hero-stroke-cream',
    badgeBg: 'bg-[#0E4785]/70 text-[#F7F8E9]',
    border: 'border-[#F7F8E9]/22',
    checkBg: 'bg-[#F7F8E9] text-[#0E4785]',
  },
  cream: {
    bg: 'bg-[#F7F8E9]',
    text: 'text-[#351C14]',
    muted: 'text-[#5F4336]',
    numeralClass: 'hero-stroke-blue',
    badgeBg: 'bg-[#351C14]/8 text-[#351C14]',
    border: 'border-[#351C14]/15',
    checkBg: 'bg-[#1866B7] text-[#F7F8E9]',
  },
  espresso: {
    bg: 'bg-[#26130D]',
    text: 'text-[#F7F8E9]',
    muted: 'text-[#F7F8E9]/82',
    numeralClass: 'hero-stroke-cream',
    badgeBg: 'bg-[#F7F8E9]/12 text-[#F7F8E9]',
    border: 'border-[#F7F8E9]/16',
    checkBg: 'bg-[#15803D] text-[#F7F8E9]',
  },
};

interface StoryCardFrameProps {
  card: StoryCard;
  index: number;
  total: number;
  progress: MotionValue<number>;
}

function StoryCardFrame({ card, index, total, progress }: StoryCardFrameProps) {
  const prefersReducedMotion = useReducedMotion();
  const styles = SURFACE_STYLES[card.surface];
  const isLast = index === total - 1;
  const targetScale = prefersReducedMotion ? 1 : 1 - (total - 1 - index) * 0.032;
  const startStep = Math.min(0.75, index * 0.22);

  const scale = useTransform(progress, [startStep, 1], [1, targetScale]);
  const scrimOpacity = useTransform(
    progress,
    [startStep, Math.min(1, startStep + 0.32)],
    [0, isLast || prefersReducedMotion ? 0 : 0.16]
  );

  return (
    <div
      className="md:sticky"
      style={{ top: `calc(5.75rem + ${index * 16}px)` }}
    >
      <motion.article
        style={{ scale }}
        className={`relative origin-top rounded-[1.75rem] md:rounded-[2.25rem] border ${styles.border} ${styles.bg} ${styles.text} shadow-[0_24px_60px_rgba(12,18,32,0.28)]`}
      >
        <motion.div
          aria-hidden="true"
          style={{ opacity: scrimOpacity }}
          className="pointer-events-none absolute inset-0 z-20 rounded-[1.75rem] md:rounded-[2.25rem] bg-[#0B0604]"
        />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 p-6 sm:p-8 lg:p-11 items-center">
          <div className="lg:col-span-6 flex flex-col gap-5">
            <span
              className={`font-display-anton text-[3.4rem] sm:text-[4.25rem] leading-none tabular-nums select-none ${styles.numeralClass}`}
              aria-hidden="true"
            >
              {card.numeral}
            </span>

            <h3 className="font-display-anton text-[2.4rem] sm:text-[3.25rem] lg:text-[3.75rem] leading-[0.9] tracking-[0.01em]">
              {card.title}
            </h3>

            <p className={`text-[15px] sm:text-[16px] leading-relaxed font-normal max-w-[52ch] ${styles.muted}`}>
              {card.summary}
            </p>

            <ul className="space-y-2.5 pt-1">
              {card.detailPoints.map((point) => (
                <li key={point} className="flex items-center gap-3 text-[14px] sm:text-[15px] font-medium">
                  <span
                    aria-hidden="true"
                    className={`inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${styles.checkBg}`}
                  >
                    <Check className="h-3.5 w-3.5 stroke-[2.6]" />
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            {card.showVegMark ? (
              <div className="pt-1">
                <span className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-bold tracking-[0.06em] uppercase ${styles.badgeBg}`}>
                  <FssaiVegMark size="sm" />
                  <span>100% Vegetarian Kitchen</span>
                </span>
              </div>
            ) : null}
          </div>

          <div className="lg:col-span-6">
            <div className="aspect-[4/3] w-full overflow-hidden rounded-[1.25rem] bg-[#1D0F0A]/15 border border-black/10">
              <img
                src={card.image}
                alt={card.imageAlt}
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </motion.article>
    </div>
  );
}

export function StickyStoryStack() {
  const stackRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: stackRef,
    offset: ['start start', 'end end'],
  });

  return (
    <section
      id="story-stack"
      aria-labelledby="story-stack-heading"
      className="relative scroll-mt-[72px] bg-[#351C14] overflow-x-clip pt-12 md:pt-16 pb-20 md:pb-28"
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-8 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 md:pb-14 border-b border-[#F7F8E9]/14">
          <h2
            id="story-stack-heading"
            className="font-display-anton text-[#F7F8E9] text-[clamp(2.8rem,6vw,5.25rem)] leading-[0.88] tracking-[0.01em] max-w-[14ch]"
          >
            HOW CAIRO&apos;S MILK RITUAL CAME ALIVE
          </h2>
          <p className="text-[#F7F8E9]/80 text-[15px] sm:text-[16px] leading-relaxed max-w-[42ch] font-normal">
            Scroll through four layers of Lyl Laban craft—slow-simmered Kashta clotted cream, chilled bowls, crisp kunafa textures, and daily 100% vegetarian preparation.
          </p>
        </div>

        <div
          ref={stackRef}
          className="relative mt-10 md:mt-14 space-y-8 md:space-y-16"
        >
          {STORY_CARDS.map((card, index) => (
            <StoryCardFrame
              key={card.id}
              card={card}
              index={index}
              total={STORY_CARDS.length}
              progress={scrollYProgress}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
