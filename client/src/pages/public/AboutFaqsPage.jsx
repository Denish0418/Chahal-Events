import { useCallback, useEffect, useMemo, useState } from 'react';
import { Compass, Eye, ArrowUpRight } from 'lucide-react';
import api, { getApiErrorMessage } from '../../api/axios';
import {
  Button,
  FAQAccordion,
  SectionHeading,
  SkeletonBlock,
  ErrorBanner,
} from '../../components/ui';

export default function AboutFaqsPage() {
  const [aboutData, setAboutData] = useState(null);
  const [faqData, setFaqData] = useState({ categories: ['All'], items: [] });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  const fetchContent = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const [aboutRes, faqsRes] = await Promise.all([
        api.get('/public/content/about'),
        api.get('/public/content/faqs'),
      ]);

      setAboutData(aboutRes.data?.data?.content || null);

      const rawFaqs = faqsRes.data?.data?.content;
      if (Array.isArray(rawFaqs)) {
        const inferredCategories = [
          'All',
          ...new Set(rawFaqs.map((f) => f.category).filter(Boolean)),
        ];
        setFaqData({ categories: inferredCategories, items: rawFaqs });
      } else if (rawFaqs && typeof rawFaqs === 'object') {
        setFaqData({
          categories:
            Array.isArray(rawFaqs.categories) && rawFaqs.categories.length > 0
              ? rawFaqs.categories
              : ['All', 'Booking', 'Pricing', 'Execution'],
          items: Array.isArray(rawFaqs.items) ? rawFaqs.items : [],
        });
      }
    } catch (err) {
      setError(getApiErrorMessage(err, 'Failed to load About & FAQs content.'));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchContent();
  }, [fetchContent]);

  const filteredFaqs = useMemo(() => {
    if (activeCategory === 'All') return faqData.items;
    return faqData.items.filter((faq) => faq.category === activeCategory);
  }, [activeCategory, faqData.items]);

  if (loading) {
    return (
      <div className="mx-auto w-full max-w-7xl space-y-12 px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-7">
            <SkeletonBlock className="h-5 w-28" />
            <SkeletonBlock className="h-12 w-full" />
            <SkeletonBlock className="h-12 w-4/5" />
            <SkeletonBlock className="h-24 w-full" />
            <SkeletonBlock className="h-20 w-full" />
          </div>
          <SkeletonBlock className="aspect-[4/3] w-full rounded-3xl lg:col-span-5" />
        </div>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <SkeletonBlock className="h-52 w-full rounded-3xl" />
          <SkeletonBlock className="h-52 w-full rounded-3xl" />
        </div>
        <div className="mx-auto max-w-4xl space-y-3">
          {Array.from({ length: 4 }).map((_, i) => (
            <SkeletonBlock key={i} className="h-16 w-full rounded-2xl" />
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <section className="mx-auto w-full max-w-4xl flex-1 px-4 py-20 sm:px-6 lg:px-8">
        <ErrorBanner title="Unable to Load Content" message={error} onRetry={fetchContent} />
      </section>
    );
  }

  return (
    <div className="flex flex-col">
      {/* Brand Story Header */}
      {aboutData && (
        <>
          <section className="relative overflow-hidden border-b border-white/10">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_50%_0%,rgba(212,175,55,0.14),transparent_70%)]"
            />
            <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-22 lg:px-8">
              <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
                <div className="lg:col-span-7">
                  <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.22em] text-[#D4AF37] uppercase">
                    <span className="h-px w-6 bg-[#D4AF37]/60" />
                    {aboutData.eyebrow || 'Our Story'}
                  </span>
                  <h1 className="font-display mt-4 text-4xl font-semibold leading-tight text-[#F8FAFC] sm:text-5xl">
                    {aboutData.headline}
                  </h1>
                  <div className="mt-6 space-y-4 text-base leading-relaxed text-[#94A3B8]">
                    {(aboutData.story || []).map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-5">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-white/10 bg-[#131720] shadow-2xl shadow-black/60">
                    <img
                      src="/images/hero-decor.jpg"
                      alt="Chahal Events bespoke floral and stage styling"
                      className="h-full w-full object-cover"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#0B0D12]/65 via-transparent to-transparent"
                    />
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Mission & Vision Split Cards */}
          <section className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {aboutData.mission && (
                <div className="glass-panel-hover rounded-3xl p-8 sm:p-10">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#D4AF37]/35 bg-[#D4AF37]/10 text-[#E5C76B]">
                    <Compass className="h-5.5 w-5.5" />
                  </span>
                  <h2 className="font-display mt-5 text-3xl font-semibold text-[#F8FAFC]">
                    {aboutData.mission.title}
                  </h2>
                  <p className="mt-3 text-base leading-relaxed text-[#94A3B8]">
                    {aboutData.mission.description}
                  </p>
                </div>
              )}

              {aboutData.vision && (
                <div className="glass-panel-hover rounded-3xl p-8 sm:p-10">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#D4AF37]/35 bg-[#D4AF37]/10 text-[#E5C76B]">
                    <Eye className="h-5.5 w-5.5" />
                  </span>
                  <h2 className="font-display mt-5 text-3xl font-semibold text-[#F8FAFC]">
                    {aboutData.vision.title}
                  </h2>
                  <p className="mt-3 text-base leading-relaxed text-[#94A3B8]">
                    {aboutData.vision.description}
                  </p>
                </div>
              )}
            </div>

            {Array.isArray(aboutData.metrics) && aboutData.metrics.length > 0 && (
              <div className="glass-panel mt-10 grid grid-cols-2 gap-6 rounded-3xl p-8 lg:grid-cols-4">
                {aboutData.metrics.map((metric) => (
                  <div key={metric.label} className="flex flex-col items-center text-center">
                    <span className="font-display text-3xl font-semibold gold-gradient-text sm:text-4xl">
                      {metric.value}
                    </span>
                    <span className="mt-1.5 text-xs font-medium tracking-wider text-[#94A3B8] uppercase">
                      {metric.label}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </section>
        </>
      )}

      {/* Categorized FAQ Accordion */}
      <section className="border-t border-white/10 bg-[#0D1017]/80">
        <div className="mx-auto max-w-4xl px-4 py-20 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Common Questions"
            title="Frequently Asked Questions"
            subtitle="Everything you need to know about booking, pricing transparency, and event execution."
          />

          {/* Category Tabs */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-2.5">
            {faqData.categories.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-full px-5 py-2 text-xs font-semibold transition-all duration-200 cursor-pointer ${
                    isActive
                      ? 'bg-[#D4AF37] text-[#0B0D12] shadow-md shadow-[#D4AF37]/20'
                      : 'border border-white/10 bg-white/[0.04] text-[#CBD5E1] hover:border-[#D4AF37]/40 hover:text-[#F8FAFC]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="mt-10">
            {filteredFaqs.length > 0 ? (
              <FAQAccordion key={activeCategory} items={filteredFaqs} />
            ) : (
              <div className="glass-panel rounded-2xl p-8 text-center text-sm text-[#94A3B8]">
                No FAQs available in this category yet.
              </div>
            )}
          </div>

          <div className="glass-panel mt-14 flex flex-col items-center justify-between gap-5 rounded-3xl p-8 text-center sm:flex-row sm:text-left">
            <div>
              <h3 className="font-display text-2xl font-semibold text-[#F8FAFC]">
                Still Have a Question?
              </h3>
              <p className="mt-1 text-sm text-[#94A3B8]">
                Reach out directly or share your event details for a personal consultation.
              </p>
            </div>
            <div className="flex flex-wrap justify-center gap-3">
              <Button to="/contact" variant="secondary" size="md">
                Contact Us
              </Button>
              <Button to="/enquiry" variant="primary" size="md">
                Enquire Now
                <ArrowUpRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
