import { ArrowUpRight, MessageCircle } from 'lucide-react';
import type { Juice } from '@/data/juices';
import { BRAND, buildWhatsAppUrl } from '@/data/brand';
import { FssaiVegMark } from '@/components/FssaiVegMark/FssaiVegMark';

interface JuiceCardProps {
  juice: Juice;
}

export function JuiceCard({ juice }: JuiceCardProps) {
  const whatsappUrl = buildWhatsAppUrl(
    `Hi ${BRAND.name}, is ${juice.name} (${BRAND.currencySymbol}${juice.priceInr}) available at the store today?`
  );

  return (
    <article className="flex flex-col justify-between rounded-[1.5rem] border border-[#351C14]/14 bg-[#F5F2E6] p-5 transition-shadow duration-200 hover:shadow-[0_12px_28px_rgba(24,102,183,0.12)]">
      <div>
        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[1.1rem] bg-[#1866B7]/10 border border-[#351C14]/10">
          <img
            src={juice.image}
            alt={juice.name}
            loading="lazy"
            className="h-full w-full object-cover"
          />
          <span className="absolute top-3 left-3 rounded-full bg-[#1866B7] px-3 py-1 text-[11px] font-bold tracking-[0.05em] uppercase text-[#F7F8E9]">
            {juice.category}
          </span>
        </div>

        <div className="mt-4 flex items-start justify-between gap-3">
          <div>
            <h2 className="font-display-anton text-[1.9rem] leading-[0.9] text-[#351C14]">
              {juice.name}
            </h2>
            <div className="mt-1.5 flex items-center gap-2">
              <FssaiVegMark size="sm" />
              <span className="text-[11px] font-bold tracking-[0.05em] uppercase text-[#5F4336]">
                Preview Beverage
              </span>
            </div>
          </div>
          <span className="font-display-anton text-[1.9rem] leading-none text-[#0E4785] tabular-nums shrink-0">
            {BRAND.currencySymbol}
            {juice.priceInr}
          </span>
        </div>

        <p className="mt-2.5 text-sm leading-relaxed text-[#5F4336]">{juice.description}</p>
        <p className="mt-2.5 inline-block rounded-lg bg-[#F7F8E9] border border-[#351C14]/10 px-3 py-1 text-xs font-semibold text-[#351C14]">
          {juice.highlightNote}
        </p>
      </div>

      <div className="mt-5 pt-4 border-t border-[#351C14]/10">
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#1866B7] px-4 py-2.5 text-xs font-bold tracking-[0.04em] uppercase text-[#F7F8E9] transition-colors duration-200 hover:bg-[#351C14]"
        >
          <MessageCircle className="h-3.5 w-3.5" />
          <span>Ask Store Availability</span>
          <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
      </div>
    </article>
  );
}
