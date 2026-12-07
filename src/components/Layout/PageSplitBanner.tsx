import type { ReactNode } from 'react';
import { FssaiVegMark } from '@/components/FssaiVegMark/FssaiVegMark';

interface PageSplitBannerProps {
  title: string;
  outlineTitle?: string;
  summary: string;
  badgeText?: string;
  asideSlot?: ReactNode;
}

/**
 * Reusable Option-B Split Horizon header banner shared across all Lyl Laban sub-pages:
 * Milk Cream upper typography field transitioning seamlessly into Royal Splash Blue copy band.
 */
export function PageSplitBanner({
  title,
  outlineTitle,
  summary,
  badgeText,
  asideSlot,
}: PageSplitBannerProps) {
  return (
    <section aria-labelledby="page-split-title" className="bg-[#F7F8E9]">
      <div className="mx-auto max-w-[1380px] px-4 sm:px-8 lg:px-12 pt-32 md:pt-40 pb-9 md:pb-12">
        <h1
          id="page-split-title"
          className="font-display-anton text-[#0E4785] text-[clamp(3.2rem,8.5vw,7.4rem)] leading-[0.86] tracking-[0.01em]"
        >
          {title}
        </h1>
        {outlineTitle ? (
          <p
            aria-hidden="true"
            className="font-display-anton hero-stroke-blue text-[clamp(2.8rem,7.2vw,6.2rem)] leading-[0.88] tracking-[0.01em] mt-1 select-none"
          >
            {outlineTitle}
          </p>
        ) : null}
      </div>

      <div className="bg-[#1866B7] text-[#F7F8E9] py-6 md:py-8 border-t border-[#0E4785]/20">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-8 lg:px-12 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <p className="text-[15px] sm:text-[17px] leading-relaxed text-[#F7F8E9]/94 max-w-[64ch]">
            {summary}
          </p>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            {badgeText ? (
              <span className="inline-flex items-center gap-2 rounded-full bg-[#F7F8E9] px-4 py-2 text-xs font-bold tracking-[0.05em] uppercase text-[#0E4785]">
                <FssaiVegMark size="sm" />
                <span>{badgeText}</span>
              </span>
            ) : null}
            {asideSlot}
          </div>
        </div>
      </div>
    </section>
  );
}
