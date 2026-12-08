import { Link } from 'react-router-dom';
import { ArrowRight, Check, MapPin, ShieldCheck, Sparkles } from 'lucide-react';
import { BRAND } from '@/data/brand';
import { PageSplitBanner } from '@/components/Layout/PageSplitBanner';
import { FssaiVegMark } from '@/components/FssaiVegMark/FssaiVegMark';
import { assetUrl } from '@/lib/assetUrl';

const KITCHEN_STANDARDS = [
  {
    numeral: '01',
    title: 'REAL KASHTA DAIRY BASE',
    detail:
      'We build every Salankatiya, Louah, and Koshari bowl on slow-reduced clotted Kashta milk cream rather than foamy whip substitutes.',
  },
  {
    numeral: '02',
    title: '100% VEGETARIAN & EGGLESS',
    detail:
      'Every milk-soaked sponge tray, pudding layer, and hazelnut cocoa waterfall in our kitchen adheres strictly to India’s FSSAI green vegetarian standard.',
  },
  {
    numeral: '03',
    title: 'CHILLED BASE, CRISP CROWN',
    detail:
      'Cold cream meets toasted kunafa shreds, caramelized Lotus biscuits, roasted Sicilian pistachios, and warm chocolate swirls right before handoff.',
  },
];

export function AboutPage() {
  const primaryBranch = BRAND.branches[0];

  return (
    <main id="main-content" className="bg-[#F7F8E9] text-[#351C14]">
      <PageSplitBanner
        title="CAIRO KASHTA RITUAL"
        outlineTitle="EGG-FREE FOR INDIA"
        summary="Lyl Laban celebrates Egypt’s beloved late-night dessert culture—generous milk cream bowls layered with crisp kunafa, nut pralines, and chilled sponges."
        badgeText={BRAND.fssaiPromise}
      />

      {/* Editorial heritage block */}
      <section aria-labelledby="heritage-heading" className="py-14 md:py-20">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <h2
              id="heritage-heading"
              className="font-display-anton text-[#0E4785] text-[clamp(2.5rem,5vw,4.25rem)] leading-[0.88]"
            >
              WHAT MAKES KASHTA UNFORGETTABLE
            </h2>
            <p className="text-base leading-relaxed text-[#5F4336]">
              Across Egypt’s iconic dessert bars, dessert doesn’t end the evening—it anchors it. At Lyl Laban, whole milk is gently reduced into thick, cool Kashta cream that coats the spoon cleanly without artificial lightness.
            </p>
            <p className="text-base leading-relaxed text-[#5F4336]">
              Paired with roasted green pistachios, toasted kunafa butter threads, spiced Lotus Biscoff, fresh ruby strawberries, and silky Belgian cocoa, each tub balances cool richness with crisp texture.
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <Link
                to="/desserts"
                className="btn-liquid [--btn-liquid-bg:#351C14] [--btn-liquid-ink:#F7F8E9] inline-flex items-center gap-2 rounded-full bg-[#1866B7] px-6 py-3 text-xs sm:text-sm font-bold tracking-[0.04em] uppercase text-[#F7F8E9]"
              >
                <span>EXPLORE THE MENU</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/contact"
                className="btn-liquid [--btn-liquid-bg:#351C14] [--btn-liquid-ink:#F7F8E9] inline-flex items-center gap-2 rounded-full border border-[#351C14]/25 px-6 py-3 text-xs sm:text-sm font-bold tracking-[0.04em] uppercase text-[#351C14] hover:border-[#351C14]"
              >
                <span>PLAN EVENTS &amp; CATERING</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="aspect-[4/3] overflow-hidden rounded-[1.75rem] border border-[#351C14]/14 bg-[#F5F2E6]">
              <img
                src={assetUrl('assets/story/story-kashta.webp')}
                alt="Fresh Egyptian Kashta clotted cream being spooned alongside roasted pistachios"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Deep Cocoa Three Kitchen Pillars */}
      <section aria-labelledby="pillars-heading" className="bg-[#351C14] text-[#F7F8E9] py-16 md:py-22">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5">
            <div className="aspect-[4/3] overflow-hidden rounded-[1.75rem] border border-[#F7F8E9]/16">
              <img
                src={assetUrl('assets/story/story-daily.webp')}
                alt="Chilled dairy carafe and fresh toppings prepared daily in the Lyl Laban vegetarian kitchen"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="mt-5 flex items-center gap-3 rounded-2xl bg-[#26130D] border border-[#F7F8E9]/14 px-5 py-4">
              <FssaiVegMark size="md" />
              <div>
                <p className="text-xs font-bold tracking-[0.05em] uppercase text-[#F7F8E9]">
                  {BRAND.fssaiPromise}
                </p>
                <p className="text-xs text-[#F7F8E9]/76">
                  Prepared eggless without gelatin or synthetic whipped grease.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <h2
              id="pillars-heading"
              className="font-display-anton text-[clamp(2.5rem,5vw,4.25rem)] leading-[0.88] text-[#F7F8E9]"
            >
              OUR THREE KITCHEN PROMISES
            </h2>

            <div className="divide-y divide-[#F7F8E9]/16 border-t border-b border-[#F7F8E9]/16">
              {KITCHEN_STANDARDS.map((pillar) => (
                <article key={pillar.numeral} className="py-5 first:pt-4 last:pb-4">
                  <h3 className="font-display-anton text-2xl sm:text-[1.75rem] leading-none text-[#F7F8E9]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm sm:text-[15px] leading-relaxed text-[#F7F8E9]/84 max-w-[56ch]">
                    {pillar.detail}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Flagship / Branch Configurable Placeholder Strip */}
      <section aria-labelledby="branch-config-heading" className="py-14 md:py-18 bg-[#F5F2E6]">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-8 lg:px-12">
          <div className="rounded-[1.75rem] border border-[#351C14]/14 bg-[#F7F8E9] p-6 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="space-y-3 max-w-[60ch]">
              <h2
                id="branch-config-heading"
                className="font-display-anton text-[clamp(2rem,4vw,3.2rem)] leading-[0.9] text-[#0E4785]"
              >
                FLAGSHIP KITCHEN DETAILS
              </h2>
              <p className="flex items-start gap-2.5 text-sm sm:text-base text-[#351C14]">
                <MapPin className="h-5 w-5 shrink-0 mt-0.5 text-[#1866B7]" />
                <span>
                  <strong>{primaryBranch.title}:</strong> {primaryBranch.address} ·{' '}
                  <span className="tabular-nums">{primaryBranch.hours}</span>
                </span>
              </p>
              <div className="flex flex-wrap gap-4 pt-1 text-xs font-semibold text-[#5F4336]">
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="h-4 w-4 text-[#15803D]" />
                  <span>{primaryBranch.statusLabel}</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Sparkles className="h-4 w-4 text-[#1866B7]" />
                  <span>Preview kitchen showcase</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Check className="h-4 w-4 text-[#1866B7]" />
                  <span>Direct WhatsApp &amp; delivery storefront inquiries open</span>
                </span>
              </div>
            </div>

            <Link
              to="/contact"
              className="btn-liquid [--btn-liquid-bg:#1866B7] [--btn-liquid-ink:#F7F8E9] inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#351C14] px-7 py-3.5 text-xs sm:text-sm font-bold tracking-[0.04em] uppercase text-[#F7F8E9]"
            >
              <span>OPEN CONTACT DESK</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
