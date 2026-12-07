import { ArrowUpRight, MessageCircle } from 'lucide-react';
import type { SignatureTreat } from '@/data/desserts';
import { BRAND, buildWhatsAppUrl } from '@/data/brand';
import { FssaiVegMark } from '@/components/FssaiVegMark/FssaiVegMark';

interface SignatureTreatCardProps {
  treat: SignatureTreat;
}

export function SignatureTreatCard({ treat }: SignatureTreatCardProps) {
  const whatsappUrl = buildWhatsAppUrl(
    `Hi ${BRAND.name}, I'd like to inquire about ordering Signature Treat: ${treat.name} (${BRAND.currencySymbol}${treat.priceInr}).`
  );

  return (
    <article className="flex flex-col justify-between rounded-[1.5rem] border border-[#351C14]/14 bg-[#F7F8E9] p-5 transition-shadow duration-200 hover:shadow-[0_12px_28px_rgba(53,28,20,0.08)]">
      <div>
        <div className="aspect-[4/3] w-full overflow-hidden rounded-[1.1rem] bg-[#351C14]/8 border border-[#351C14]/10">
          <img
            src={treat.image}
            alt={treat.name}
            loading="lazy"
            className="h-full w-full object-cover"
          />
        </div>

        <div className="mt-4 flex items-start justify-between gap-3">
          <div>
            <h3 className="font-display-anton text-[1.85rem] leading-[0.9] text-[#351C14]">
              {treat.name}
            </h3>
            <div className="mt-1.5 flex items-center gap-2">
              <FssaiVegMark size="sm" />
              <span className="text-[11px] font-bold tracking-[0.05em] uppercase text-[#5F4336]">
                Signature Treat
              </span>
            </div>
          </div>
          <span className="font-display-anton text-[1.85rem] leading-none text-[#0E4785] tabular-nums shrink-0">
            {BRAND.currencySymbol}
            {treat.priceInr}
          </span>
        </div>

        <p className="mt-2.5 text-sm leading-relaxed text-[#5F4336]">{treat.description}</p>
        <p className="mt-2 text-xs font-semibold text-[#351C14]/80">{treat.tastingNotes}</p>
      </div>

      <div className="mt-5 pt-4 border-t border-[#351C14]/10">
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#351C14]/24 bg-[#F5F2E6] px-4 py-2.5 text-xs font-bold tracking-[0.04em] uppercase text-[#351C14] transition-colors duration-200 hover:bg-[#351C14] hover:text-[#F7F8E9]"
        >
          <MessageCircle className="h-3.5 w-3.5" />
          <span>Inquire via WhatsApp</span>
          <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
      </div>
    </article>
  );
}
