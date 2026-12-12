import { Clock, Mail, MapPin, MessageCircle } from 'lucide-react';
import { BRAND, buildMailtoUrl, buildWhatsAppUrl } from '@/data/brand';
import { PageSplitBanner } from '@/components/Layout/PageSplitBanner';
import { ContactInquiryForm } from '@/components/Contact/ContactInquiryForm';

export function ContactPage() {
  const primaryBranch = BRAND.branches[0];

  return (
    <main id="main-content" className="bg-[#F7F8E9] text-[#351C14]">
      <PageSplitBanner
        title="CONTACT & CATERING"
        outlineTitle="DIRECT KITCHEN HANDOFF"
        summary="Reach out directly for store assistance, wedding & corporate Kashta tray catering, or franchise partnerships. Messages prepare a ready WhatsApp & email handoff."
        badgeText="DIRECT INQUIRY · NO LOGIN"
      />

      <section aria-label="Store channels and inquiry form" className="py-12 md:py-16">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Flattened Store & Delivery Channels directory */}
          <aside className="lg:col-span-5 rounded-[1.75rem] border border-[#351C14]/15 bg-[#F5F2E6] p-6 sm:p-8 divide-y divide-[#351C14]/12">
            <div className="pb-5">
              <h2 className="font-display-anton text-[2rem] sm:text-[2.4rem] leading-[0.9] text-[#0E4785]">
                STORE &amp; DELIVERY CHANNELS
              </h2>
              <p className="mt-2 text-xs font-medium text-[#5F4336]">
                Preview store directory — live branch timings and storefronts update at launch.
              </p>
            </div>

            <div className="py-5 space-y-3 text-sm">
              <p className="flex items-start gap-2.5 text-[#351C14]">
                <MapPin className="h-4 w-4 shrink-0 mt-0.5 text-[#1866B7]" />
                <span>
                  <strong className="font-bold">{primaryBranch.title}:</strong> {primaryBranch.address}
                </span>
              </p>
              <p className="flex items-center gap-2.5 text-[#5F4336]">
                <Clock className="h-4 w-4 shrink-0 text-[#1866B7]" />
                <span>{primaryBranch.hours}</span>
              </p>
            </div>

            <div className="py-5 space-y-2.5 text-sm">
              <a
                href={buildWhatsAppUrl(`Hi ${BRAND.name}, I'd like help with a store order or tray catering.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 font-semibold text-[#0E4785] hover:underline"
              >
                <MessageCircle className="h-4 w-4 shrink-0" />
                <span>WhatsApp Kitchen Desk: {BRAND.whatsappDisplay}</span>
              </a>
              <a
                href={buildMailtoUrl('Lyl Laban Inquiry', `Hi ${BRAND.name} team,`)}
                className="flex items-center gap-2.5 font-semibold text-[#351C14] hover:text-[#0E4785] hover:underline"
              >
                <Mail className="h-4 w-4 shrink-0" />
                <span>{BRAND.email}</span>
              </a>
            </div>

            <div className="pt-5">
              <p className="text-xs font-bold tracking-[0.06em] uppercase text-[#5F4336] mb-3">
                Delivery Partner Channels
              </p>
              <ul className="space-y-2 text-xs sm:text-sm">
                {BRAND.deliveryPartners.map((partner) => (
                  <li key={partner.id} className="flex items-center justify-between gap-3 text-[#351C14]">
                    <span className="font-semibold">{partner.label}</span>
                    <span className="text-[#5F4336]">{partner.note}</span>
                  </li>
                ))}
              </ul>
            </div>
          </aside>

          <ContactInquiryForm />
        </div>
      </section>
    </main>
  );
}
