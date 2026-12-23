import { useCallback, useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowUpRight,
  Calendar,
  MapPin,
  Users,
  Tag,
  UserCheck,
  CheckCircle2,
  Maximize2,
} from 'lucide-react';
import api, { getApiErrorMessage } from '../../api/axios';
import {
  Button,
  LightboxModal,
  PortfolioCard,
  SectionHeading,
  DetailPageSkeleton,
  ErrorBanner,
} from '../../components/ui';

function normalizeGallery(images = [], title = '') {
  return images.map((img, idx) =>
    typeof img === 'string'
      ? { url: img, caption: `${title} — Photo ${idx + 1}` }
      : { url: img.url, caption: img.caption || `${title} — Photo ${idx + 1}` }
  );
}

function formatEventDate(item) {
  if (item.displayDate) return item.displayDate;
  if (!item.date) return '—';
  try {
    return new Date(item.date).toLocaleDateString('en-IN', {
      month: 'long',
      year: 'numeric',
    });
  } catch {
    return '—';
  }
}

export default function PortfolioDetailPage() {
  const { slug } = useParams();
  const [item, setItem] = useState(null);
  const [related, setRelated] = useState([]);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [error, setError] = useState('');
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const fetchPortfolioDetail = useCallback(async () => {
    setLoading(true);
    setNotFound(false);
    setError('');
    try {
      const res = await api.get(`/public/portfolio/${slug}`);
      setItem(res.data?.data || null);
      setRelated(Array.isArray(res.data?.related) ? res.data.related : []);
    } catch (err) {
      if (err?.response?.status === 404) {
        setNotFound(true);
      } else {
        setError(getApiErrorMessage(err, 'Failed to load event case study.'));
      }
    } finally {
      setLoading(false);
    }
  }, [slug]);

  useEffect(() => {
    fetchPortfolioDetail();
  }, [fetchPortfolioDetail]);

  if (loading) {
    return <DetailPageSkeleton />;
  }

  if (error) {
    return (
      <section className="mx-auto w-full max-w-4xl flex-1 px-4 py-20 sm:px-6 lg:px-8">
        <ErrorBanner
          title="Unable to Load Case Study"
          message={error}
          onRetry={fetchPortfolioDetail}
        />
      </section>
    );
  }

  if (notFound || !item) {
    return (
      <section className="mx-auto flex w-full max-w-3xl flex-1 flex-col items-center justify-center px-4 py-24 text-center">
        <div className="glass-panel rounded-3xl p-10 sm:p-14">
          <h1 className="font-display text-3xl font-semibold text-[#F8FAFC] sm:text-4xl">
            Event Case Study Not Found
          </h1>
          <p className="mt-3 text-sm text-[#94A3B8] sm:text-base">
            This portfolio showcase could not be found. Browse our latest curated celebrations.
          </p>
          <Button to="/portfolio" variant="primary" size="md" className="mt-7">
            <ArrowLeft className="h-4 w-4" />
            Back to Portfolio
          </Button>
        </div>
      </section>
    );
  }

  const gallery = normalizeGallery(item.images || [], item.title);
  const coverImage = item.coverImage || gallery[0]?.url || '';
  const dateLabel = formatEventDate(item);

  const metadata = [
    { icon: UserCheck, label: 'Client', value: item.clientName || 'Private Client' },
    { icon: Tag, label: 'Event Type', value: item.eventType },
    { icon: MapPin, label: 'Location', value: item.location || 'India' },
    { icon: Calendar, label: 'Date', value: dateLabel },
  ];

  return (
    <div className="flex flex-col">
      {/* Hero Cover */}
      <section className="relative flex min-h-[58vh] w-full items-end overflow-hidden border-b border-white/10">
        {coverImage && (
          <img
            src={coverImage}
            alt={item.title}
            className="absolute inset-0 h-full w-full object-cover"
          />
        )}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0B0D12] via-[#0B0D12]/55 to-[#0B0D12]/30"
        />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-12 pt-20 sm:px-6 lg:px-8">
          <Link
            to="/portfolio"
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-[#0B0D12]/60 px-4 py-1.5 text-xs font-medium text-[#F8FAFC] backdrop-blur-md transition hover:border-[#D4AF37]/60 hover:text-[#E5C76B]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Portfolio
          </Link>

          <h1 className="font-display max-w-4xl text-4xl font-semibold leading-tight text-[#F8FAFC] sm:text-5xl lg:text-6xl">
            {item.title}
          </h1>

          {/* Event Metadata Bar */}
          <div className="glass-panel mt-8 grid grid-cols-2 gap-4 rounded-2xl p-5 sm:grid-cols-4 sm:gap-6">
            {metadata.map((meta) => {
              const Icon = meta.icon;
              return (
                <div key={meta.label} className="flex items-start gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#D4AF37]/30 bg-[#D4AF37]/10 text-[#E5C76B]">
                    <Icon className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[10px] font-semibold tracking-[0.16em] text-[#94A3B8] uppercase">
                      {meta.label}
                    </p>
                    <p className="truncate text-sm font-semibold text-[#F8FAFC]">{meta.value}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Story & Highlights */}
      <section className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-22">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="text-xs font-semibold tracking-[0.22em] text-[#D4AF37] uppercase">
              The Story
            </span>
            <h2 className="font-display mt-3 text-3xl font-semibold text-[#F8FAFC]">
              Event Overview
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#CBD5E1]">{item.description}</p>
            {item.guestCount && (
              <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-xs font-medium text-[#CBD5E1]">
                <Users className="h-4 w-4 text-[#D4AF37]" />
                Attendance: {item.guestCount}
              </div>
            )}
          </div>

          {Array.isArray(item.highlights) && item.highlights.length > 0 && (
            <div className="lg:col-span-5">
              <div className="glass-panel rounded-3xl p-6 sm:p-8">
                <h3 className="font-display text-2xl font-semibold text-[#F8FAFC]">
                  Production Highlights
                </h3>
                <ul className="mt-5 space-y-3.5">
                  {item.highlights.map((highlight) => (
                    <li key={highlight} className="flex items-start gap-3 text-sm text-[#CBD5E1]">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Interactive Image Gallery */}
      {gallery.length > 0 && (
        <section className="mx-auto w-full max-w-7xl px-4 pb-16 sm:px-6 lg:px-8 lg:pb-20">
          <div className="mb-8 flex flex-col items-start justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-semibold tracking-[0.22em] text-[#D4AF37] uppercase">
                Gallery
              </span>
              <h2 className="font-display mt-2 text-3xl font-semibold text-[#F8FAFC]">
                Curated Visual Moments
              </h2>
            </div>
            <p className="text-xs text-[#94A3B8]">
              Click any photograph to open fullscreen preview
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {gallery.map((img, idx) => (
              <button
                key={`${img.url}-${idx}`}
                type="button"
                onClick={() => setLightboxIndex(idx)}
                className={`group relative overflow-hidden rounded-2xl border border-white/10 bg-[#131720] text-left transition-all duration-300 hover:border-[#D4AF37]/50 cursor-pointer ${
                  idx === 0 ? 'sm:col-span-2 aspect-[16/9]' : 'aspect-[4/3]'
                }`}
              >
                <img
                  src={img.url}
                  alt={img.caption}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#0B0D12]/85 via-transparent to-transparent opacity-80 transition-opacity group-hover:opacity-100"
                />
                <span className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-[#0B0D12]/65 text-[#F8FAFC] opacity-0 backdrop-blur-md transition-all duration-200 group-hover:opacity-100">
                  <Maximize2 className="h-4 w-4" />
                </span>
                <p className="absolute inset-x-4 bottom-4 text-xs font-medium text-[#F8FAFC] sm:text-sm">
                  {img.caption}
                </p>
              </button>
            ))}
          </div>
        </section>
      )}

      {/* Plan a Similar Event CTA */}
      <section className="mx-auto w-full max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <div className="glass-panel relative overflow-hidden rounded-3xl p-8 sm:p-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-[#D4AF37]/15 blur-3xl"
          />
          <div className="relative z-10 flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div className="max-w-xl">
              <span className="text-xs font-semibold tracking-[0.22em] text-[#D4AF37] uppercase">
                Inspired by this event?
              </span>
              <h2 className="font-display mt-2 text-3xl font-semibold text-[#F8FAFC] sm:text-4xl">
                Plan a Similar Event With Us
              </h2>
              <p className="mt-3 text-sm text-[#94A3B8] sm:text-base">
                Share your preferred date, destination, and guest count—we&apos;ll craft a bespoke
                proposal inspired by this aesthetic.
              </p>
            </div>
            <Button to="/enquiry" variant="primary" size="lg" className="shrink-0">
              Start Enquiry
              <ArrowUpRight className="h-4.5 w-4.5" />
            </Button>
          </div>
        </div>
      </section>

      {/* More Events */}
      {related.length > 0 && (
        <section className="border-t border-white/10 bg-[#0D1017]/80">
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-22">
            <SectionHeading
              align="left"
              eyebrow="More Stories"
              title="Explore Other Celebrations"
            />
            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((p) => (
                <PortfolioCard key={p._id || p.slug} item={p} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Fullscreen Lightbox */}
      <LightboxModal
        images={gallery}
        activeIndex={lightboxIndex}
        title={item.title}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </div>
  );
}
