import { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { DESSERT_SERIES, SIGNATURE_TREATS, type DessertSeriesSlug } from '@/data/desserts';
import { BRAND } from '@/data/brand';
import { PageSplitBanner } from '@/components/Layout/PageSplitBanner';
import { DessertSeriesCard } from '@/components/Menu/DessertSeriesCard';
import { SignatureTreatCard } from '@/components/Menu/SignatureTreatCard';

type FilterSlug = 'all' | DessertSeriesSlug | 'signature-treats';

const FILTER_TABS: Array<{ id: FilterSlug; label: string }> = [
  { id: 'all', label: 'All Desserts' },
  { id: 'salankatiya', label: 'Salankatiya' },
  { id: 'louah', label: 'Louah' },
  { id: 'koshari', label: 'Koshari' },
  { id: 'fazea', label: 'Fazea' },
  { id: 'hebba-cake', label: 'Hebba Cake' },
  { id: 'signature-treats', label: 'Signature Treats' },
];

export function DessertsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const rawSeries = searchParams.get('series') as FilterSlug | null;

  const activeFilter: FilterSlug = FILTER_TABS.some((tab) => tab.id === rawSeries)
    ? (rawSeries as FilterSlug)
    : 'all';

  const visibleSeries = useMemo(() => {
    if (activeFilter === 'signature-treats') return [];
    if (activeFilter === 'all') return DESSERT_SERIES;
    return DESSERT_SERIES.filter((series) => series.id === activeFilter);
  }, [activeFilter]);

  const showTreatsSection = activeFilter === 'all' || activeFilter === 'signature-treats';

  const handleSelectFilter = (nextFilter: FilterSlug) => {
    if (nextFilter === 'all') {
      setSearchParams({}, { replace: true });
    } else {
      setSearchParams({ series: nextFilter }, { replace: true });
    }
  };

  return (
    <main id="main-content" className="bg-[#F7F8E9] text-[#351C14]">
      <PageSplitBanner
        title="SIGNATURE DESSERTS"
        outlineTitle="KASHTA & CRUNCH SERIES"
        summary="Browse all five Lyl Laban Dessert Series and four Signature Treats. Switch Flavor Variants inside any card to inspect toppings and start a pre-filled WhatsApp inquiry."
        badgeText={`${BRAND.fssaiPromise} · INR (₹)`}
      />

      {/* Filter tab bar */}
      <section aria-label="Filter dessert catalog" className="border-b border-[#351C14]/12 bg-[#F5F2E6]">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-8 lg:px-12 py-5">
          <div
            role="tablist"
            aria-label="Filter by Dessert Series"
            className="flex flex-wrap items-center gap-2.5"
          >
            {FILTER_TABS.map((tab) => {
              const isSelected = tab.id === activeFilter;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => handleSelectFilter(tab.id)}
                  className={`rounded-full px-5 py-2.5 text-xs sm:text-[13px] font-bold tracking-[0.04em] uppercase transition-colors duration-150 cursor-pointer ${
                    isSelected
                      ? 'bg-[#351C14] text-[#F7F8E9]'
                      : 'bg-[#F7F8E9] text-[#351C14] border border-[#351C14]/18 hover:border-[#1866B7] hover:text-[#0E4785]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Dessert Series Cards */}
      {visibleSeries.length > 0 ? (
        <section aria-label="Dessert Series catalog" className="py-12 md:py-16">
          <div className="mx-auto max-w-[1380px] px-4 sm:px-8 lg:px-12">
            <div
              className={`grid gap-7 ${
                visibleSeries.length === 1
                  ? 'grid-cols-1 max-w-[680px]'
                  : 'grid-cols-1 md:grid-cols-2 xl:grid-cols-3'
              }`}
            >
              {visibleSeries.map((series) => (
                <DessertSeriesCard
                  key={series.id}
                  series={series}
                  highlighted={activeFilter === series.id}
                />
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {/* Signature Treats band */}
      {showTreatsSection ? (
        <section
          aria-labelledby="signature-treats-heading"
          className="bg-[#F5F2E6] border-t border-[#351C14]/12 py-14 md:py-20"
        >
          <div className="mx-auto max-w-[1380px] px-4 sm:px-8 lg:px-12">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-10">
              <h2
                id="signature-treats-heading"
                className="font-display-anton text-[#0E4785] text-[clamp(2.5rem,5vw,4rem)] leading-[0.88]"
              >
                SIGNATURE TREATS
              </h2>
              <p className="text-sm sm:text-base text-[#5F4336] max-w-[46ch]">
                Individual layered classics including Kabsa, Lazy Cat, kunafa Cheese Bomb, and Strawberry Creme De La Creme.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {SIGNATURE_TREATS.map((treat) => (
                <SignatureTreatCard key={treat.id} treat={treat} />
              ))}
            </div>
          </div>
        </section>
      ) : null}
    </main>
  );
}
