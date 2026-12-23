import { Sparkles, Layers } from 'lucide-react';
import { useParams } from 'react-router-dom';

export default function ModulePlaceholder({
  title,
  moduleGroup = 'Public Module',
  routePath,
  description = 'This module placeholder is registered and ready for step-by-step implementation.',
  badge,
  showSlug = false,
  compact = false,
}) {
  const { slug } = useParams();

  return (
    <section
      className={
        compact
          ? 'w-full'
          : 'mx-auto flex w-full max-w-5xl flex-1 items-center justify-center px-4 py-20 sm:px-6 lg:px-8'
      }
    >
      <div className="glass-panel relative w-full overflow-hidden rounded-3xl p-8 shadow-2xl shadow-black/40 sm:p-12">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-amber-400/10 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-violet-500/10 blur-3xl"
        />

        <div className="relative z-10 flex flex-col gap-5">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/30 bg-amber-400/10 px-3 py-1 text-xs font-medium tracking-wide text-amber-300 uppercase">
              <Sparkles className="h-3.5 w-3.5" />
              {moduleGroup}
            </span>
            {badge && (
              <span className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-zinc-300">
                {badge}
              </span>
            )}
          </div>

          <h1 className="font-display text-4xl font-semibold tracking-tight text-white sm:text-5xl">
            {title}
          </h1>

          <p className="max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg">
            {description}
          </p>

          <div className="mt-2 flex flex-wrap items-center gap-3 pt-4 border-t border-white/10 text-xs text-zinc-400">
            <span className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-black/30 px-3 py-1.5 font-mono text-zinc-300">
              <Layers className="h-3.5 w-3.5 text-amber-300" />
              Route: {routePath}
            </span>
            {showSlug && slug && (
              <span className="inline-flex items-center rounded-lg border border-amber-400/20 bg-amber-400/5 px-3 py-1.5 font-mono text-amber-200">
                slug: {slug}
              </span>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
