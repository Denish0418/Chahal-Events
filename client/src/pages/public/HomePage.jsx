import { useCallback, useEffect, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  ArrowUpRight,
  Sparkles,
} from 'lucide-react';
import api, { getApiErrorMessage } from '../../api/axios';
import { IMPACT_STATS, PROCESS_STEPS } from '../../constants/publicConfig';
import {
  Button,
  SectionHeading,
  ServiceCard,
  PortfolioCard,
  HeroSkeleton,
  CardGridSkeleton,
  ErrorBanner,
} from '../../components/ui';

export default function HomePage() {
  const [banners, setBanners] = useState([]);
  const [services, setServices] = useState([]);
  const [portfolio, setPortfolio] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [activeSlide, setActiveSlide] = useState(0);
  const [paused, setPaused] = useState(false);

  const fetchHomeData = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const res = await api.get('/public/home');
      const payload = res.data?.data || {};
      setBanners(Array.isArray(payload.banners) ? payload.banners : []);
      setServices(Array.isArray(payload.services) ? payload.services : []);
      setPortfolio(Array.isArray(payload.portfolio) ? payload.portfolio : []);
      setActiveSlide(0);
    } catch (err) {
      setError(getApiErrorMessage(err, 'Failed to load homepage showcases.'));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchHomeData();
  }, [fetchHomeData]);

  useEffect(() => {
    if (paused || banners.length <= 1) return undefined;
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % banners.length);
    }, 6500);
    return () => clearInterval(timer);
  }, [paused, banners.length]);

  const goPrev = () =>
    setActiveSlide((prev) => (prev - 1 + banners.length) % banners.length);
  const goNext = () => setActiveSlide((prev) => (prev + 1) % banners.length);

  const currentBanner = banners[activeSlide];

  return (
    <div className="flex flex-col">
      {/* Full-Viewport Hero Banner Slider */}
      {loading ? (
        <HeroSkeleton />
      ) : error ? (
        <section className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <ErrorBanner
            title="Unable to Load Showcase"
            message={error}
            onRetry={fetchHomeData}
          />
        </section>
      ) : banners.length > 0 && currentBanner ? (
        <section
          className="relative flex min-h-[calc(100vh-4.5rem)] w-full items-center overflow-hidden bg-[#0B0D12]"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          aria-label="Featured event showcases"
        >
          {banners.map((slide, idx) => {
            const isActive = idx === activeSlide;
            return (
              <div
                key={slide._id || slide.title}
                aria-hidden={!isActive}
                className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                  isActive ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
                }`}
              >
                <img
                  src={slide.imageUrl}
                  alt={slide.title}
                  className={`h-full w-full object-cover transition-transform duration-[7000ms] ease-out ${
                    isActive ? 'scale-105' : 'scale-100'
                  }`}
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-r from-[#0B0D12]/95 via-[#0B0D12]/65 to-[#0B0D12]/30"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#0B0D12] via-transparent to-[#0B0D12]/40"
                />
              </div>
            );
          })}

          {/* Slide Copy */}
          <div className="relative z-20 mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              {currentBanner.eyebrow && (
                <span className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/40 bg-[#0B0D12]/60 px-4 py-1.5 text-xs font-semibold tracking-[0.22em] text-[#E5C76B] uppercase backdrop-blur-md">
                  <Sparkles className="h-3.5 w-3.5" />
                  {currentBanner.eyebrow}
                </span>
              )}

              <h1 className="font-display mt-6 text-4xl font-semibold leading-[1.1] tracking-tight text-[#F8FAFC] sm:text-5xl lg:text-[4rem]">
                {currentBanner.title}
              </h1>

              {currentBanner.subtitle && (
                <p className="mt-5 max-w-xl text-base leading-relaxed text-[#CBD5E1] sm:text-lg">
                  {currentBanner.subtitle}
                </p>
              )}

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <Button to={currentBanner.ctaLink || '/services'} variant="primary" size="lg">
                  {currentBanner.ctaText || 'Explore Services'}
                  <ArrowRight className="h-4.5 w-4.5" />
                </Button>
                <Button
                  to={currentBanner.secondaryCtaLink || '/enquiry'}
                  variant="secondary"
                  size="lg"
                >
                  {currentBanner.secondaryCtaText || 'Enquire Now'}
                  <ArrowUpRight className="h-4.5 w-4.5" />
                </Button>
              </div>
            </div>
          </div>

          {/* Slide Controls */}
          {banners.length > 1 && (
            <div className="absolute inset-x-0 bottom-8 z-20 mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
              <div className="flex items-center gap-2.5" role="tablist" aria-label="Choose slide">
                {banners.map((slide, idx) => {
                  const isActive = idx === activeSlide;
                  return (
                    <button
                      key={slide._id || slide.title}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-label={`Slide ${idx + 1}: ${slide.eyebrow || slide.title}`}
                      onClick={() => setActiveSlide(idx)}
                      className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                        isActive ? 'w-10 bg-[#D4AF37]' : 'w-4 bg-white/30 hover:bg-white/60'
                      }`}
                    />
                  );
                })}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Previous slide"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#0B0D12]/60 text-[#F8FAFC] backdrop-blur-md transition hover:border-[#D4AF37]/60 hover:text-[#E5C76B] cursor-pointer"
                >
                  <ChevronLeft className="h-4.5 w-4.5" />
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Next slide"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#0B0D12]/60 text-[#F8FAFC] backdrop-blur-md transition hover:border-[#D4AF37]/60 hover:text-[#E5C76B] cursor-pointer"
                >
                  <ChevronRight className="h-4.5 w-4.5" />
                </button>
              </div>
            </div>
          )}
        </section>
      ) : (
        <section className="mx-auto flex w-full max-w-4xl flex-col items-center justify-center px-4 py-24 text-center sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/40 bg-[#D4AF37]/10 px-4 py-1.5 text-xs font-semibold tracking-[0.22em] text-[#E5C76B] uppercase">
            <Sparkles className="h-3.5 w-3.5" />
            Chahal Events
          </span>
          <h1 className="font-display mt-5 text-4xl font-semibold text-[#F8FAFC] sm:text-5xl">
            Timeless Celebrations, Crafted to Perfection
          </h1>
          <p className="mt-4 max-w-xl text-base text-[#94A3B8]">
            No active hero banners are published yet. Seed the database or add banners from the
            admin panel.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Button to="/services" variant="primary" size="lg">
              Explore Services
            </Button>
            <Button to="/enquiry" variant="secondary" size="lg">
              Enquire Now
            </Button>
          </div>
        </section>
      )}

      {/* Trust & Impact Stats Strip */}
      <section className="relative z-20 -mt-px border-y border-white/10 bg-[#131720]/70 backdrop-blur-md">
        <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-white/10 px-4 sm:px-6 lg:grid-cols-4 lg:px-8">
          {IMPACT_STATS.map((stat, idx) => (
            <div
              key={stat.label}
              className={`flex flex-col items-center justify-center py-8 text-center sm:py-10 ${
                idx >= 2 ? 'border-t border-white/10 lg:border-t-0' : ''
              } ${idx === 2 ? 'border-l-0 lg:border-l' : ''}`}
            >
              <span className="font-display text-3xl font-semibold gold-gradient-text sm:text-4xl lg:text-5xl">
                {stat.value}
              </span>
              <span className="mt-2 text-xs font-medium tracking-[0.16em] text-[#94A3B8] uppercase">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Services Grid */}
      <section className="mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            align="left"
            eyebrow="Our Expertise"
            title="Curated Services for Every Grand Occasion"
            subtitle="From full-scale multi-day Indian weddings to architectural corporate summits, we tailor every discipline under one cohesive creative direction."
          />
          <Button to="/services" variant="secondary" size="md" className="shrink-0">
            View All Services
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>

        <div className="mt-12">
          {loading ? (
            <CardGridSkeleton count={6} variant="service" />
          ) : error ? (
            <ErrorBanner title="Services Unavailable" message={error} onRetry={fetchHomeData} />
          ) : services.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {services.map((service) => (
                <ServiceCard key={service._id || service.slug} service={service} />
              ))}
            </div>
          ) : (
            <div className="glass-panel rounded-2xl p-10 text-center text-sm text-[#94A3B8]">
              Featured services will appear here once published in MongoDB.
            </div>
          )}
        </div>
      </section>

      {/* Featured Portfolio Showcase */}
      <section className="border-y border-white/8 bg-[#0D1017]/80">
        <div className="mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              align="left"
              eyebrow="Selected Works"
              title="Signature Celebrations & Productions"
              subtitle="A glimpse into the weddings, summits, floral installations, and evening galas we have brought to life across India."
            />
            <Button to="/portfolio" variant="secondary" size="md" className="shrink-0">
              Explore Portfolio
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>

          <div className="mt-12">
            {loading ? (
              <CardGridSkeleton count={6} variant="portfolio" />
            ) : error ? (
              <ErrorBanner title="Portfolio Unavailable" message={error} onRetry={fetchHomeData} />
            ) : portfolio.length > 0 ? (
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {portfolio.map((item) => (
                  <PortfolioCard key={item._id || item.slug} item={item} />
                ))}
              </div>
            ) : (
              <div className="glass-panel rounded-2xl p-10 text-center text-sm text-[#94A3B8]">
                Featured portfolio showcases will appear here once published in MongoDB.
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 4-Step How We Work Preview Strip */}
      <section className="mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
        <SectionHeading
          eyebrow="Our Process"
          title="How We Bring Your Vision to Life"
          subtitle="A calm, structured four-stage production journey designed so you enjoy every milestone."
        />

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS_STEPS.map((step) => (
            <div
              key={step.number}
              className="glass-panel-hover relative flex flex-col gap-3 rounded-2xl p-6"
            >
              <span className="font-display text-4xl font-semibold text-[#D4AF37]/85">
                {step.number}
              </span>
              <h3 className="font-display text-xl font-semibold text-[#F8FAFC]">{step.title}</h3>
              <p className="text-sm leading-relaxed text-[#94A3B8]">{step.shortDesc}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <Button to="/overview" variant="secondary" size="md">
            See Detailed Workflow
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      </section>

      {/* Bottom Conversion Banner */}
      <section className="mx-auto w-full max-w-7xl px-4 pb-24 sm:px-6 lg:px-8">
        <div className="glass-panel relative overflow-hidden rounded-3xl px-6 py-14 text-center sm:px-12 sm:py-20">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-28 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-[#D4AF37]/15 blur-3xl"
          />
          <div className="relative z-10 mx-auto flex max-w-2xl flex-col items-center gap-5">
            <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.22em] text-[#D4AF37] uppercase">
              <Sparkles className="h-3.5 w-3.5" />
              Let&apos;s Begin
            </span>
            <h2 className="font-display text-3xl font-semibold leading-tight text-[#F8FAFC] sm:text-4xl lg:text-5xl">
              Ready to Design an Unforgettable Celebration?
            </h2>
            <p className="text-sm leading-relaxed text-[#94A3B8] sm:text-base">
              Share your event date, preferred city, and vision. Our senior producers will prepare a
              tailored concept and consultation schedule within 24 hours.
            </p>
            <div className="mt-3 flex flex-wrap items-center justify-center gap-4">
              <Button to="/enquiry" variant="primary" size="lg">
                Start Your Enquiry
                <ArrowUpRight className="h-4.5 w-4.5" />
              </Button>
              <Button to="/contact" variant="secondary" size="lg">
                Contact Our Studio
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
