import { useLocation } from 'react-router-dom';
import { CheckCircle2, ArrowRight, Home, Sparkles } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { Button } from '../../components/ui';

export default function EnquirySuccessPage() {
  const location = useLocation();
  const { isAuthenticated } = useAuth();
  const state = location.state || {};
  const reference =
    state.referenceCode ||
    (state.enquiryId ? `CE-${String(state.enquiryId).slice(-6).toUpperCase()}` : null);

  return (
    <section className="mx-auto flex w-full max-w-3xl flex-1 items-center justify-center px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
      <div className="glass-panel relative w-full overflow-hidden rounded-3xl p-8 text-center shadow-2xl shadow-black/50 sm:p-12">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-[#D4AF37]/15 blur-3xl"
        />

        <div className="relative z-10 flex flex-col items-center">
          <span className="flex h-16 w-16 items-center justify-center rounded-full border border-emerald-400/40 bg-emerald-500/15 text-emerald-300 shadow-lg shadow-emerald-500/10">
            <CheckCircle2 className="h-8 w-8" />
          </span>

          <span className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.22em] text-[#D4AF37] uppercase">
            <Sparkles className="h-3.5 w-3.5" />
            Enquiry Received
          </span>

          <h1 className="font-display mt-3 text-3xl font-semibold text-[#F8FAFC] sm:text-5xl">
            Thank You{state.name ? `, ${state.name.split(' ')[0]}` : ''}!
          </h1>

          <p className="mt-4 max-w-lg text-sm leading-relaxed text-[#94A3B8] sm:text-base">
            Your event enquiry{state.eventType ? ` for ${state.eventType}` : ''} has been securely
            logged with the Chahal Events planning team.
          </p>

          {reference && (
            <div className="mt-6 rounded-2xl border border-[#D4AF37]/35 bg-[#D4AF37]/10 px-6 py-3.5">
              <p className="text-[10px] font-semibold tracking-[0.2em] text-[#E5C76B] uppercase">
                Reference ID
              </p>
              <p className="mt-0.5 font-mono text-lg font-semibold tracking-wider text-[#F8FAFC]">
                {reference}
              </p>
              {state.enquiryId && (
                <p className="mt-1 font-mono text-[10px] text-[#94A3B8]">
                  Record: {state.enquiryId}
                </p>
              )}
            </div>
          )}

          {/* What happens next */}
          <div className="mt-8 w-full rounded-2xl border border-white/10 bg-[#0B0D12]/55 p-6 text-left">
            <h2 className="font-display text-xl font-semibold text-[#F8FAFC]">
              What happens next?
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-[#CBD5E1]">
              <li className="flex gap-3">
                <span className="font-semibold text-[#D4AF37]">1.</span>
                <span>A senior producer reviews your event date, guest count, and requirements.</span>
              </li>
              <li className="flex gap-3">
                <span className="font-semibold text-[#D4AF37]">2.</span>
                <span>We reach out within 24 business hours via phone or email to arrange a consultation.</span>
              </li>
              <li className="flex gap-3">
                <span className="font-semibold text-[#D4AF37]">3.</span>
                <span>You receive a curated moodboard direction and itemized investment proposal.</span>
              </li>
            </ul>
          </div>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <Button to="/" variant="primary" size="lg">
              <Home className="h-4 w-4" />
              Return Home
            </Button>
            {isAuthenticated ? (
              <Button to="/my-enquiries" variant="secondary" size="lg">
                View My Enquiries
                <ArrowRight className="h-4 w-4" />
              </Button>
            ) : (
              <Button to="/portfolio" variant="secondary" size="lg">
                Explore Portfolio
                <ArrowRight className="h-4 w-4" />
              </Button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
