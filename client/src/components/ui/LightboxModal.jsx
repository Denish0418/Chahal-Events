import { useEffect } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

export default function LightboxModal({
  images = [],
  activeIndex = null,
  title = '',
  onClose,
  onChangeIndex,
}) {
  const isOpen = activeIndex !== null && images.length > 0;

  useEffect(() => {
    if (!isOpen) return undefined;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onChangeIndex((activeIndex + 1) % images.length);
      if (e.key === 'ArrowLeft') onChangeIndex((activeIndex - 1 + images.length) % images.length);
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, activeIndex, images.length, onClose, onChangeIndex]);

  if (!isOpen) return null;

  const current = images[activeIndex];
  const src = typeof current === 'string' ? current : current.url;
  const caption = typeof current === 'string' ? `${title} — Photo ${activeIndex + 1}` : current.caption;

  return (
    <div
      className="fixed inset-0 z-[100] flex flex-col bg-[#06070A]/95 backdrop-blur-xl"
      role="dialog"
      aria-modal="true"
      aria-label="Image gallery preview"
      onClick={onClose}
    >
      {/* Top Bar */}
      <div
        className="flex items-center justify-between px-4 py-4 sm:px-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex flex-col">
          <span className="text-sm font-medium text-[#F8FAFC]">{title}</span>
          <span className="text-xs text-[#94A3B8]">
            {activeIndex + 1} / {images.length}
          </span>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close gallery"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-[#F8FAFC] transition hover:border-[#D4AF37]/50 hover:text-[#E5C76B] cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Main Stage */}
      <div
        className="relative flex flex-1 items-center justify-center px-4 sm:px-16"
        onClick={onClose}
      >
        {images.length > 1 && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onChangeIndex((activeIndex - 1 + images.length) % images.length);
            }}
            aria-label="Previous image"
            className="absolute left-3 top-1/2 z-10 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-[#0B0D12]/80 text-[#F8FAFC] backdrop-blur-md transition hover:border-[#D4AF37]/60 hover:text-[#E5C76B] sm:left-6 cursor-pointer"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
        )}

        <figure
          className="flex max-h-[72vh] max-w-5xl flex-col items-center gap-3"
          onClick={(e) => e.stopPropagation()}
        >
          <img
            src={src}
            alt={caption}
            className="max-h-[66vh] w-auto rounded-2xl border border-white/10 object-contain shadow-2xl shadow-black/70"
          />
          {caption && (
            <figcaption className="text-center text-xs text-[#94A3B8] sm:text-sm">
              {caption}
            </figcaption>
          )}
        </figure>

        {images.length > 1 && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onChangeIndex((activeIndex + 1) % images.length);
            }}
            aria-label="Next image"
            className="absolute right-3 top-1/2 z-10 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-[#0B0D12]/80 text-[#F8FAFC] backdrop-blur-md transition hover:border-[#D4AF37]/60 hover:text-[#E5C76B] sm:right-6 cursor-pointer"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        )}
      </div>

      {/* Thumbnail Strip */}
      {images.length > 1 && (
        <div
          className="flex items-center justify-center gap-2.5 overflow-x-auto px-4 pb-6 pt-3 no-scrollbar"
          onClick={(e) => e.stopPropagation()}
        >
          {images.map((img, idx) => {
            const thumbSrc = typeof img === 'string' ? img : img.url;
            const isActive = idx === activeIndex;
            return (
              <button
                key={`${thumbSrc}-${idx}`}
                type="button"
                onClick={() => onChangeIndex(idx)}
                className={`relative h-14 w-20 shrink-0 overflow-hidden rounded-lg border-2 transition cursor-pointer ${
                  isActive
                    ? 'border-[#D4AF37] opacity-100 scale-105'
                    : 'border-white/10 opacity-50 hover:opacity-90'
                }`}
              >
                <img src={thumbSrc} alt="" className="h-full w-full object-cover" />
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
