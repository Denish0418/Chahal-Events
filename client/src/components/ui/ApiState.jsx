import { AlertTriangle, RefreshCw } from 'lucide-react';
import Button from './Button';

export function SkeletonBlock({ className = '' }) {
  return (
    <div
      aria-hidden="true"
      className={`animate-pulse rounded-xl bg-white/[0.06] ${className}`}
    />
  );
}

export function HeroSkeleton() {
  return (
    <section className="relative flex min-h-[calc(100vh-4.5rem)] w-full items-center overflow-hidden bg-[#0B0D12]">
      <div className="mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="max-w-2xl space-y-5">
          <SkeletonBlock className="h-7 w-44 rounded-full" />
          <SkeletonBlock className="h-14 w-full sm:h-16" />
          <SkeletonBlock className="h-14 w-4/5 sm:h-16" />
          <SkeletonBlock className="h-5 w-full max-w-lg" />
          <SkeletonBlock className="h-5 w-3/4 max-w-md" />
          <div className="flex gap-4 pt-4">
            <SkeletonBlock className="h-12 w-44 rounded-xl" />
            <SkeletonBlock className="h-12 w-40 rounded-xl" />
          </div>
        </div>
      </div>
    </section>
  );
}

export function CardGridSkeleton({ count = 6, variant = 'service' }) {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: count }).map((_, idx) =>
        variant === 'portfolio' ? (
          <div
            key={idx}
            className="glass-panel aspect-[4/3] overflow-hidden rounded-2xl p-5 flex flex-col justify-end gap-3"
          >
            <SkeletonBlock className="h-6 w-24 rounded-full self-start mb-auto" />
            <SkeletonBlock className="h-7 w-4/5" />
            <div className="flex gap-4">
              <SkeletonBlock className="h-4 w-28" />
              <SkeletonBlock className="h-4 w-24" />
            </div>
          </div>
        ) : (
          <div
            key={idx}
            className="glass-panel flex flex-col overflow-hidden rounded-2xl"
          >
            <SkeletonBlock className="aspect-[16/10] w-full rounded-none" />
            <div className="flex flex-1 flex-col gap-3 p-6">
              <SkeletonBlock className="h-6 w-3/4" />
              <SkeletonBlock className="h-4 w-full" />
              <SkeletonBlock className="h-4 w-5/6" />
              <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-4">
                <SkeletonBlock className="h-8 w-28" />
                <SkeletonBlock className="h-4 w-16" />
              </div>
            </div>
          </div>
        )
      )}
    </div>
  );
}

export function DetailPageSkeleton() {
  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <SkeletonBlock className="mb-8 h-5 w-36" />
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
        <SkeletonBlock className="aspect-[16/11] w-full rounded-3xl lg:col-span-6" />
        <div className="space-y-4 lg:col-span-6">
          <SkeletonBlock className="h-6 w-28 rounded-full" />
          <SkeletonBlock className="h-12 w-full" />
          <SkeletonBlock className="h-12 w-3/4" />
          <SkeletonBlock className="h-5 w-full" />
          <SkeletonBlock className="h-20 w-72 rounded-2xl" />
          <div className="flex gap-4 pt-2">
            <SkeletonBlock className="h-12 w-52 rounded-xl" />
            <SkeletonBlock className="h-12 w-36 rounded-xl" />
          </div>
        </div>
      </div>
    </div>
  );
}

export function ErrorBanner({
  title = 'Something went wrong',
  message = 'Unable to reach the server. Please try again in a moment.',
  onRetry,
  className = '',
}) {
  return (
    <div
      role="alert"
      className={`glass-panel flex flex-col items-center justify-center rounded-3xl border-rose-500/25 px-6 py-14 text-center sm:px-10 ${className}`}
    >
      <span className="flex h-14 w-14 items-center justify-center rounded-full border border-rose-400/35 bg-rose-500/10 text-rose-300">
        <AlertTriangle className="h-6 w-6" />
      </span>
      <h3 className="font-display mt-5 text-2xl font-semibold text-[#F8FAFC] sm:text-3xl">
        {title}
      </h3>
      <p className="mt-2.5 max-w-lg text-sm leading-relaxed text-[#94A3B8] sm:text-base">
        {message}
      </p>
      {onRetry && (
        <Button onClick={onRetry} variant="secondary" size="md" className="mt-6">
          <RefreshCw className="h-4 w-4" />
          Try Again
        </Button>
      )}
    </div>
  );
}
