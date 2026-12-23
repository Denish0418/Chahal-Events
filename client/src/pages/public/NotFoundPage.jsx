import { Home, ArrowRight, Compass } from 'lucide-react';
import { Button } from '../../components/ui';

export default function NotFoundPage() {
  return (
    <section className="mx-auto flex w-full max-w-3xl flex-1 items-center justify-center px-4 py-20 sm:px-6 lg:px-8">
      <div className="glass-panel relative w-full overflow-hidden rounded-3xl p-10 text-center sm:p-14">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-[#D4AF37]/12 blur-3xl"
        />

        <div className="relative z-10 flex flex-col items-center">
          <span className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#D4AF37]/35 bg-[#D4AF37]/10 text-[#E5C76B]">
            <Compass className="h-7 w-7" />
          </span>

          <p className="font-display mt-6 text-7xl font-semibold gold-gradient-text sm:text-8xl">
            404
          </p>

          <h1 className="font-display mt-2 text-3xl font-semibold text-[#F8FAFC] sm:text-4xl">
            Page Not Found
          </h1>

          <p className="mt-3 max-w-md text-sm leading-relaxed text-[#94A3B8] sm:text-base">
            The page you are looking for may have moved, been renamed, or doesn&apos;t exist. Let
            us guide you back to our curated showcases.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Button to="/" variant="primary" size="lg">
              <Home className="h-4 w-4" />
              Back to Home
            </Button>
            <Button to="/services" variant="secondary" size="lg">
              Explore Services
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
