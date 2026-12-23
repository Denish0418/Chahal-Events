import {
  Crown,
  ShieldCheck,
  Users,
  Clock,
  Sparkles,
  MapPin,
  CheckCircle2,
  ArrowRight,
  ArrowUpRight,
} from 'lucide-react';
import { PROCESS_STEPS, WHY_CHOOSE_FEATURES } from '../../data/mockData';
import { Button, SectionHeading } from '../../components/ui';

const ICON_MAP = {
  Crown,
  ShieldCheck,
  Users,
  Clock,
  Sparkles,
  MapPin,
};

export default function OverviewPage() {
  return (
    <div className="flex flex-col">
      {/* Header Banner */}
      <section className="relative overflow-hidden border-b border-white/10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_50%_0%,rgba(212,175,55,0.14),transparent_70%)]"
        />
        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-22 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.22em] text-[#D4AF37] uppercase">
              <span className="h-px w-6 bg-[#D4AF37]/60" />
              How We Work
            </span>
            <h1 className="font-display mt-4 text-4xl font-semibold tracking-tight text-[#F8FAFC] sm:text-5xl">
              From First Conversation to Standing Ovation
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#94A3B8] sm:text-lg">
              Great events feel effortless because the choreography behind them is meticulous. Here
              is our proven four-stage editorial workflow at Chahal Events.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button to="/services" variant="primary" size="md">
                Explore Services
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Button to="/enquiry" variant="secondary" size="md">
                Book a Consultation
                <ArrowUpRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Process Timeline */}
      <section className="mx-auto w-full max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="The Journey"
          title="Our Four-Stage Production Timeline"
          subtitle="Clear checkpoints, visual approvals, and single-point leadership at every step."
        />

        <div className="relative mt-16 space-y-8 before:absolute before:left-6 before:top-4 before:bottom-4 before:w-px before:bg-gradient-to-b before:from-[#D4AF37]/60 before:via-[#D4AF37]/25 before:to-transparent md:before:left-1/2 md:before:-translate-x-1/2">
          {PROCESS_STEPS.map((step, index) => {
            const isEven = index % 2 === 1;
            return (
              <div
                key={step.number}
                className={`relative flex flex-col gap-6 pl-16 md:w-1/2 md:pl-0 ${
                  isEven ? 'md:ml-auto md:pl-12' : 'md:pr-12'
                }`}
              >
                {/* Timeline Node */}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 top-6 flex h-12 w-12 items-center justify-center rounded-full border border-[#D4AF37]/60 bg-[#0B0D12] font-display text-lg font-semibold text-[#E5C76B] shadow-lg shadow-[#D4AF37]/15 md:top-8 ${
                    isEven ? 'md:-left-6' : 'md:left-auto md:-right-6'
                  }`}
                >
                  {step.number}
                </span>

                <article className="glass-panel-hover rounded-3xl p-6 sm:p-8">
                  <span className="text-[11px] font-semibold tracking-[0.2em] text-[#D4AF37] uppercase">
                    Stage {step.number}
                  </span>
                  <h3 className="font-display mt-2 text-2xl font-semibold text-[#F8FAFC] sm:text-3xl">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#94A3B8] sm:text-base">
                    {step.fullDesc}
                  </p>

                  <ul className="mt-6 space-y-2.5 border-t border-white/10 pt-5">
                    {step.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-[#CBD5E1]">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </div>
            );
          })}
        </div>
      </section>

      {/* Why Choose Chahal Events */}
      <section className="border-t border-white/10 bg-[#0D1017]/80">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
          <SectionHeading
            eyebrow="The Chahal Standard"
            title="Why Discerning Hosts Choose Us"
            subtitle="Thoughtful aesthetics backed by senior technical producers and dependable vendor partnerships."
          />

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {WHY_CHOOSE_FEATURES.map((feature) => {
              const Icon = ICON_MAP[feature.icon] || Sparkles;
              return (
                <div
                  key={feature.title}
                  className="glass-panel-hover flex flex-col gap-4 rounded-2xl p-7"
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#D4AF37]/35 bg-[#D4AF37]/10 text-[#E5C76B]">
                    <Icon className="h-5.5 w-5.5" />
                  </span>
                  <h3 className="font-display text-xl font-semibold text-[#F8FAFC]">
                    {feature.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#94A3B8]">{feature.description}</p>
                </div>
              );
            })}
          </div>

          <div className="mt-14 flex flex-wrap items-center justify-center gap-4">
            <Button to="/portfolio" variant="secondary" size="lg">
              View Our Portfolio
              <ArrowRight className="h-4.5 w-4.5" />
            </Button>
            <Button to="/enquiry" variant="primary" size="lg">
              Plan Your Event
              <ArrowUpRight className="h-4.5 w-4.5" />
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
