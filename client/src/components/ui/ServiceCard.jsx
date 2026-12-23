import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function ServiceCard({ service }) {
  return (
    <Link
      to={`/services/${service.slug}`}
      className="glass-panel-hover group flex h-full flex-col overflow-hidden rounded-2xl"
    >
      {/* Image */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#131720]">
        <img
          src={service.image}
          alt={service.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0B0D12]/80 via-[#0B0D12]/15 to-transparent"
        />
        <span className="absolute left-4 top-4 inline-flex items-center rounded-full border border-[#D4AF37]/40 bg-[#0B0D12]/75 px-3 py-1 text-[11px] font-semibold tracking-wider text-[#E5C76B] uppercase backdrop-blur-md">
          {service.category}
        </span>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col gap-3 p-6">
        <h3 className="font-display text-xl font-semibold text-[#F8FAFC] transition-colors group-hover:text-[#E5C76B]">
          {service.title}
        </h3>
        <p className="line-clamp-2 text-sm leading-relaxed text-[#94A3B8]">
          {service.shortDescription}
        </p>

        <div className="mt-auto flex items-center justify-between border-t border-white/10 pt-4">
          <div className="flex flex-col">
            <span className="text-[10px] font-medium tracking-wider text-[#94A3B8] uppercase">
              Starting From
            </span>
            <span className="text-sm font-semibold text-[#F8FAFC]">{service.priceRange}</span>
          </div>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#D4AF37] transition-all group-hover:gap-2.5 group-hover:text-[#E5C76B]">
            Explore
            <ArrowRight className="h-4 w-4" />
          </span>
        </div>
      </div>
    </Link>
  );
}
