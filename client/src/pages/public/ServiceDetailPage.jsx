import { useCallback, useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  Sparkles,
  CalendarClock,
} from 'lucide-react';
import api, { getApiErrorMessage } from '../../api/axios';
import {
  Button,
  SectionHeading,
  ServiceCard,
  DetailPageSkeleton,
  ErrorBanner,
} from '../../components/ui';

export default function ServiceDetailPage() {
  const { slug } = useParams();
  const [service, setService] = useState(null);
  const [relatedServices, setRelatedServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [error, setError] = useState('');

  const fetchServiceDetail = useCallback(async () => {
    setLoading(true);
    setNotFound(false);
    setError('');
    try {
      const res = await api.get(`/public/services/${slug}`);
      setService(res.data?.data || null);
      setRelatedServices(Array.isArray(res.data?.related) ? res.data.related : []);
    } catch (err) {
      if (err?.response?.status === 404) {
        setNotFound(true);
      } else {
        setError(getApiErrorMessage(err, 'Failed to load service details.'));
      }
    } finally {
      setLoading(false);
    }
  }, [slug]);

  useEffect(() => {
    fetchServiceDetail();
  }, [fetchServiceDetail]);

  if (loading) {
    return <DetailPageSkeleton />;
  }

  if (error) {
    return (
      <section className="mx-auto w-full max-w-4xl flex-1 px-4 py-20 sm:px-6 lg:px-8">
        <ErrorBanner
          title="Unable to Load Service"
          message={error}
          onRetry={fetchServiceDetail}
        />
      </section>
    );
  }

  if (notFound || !service) {
    return (
      <section className="mx-auto flex w-full max-w-3xl flex-1 flex-col items-center justify-center px-4 py-24 text-center">
        <div className="glass-panel rounded-3xl p-10 sm:p-14">
          <h1 className="font-display text-3xl font-semibold text-[#F8FAFC] sm:text-4xl">
            Service Not Found
          </h1>
          <p className="mt-3 text-sm text-[#94A3B8] sm:text-base">
            We couldn&apos;t find the service you requested. Explore our full catalog of event
            capabilities below.
          </p>
          <Button to="/services" variant="primary" size="md" className="mt-7">
            <ArrowLeft className="h-4 w-4" />
            Back to Services
          </Button>
        </div>
      </section>
    );
  }

  const enquiryUrl = `/enquiry?service=${encodeURIComponent(service.title)}`;

  return (
    <div className="flex flex-col">
      {/* Breadcrumb + Split Hero */}
      <section className="border-b border-white/10">
        <div className="mx-auto max-w-7xl px-4 pb-16 pt-10 sm:px-6 lg:px-8 lg:pb-20">
          <Link
            to="/services"
            className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-[#94A3B8] transition hover:text-[#E5C76B]"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to All Services
          </Link>

          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Hero Image */}
            <div className="lg:col-span-6">
              <div className="relative aspect-[16/11] w-full overflow-hidden rounded-3xl border border-white/10 bg-[#131720] shadow-2xl shadow-black/60">
                <img
                  src={service.image}
                  alt={service.title}
                  className="h-full w-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#0B0D12]/50 via-transparent to-transparent"
                />
              </div>
            </div>

            {/* Hero Copy */}
            <div className="flex flex-col items-start gap-5 lg:col-span-6">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/40 bg-[#D4AF37]/10 px-3.5 py-1 text-xs font-semibold tracking-[0.18em] text-[#E5C76B] uppercase">
                <Sparkles className="h-3.5 w-3.5" />
                {service.category}
              </span>

              <h1 className="font-display text-4xl font-semibold leading-tight text-[#F8FAFC] sm:text-5xl">
                {service.title}
              </h1>

              <p className="text-base leading-relaxed text-[#CBD5E1]">{service.shortDescription}</p>

              <div className="glass-panel flex flex-wrap items-center gap-6 rounded-2xl px-5 py-4">
                <div className="flex flex-col">
                  <span className="text-[10px] font-semibold tracking-[0.18em] text-[#94A3B8] uppercase">
                    Starting Investment
                  </span>
                  <span className="mt-0.5 font-display text-2xl font-semibold text-[#E5C76B]">
                    {service.priceRange}
                  </span>
                </div>
                <span className="hidden h-9 w-px bg-white/10 sm:block" />
                <div className="flex items-center gap-2 text-xs text-[#CBD5E1]">
                  <CalendarClock className="h-4 w-4 text-[#D4AF37]" />
                  Custom proposals within 24 hours
                </div>
              </div>

              <div className="mt-2 flex flex-wrap items-center gap-4">
                <Button to={enquiryUrl} variant="primary" size="lg">
                  Enquire About This Service
                  <ArrowUpRight className="h-4.5 w-4.5" />
                </Button>
                <Button to="/portfolio" variant="secondary" size="lg">
                  View Past Work
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Overview & Deliverables */}
      <section className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-22">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <span className="text-xs font-semibold tracking-[0.22em] text-[#D4AF37] uppercase">
              Overview
            </span>
            <h2 className="font-display mt-3 text-3xl font-semibold text-[#F8FAFC]">
              Tailored Craft &amp; Seamless Production
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#94A3B8]">
              {service.fullDescription}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-[#94A3B8]">
              Every engagement is customized around your guest count, venue architecture, cultural
              nuances, and desired atmosphere. Our senior producers oversee everything from creative
              mockups to final wrap.
            </p>
          </div>

          <div className="lg:col-span-6">
            <div className="glass-panel rounded-3xl p-6 sm:p-8">
              <h3 className="font-display text-2xl font-semibold text-[#F8FAFC]">
                Included Deliverables
              </h3>
              <p className="mt-1.5 text-sm text-[#94A3B8]">
                Core capabilities included when you commission this service:
              </p>

              <ul className="mt-6 space-y-3.5">
                {(service.features || []).map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-3 rounded-xl border border-white/8 bg-[#0B0D12]/45 px-4 py-3 text-sm text-[#E2E8F0]"
                  >
                    <CheckCircle2 className="mt-0.5 h-4.5 w-4.5 shrink-0 text-[#D4AF37]" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Related Services */}
      {relatedServices.length > 0 && (
        <section className="border-t border-white/10 bg-[#0D1017]/80">
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-22">
            <SectionHeading
              align="left"
              eyebrow="Keep Exploring"
              title="Related Event Services"
              subtitle="Many clients pair multiple disciplines for one unified production team."
            />

            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {relatedServices.map((item) => (
                <ServiceCard key={item._id || item.slug} service={item} />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
