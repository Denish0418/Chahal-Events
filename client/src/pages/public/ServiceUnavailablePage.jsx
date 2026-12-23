import { Home, RefreshCw, Wrench } from 'lucide-react';
import { Button } from '../../components/ui';

export default function ServiceUnavailablePage() {
  return (
    <section className="mx-auto flex w-full max-w-3xl flex-1 items-center justify-center px-4 py-20 sm:px-6 lg:px-8">
      <div className="glass-panel relative w-full overflow-hidden rounded-3xl p-10 text-center sm:p-14">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-amber-500/12 blur-3xl"
        />

        <div className="relative z-10 flex flex-col items-center">
          <span className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#D4AF37]/35 bg-[#D4AF37]/10 text-[#E5C76B]">
            <Wrench className="h-7 w-7" />
          </span>

          <p className="font-display mt-6 text-7xl font-semibold gold-gradient-text sm:text-8xl">
            503
          </p>

          <h1 className="font-display mt-2 text-3xl font-semibold text-[#F8FAFC] sm:text-4xl">
            Service Temporarily Unavailable
          </h1>

          <p className="mt-3 max-w-md text-sm leading-relaxed text-[#94A3B8] sm:text-base">
            Chahal Events is undergoing a brief maintenance window or experiencing high demand.
            Please refresh in a few moments.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Button onClick={() => window.location.reload()} variant="primary" size="lg">
              <RefreshCw className="h-4 w-4" />
              Try Again
            </Button>
            <Button to="/" variant="secondary" size="lg">
              <Home className="h-4 w-4" />
              Return Home
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
