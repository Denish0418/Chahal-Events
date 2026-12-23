import { Link } from 'react-router-dom';
import { MapPin, Calendar, ArrowUpRight } from 'lucide-react';

function resolveCoverImage(item) {
  if (item.coverImage) return item.coverImage;
  const first = item.images?.[0];
  if (typeof first === 'string') return first;
  return first?.url || '';
}

function resolveDisplayDate(item) {
  if (item.displayDate) return item.displayDate;
  if (!item.date) return '';
  try {
    return new Date(item.date).toLocaleDateString('en-IN', {
      month: 'long',
      year: 'numeric',
    });
  } catch {
    return '';
  }
}

export default function PortfolioCard({ item, className = '' }) {
  const coverSrc = resolveCoverImage(item);
  const dateLabel = resolveDisplayDate(item);

  return (
    <Link
      to={`/portfolio/${item.slug}`}
      className={`group relative flex aspect-[4/3] w-full overflow-hidden rounded-2xl border border-white/10 bg-[#131720] transition-all duration-300 hover:-translate-y-1 hover:border-[#D4AF37]/40 hover:shadow-2xl hover:shadow-black/60 ${className}`}
    >
      {coverSrc && (
        <img
          src={coverSrc}
          alt={item.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
      )}

      {/* Gradient Overlay */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#0B0D12]/95 via-[#0B0D12]/35 to-[#0B0D12]/10 transition-opacity duration-300 group-hover:via-[#0B0D12]/45"
      />

      {/* Top Row */}
      <div className="absolute inset-x-4 top-4 flex items-start justify-between gap-2">
        <span className="inline-flex items-center rounded-full border border-white/20 bg-[#0B0D12]/65 px-3 py-1 text-[11px] font-semibold tracking-wider text-[#E5C76B] uppercase backdrop-blur-md">
          {item.eventType}
        </span>
        <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-[#0B0D12]/65 text-[#F8FAFC] backdrop-blur-md transition-all duration-300 group-hover:border-[#D4AF37] group-hover:bg-[#D4AF37] group-hover:text-[#0B0D12]">
          <ArrowUpRight className="h-4 w-4" />
        </span>
      </div>

      {/* Bottom Content */}
      <div className="absolute inset-x-0 bottom-0 flex flex-col gap-2 p-5 sm:p-6">
        <h3 className="font-display text-xl font-semibold leading-snug text-[#F8FAFC] transition-colors group-hover:text-[#E5C76B] sm:text-2xl">
          {item.title}
        </h3>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#CBD5E1]">
          {item.location && (
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-[#D4AF37]" />
              {item.location}
            </span>
          )}
          {dateLabel && (
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5 text-[#D4AF37]" />
              {dateLabel}
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}
