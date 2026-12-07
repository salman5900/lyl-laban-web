import { useMemo, useState } from 'react';
import { Info } from 'lucide-react';
import { LayoutGroup } from 'framer-motion';
import { JUICES_MENU, JUICE_CATEGORIES } from '@/data/juices';
import { BRAND } from '@/data/brand';
import { PageSplitBanner } from '@/components/Layout/PageSplitBanner';
import { JuiceCard } from '@/components/Menu/JuiceCard';
import { ExpandedCardModal, type ExpandedMenuItem } from '@/components/Menu/ExpandedCardModal';

export function JuicesPage() {
  const [selectedCategory, setSelectedCategory] = useState<(typeof JUICE_CATEGORIES)[number]>('All');
  const [expandedJuiceId, setExpandedJuiceId] = useState<string | null>(null);

  const filteredJuices = useMemo(() => {
    if (selectedCategory === 'All') return JUICES_MENU;
    return JUICES_MENU.filter((juice) => juice.category === selectedCategory);
  }, [selectedCategory]);

  const expandedItem: ExpandedMenuItem | null = useMemo(() => {
    if (!expandedJuiceId) return null;
    const found = JUICES_MENU.find((j) => j.id === expandedJuiceId);
    if (!found) return null;
    return {
      kind: 'juice',
      layoutId: `juice-card-${found.id}`,
      juice: found,
    };
  }, [expandedJuiceId]);

  return (
    <main id="main-content" className="bg-[#F7F8E9] text-[#351C14]">
      <PageSplitBanner
        title="JUICES & SHAKES"
        outlineTitle="CHILLED DAIRY & FRUIT POURS"
        summary="Explore our curated beverage bar designed around Lyl Laban flavors—roasted green pistachio, ripe Alphonso mango, honeyed avocado, and cold Belgian cocoa. Click any drink to view full details."
        badgeText="PREVIEW MENU · 100% VEG"
      />

      <section aria-label="Beverage filters" className="border-b border-[#351C14]/12 bg-[#F5F2E6]">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-8 lg:px-12 py-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label="Filter juices by style"
            className="flex flex-wrap items-center gap-2.5"
          >
            {JUICE_CATEGORIES.map((category) => {
              const isSelected = category === selectedCategory;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => {
                    setExpandedJuiceId(null);
                    setSelectedCategory(category);
                  }}
                  className={`rounded-full px-5 py-2.5 text-xs sm:text-[13px] font-bold tracking-[0.04em] uppercase cursor-pointer ${
                    isSelected
                      ? 'bg-[#1866B7] text-[#F7F8E9]'
                      : 'btn-liquid [--btn-liquid-bg:#1866B7] [--btn-liquid-ink:#F7F8E9] bg-[#F7F8E9] text-[#351C14] border border-[#351C14]/18 hover:border-[#1866B7]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <p className="inline-flex items-center gap-2 rounded-full bg-[#F7F8E9] border border-[#351C14]/14 px-4 py-2 text-xs font-medium text-[#5F4336]">
            <Info className="h-4 w-4 shrink-0 text-[#0E4785]" />
            <span>
              Preview Beverage Bar — drinks &amp; INR ({BRAND.currencySymbol}) pricing vary by daily store batch.
            </span>
          </p>
        </div>
      </section>

      <LayoutGroup id="juices-catalog">
        <section aria-label="Juices catalog" className="py-12 md:py-16">
          <div className="mx-auto max-w-[1380px] px-4 sm:px-8 lg:px-12">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {filteredJuices.map((juice) => (
                <JuiceCard
                  key={juice.id}
                  juice={juice}
                  onExpand={() => setExpandedJuiceId(juice.id)}
                  isExpanded={expandedJuiceId === juice.id}
                />
              ))}
            </div>
          </div>
        </section>

        <ExpandedCardModal
          item={expandedItem}
          onClose={() => setExpandedJuiceId(null)}
        />
      </LayoutGroup>
    </main>
  );
}
