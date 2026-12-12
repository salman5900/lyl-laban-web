import { Link } from 'react-router-dom';
import { ArrowRight, Maximize2 } from 'lucide-react';
import type { Juice } from '@/data/juices';
import { BRAND } from '@/data/brand';
import { FssaiVegMark } from '@/components/FssaiVegMark/FssaiVegMark';
import { rectFromEvent, type OriginRect } from '@/lib/modalTypes';

interface JuicesPreviewPanelProps {
  juices: Juice[];
  expandedJuiceId: string | null;
  onExpandJuice: (id: string, originRect: OriginRect) => void;
}

export function JuicesPreviewPanel({
  juices,
  expandedJuiceId,
  onExpandJuice,
}: JuicesPreviewPanelProps) {
  return (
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
          {juices.map((juice) => {
            const isOpen = expandedJuiceId === juice.id;
            return (
              <li key={juice.id}>
                <button
                  type="button"
                  onClick={(event) => onExpandJuice(juice.id, rectFromEvent(event))}
                  aria-label={`Expand ${juice.name} drink details`}
                  className={`group flex w-full items-center gap-3.5 rounded-2xl bg-[#0E4785]/60 border border-[#F7F8E9]/16 p-2.5 pr-4 text-left transition-[transform,background-color,border-color] duration-200 hover:-translate-y-0.5 hover:bg-[#0E4785] hover:border-[#F7F8E9]/38 cursor-pointer ${
                    isOpen ? 'opacity-45 pointer-events-none' : ''
                  }`}
                >
                  <div className="h-14 w-16 shrink-0 overflow-hidden rounded-xl">
                    <img
                      src={juice.image}
                      alt={juice.name}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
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
                </button>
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
  );
}
