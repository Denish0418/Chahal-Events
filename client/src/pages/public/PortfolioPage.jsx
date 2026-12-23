import { useCallback, useEffect, useState } from 'react';
import { Search, SlidersHorizontal, ArrowUpRight } from 'lucide-react';
import api, { getApiErrorMessage } from '../../api/axios';
import { PORTFOLIO_EVENT_TYPES } from '../../constants/publicConfig';
import {
  Button,
  PortfolioCard,
  CardGridSkeleton,
  ErrorBanner,
} from '../../components/ui';

export default function PortfolioPage() {
  const [selectedType, setSelectedType] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedSearch(searchQuery.trim()), 250);
    return () => clearTimeout(timer);
  }, [searchQuery]);

  const fetchPortfolio = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const params = {};
      if (selectedType !== 'All') params.eventType = selectedType;
      if (debouncedSearch) params.search = debouncedSearch;

      const res = await api.get('/public/portfolio', { params });
      setItems(Array.isArray(res.data?.data) ? res.data.data : []);
    } catch (err) {
      setError(getApiErrorMessage(err, 'Failed to load portfolio showcase.'));
    } finally {
      setLoading(false);
    }
  }, [selectedType, debouncedSearch]);

  useEffect(() => {
    fetchPortfolio();
  }, [fetchPortfolio]);

  const resetFilters = () => {
    setSelectedType('All');
    setSearchQuery('');
  };

  return (
    <div className="flex flex-col">
      {/* Header Banner */}
      <section className="relative overflow-hidden border-b border-white/10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_50%_0%,rgba(212,175,55,0.14),transparent_70%)]"
        />
        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-22 lg:px-8">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.22em] text-[#D4AF37] uppercase">
              <span className="h-px w-6 bg-[#D4AF37]/60" />
              Our Archive
            </span>
            <h1 className="font-display mt-4 text-4xl font-semibold tracking-tight text-[#F8FAFC] sm:text-5xl">
              Portfolio &amp; Signature Events
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#94A3B8]">
              Step inside our curated showcase of royal weddings, destination celebrations,
              corporate summits, floral architecture, and intimate rooftop soirées.
            </p>
          </div>
        </div>
      </section>

      {/* Filters & Search */}
      <section className="mx-auto w-full max-w-7xl px-4 pt-10 sm:px-6 lg:px-8">
        <div className="glass-panel flex flex-col gap-5 rounded-2xl p-4 sm:p-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar lg:pb-0">
            <SlidersHorizontal className="mr-1 h-4 w-4 shrink-0 text-[#D4AF37]" />
            {PORTFOLIO_EVENT_TYPES.map((type) => {
              const isActive = selectedType === type;
              return (
                <button
                  key={type}
                  type="button"
                  onClick={() => setSelectedType(type)}
                  className={`shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition-all duration-200 cursor-pointer ${
                    isActive
                      ? 'bg-[#D4AF37] text-[#0B0D12] shadow-md shadow-[#D4AF37]/20'
                      : 'border border-white/10 bg-white/[0.04] text-[#CBD5E1] hover:border-[#D4AF37]/40 hover:text-[#F8FAFC]'
                  }`}
                >
                  {type}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-72">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#94A3B8]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by city, event, client..."
              aria-label="Search portfolio"
              className="w-full rounded-xl border border-white/10 bg-[#0B0D12]/70 py-2.5 pl-10 pr-4 text-sm text-[#F8FAFC] placeholder-[#64748B] outline-none transition focus:border-[#D4AF37]/60 focus:ring-2 focus:ring-[#D4AF37]/15"
            />
          </div>
        </div>
      </section>

      {/* Portfolio Grid */}
      <section className="mx-auto w-full max-w-7xl px-4 py-12 pb-24 sm:px-6 lg:px-8">
        {loading ? (
          <CardGridSkeleton count={6} variant="portfolio" />
        ) : error ? (
          <ErrorBanner title="Unable to Load Portfolio" message={error} onRetry={fetchPortfolio} />
        ) : items.length > 0 ? (
          <>
            <p className="mb-6 text-xs font-medium tracking-wider text-[#94A3B8] uppercase">
              Showing {items.length} {items.length === 1 ? 'project' : 'projects'}
              {selectedType !== 'All' ? ` in ${selectedType}` : ''}
            </p>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {items.map((item, idx) => (
                <PortfolioCard
                  key={item._id || item.slug}
                  item={item}
                  className={
                    idx === 0 && items.length >= 4
                      ? 'sm:col-span-2 lg:col-span-2 aspect-[16/9]'
                      : ''
                  }
                />
              ))}
            </div>
          </>
        ) : (
          <div className="glass-panel flex flex-col items-center justify-center rounded-3xl px-6 py-20 text-center">
            <span className="flex h-14 w-14 items-center justify-center rounded-full border border-[#D4AF37]/30 bg-[#D4AF37]/10 text-[#E5C76B]">
              <Search className="h-6 w-6" />
            </span>
            <h3 className="font-display mt-5 text-2xl font-semibold text-[#F8FAFC]">
              No matching events found
            </h3>
            <p className="mt-2 max-w-md text-sm text-[#94A3B8]">
              Try searching for a different city or event category to explore our showcase.
            </p>
            <Button onClick={resetFilters} variant="secondary" size="md" className="mt-6">
              Show All Events
            </Button>
          </div>
        )}

        {/* Bottom CTA */}
        <div className="glass-panel mt-16 flex flex-col items-start justify-between gap-6 rounded-3xl p-8 sm:flex-row sm:items-center sm:p-10">
          <div>
            <h2 className="font-display text-2xl font-semibold text-[#F8FAFC] sm:text-3xl">
              Envisioning Something Extraordinary?
            </h2>
            <p className="mt-2 max-w-xl text-sm text-[#94A3B8]">
              Let&apos;s bring your celebration to life with bespoke design and effortless production.
            </p>
          </div>
          <Button to="/enquiry" variant="primary" size="lg" className="shrink-0">
            Plan Your Event
            <ArrowUpRight className="h-4.5 w-4.5" />
          </Button>
        </div>
      </section>
    </div>
  );
}
