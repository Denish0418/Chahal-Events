import { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import {
  Sparkles,
  Loader2,
  AlertCircle,
  Calendar,
  Users,
  Wallet,
  Send,
  ShieldCheck,
} from 'lucide-react';
import api, { getApiErrorMessage } from '../../api/axios';
import { useAuth } from '../../context/AuthContext';
import { Button } from '../../components/ui';

const EVENT_TYPE_OPTIONS = [
  'Luxury Wedding Planning',
  'Destination Weddings & Retreats',
  'Corporate Summits & Galas',
  'Stage & Floral Decor',
  'Sound & Intelligent Lighting',
  'Private Galas & Milestone Parties',
  'Birthday / Anniversary Celebration',
  'Custom Event Package',
];

const BUDGET_OPTIONS = [
  'Under ₹5L',
  '₹5L – ₹12L',
  '₹12L – ₹25L',
  '₹25L – ₹50L',
  '₹50L – ₹1Cr',
  '₹1Cr+',
  'Prefer to discuss',
];

export default function EnquiryPage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const prefilledService = searchParams.get('service') || '';

  const [form, setForm] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    eventType: prefilledService || EVENT_TYPE_OPTIONS[0],
    eventDate: '',
    guestCount: '',
    budget: BUDGET_OPTIONS[1],
    message: '',
  });

  const [fieldErrors, setFieldErrors] = useState({});
  const [submitError, setSubmitError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  // Sync user profile fields once auth finishes hydrating
  useEffect(() => {
    if (!user) return;
    setForm((prev) => ({
      ...prev,
      name: prev.name || user.name || '',
      email: prev.email || user.email || '',
      phone: prev.phone || user.phone || '',
    }));
  }, [user]);

  useEffect(() => {
    if (prefilledService) {
      setForm((prev) => ({ ...prev, eventType: prefilledService }));
    }
  }, [prefilledService]);

  const eventOptions =
    prefilledService && !EVENT_TYPE_OPTIONS.includes(prefilledService)
      ? [prefilledService, ...EVENT_TYPE_OPTIONS]
      : EVENT_TYPE_OPTIONS;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (fieldErrors[name]) {
      setFieldErrors((prev) => ({ ...prev, [name]: '' }));
    }
    if (submitError) setSubmitError('');
  };

  const validate = () => {
    const errors = {};
    if (!form.name.trim()) errors.name = 'Please enter your full name.';
    if (!form.email.trim() || !/^\S+@\S+\.\S+$/.test(form.email.trim())) {
      errors.email = 'Please enter a valid email address.';
    }
    if (!form.phone.trim() || form.phone.trim().length < 7) {
      errors.phone = 'Please enter a valid contact phone number.';
    }
    if (!form.eventType.trim()) {
      errors.eventType = 'Please choose an event type.';
    }
    if (form.guestCount !== '' && (Number.isNaN(Number(form.guestCount)) || Number(form.guestCount) < 1)) {
      errors.guestCount = 'Guest count must be at least 1.';
    }
    return errors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errors = validate();
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }

    setSubmitting(true);
    setSubmitError('');

    try {
      const payload = {
        ...form,
        guestCount: form.guestCount === '' ? null : Number(form.guestCount),
      };
      const res = await api.post('/enquiries', payload);

      navigate('/enquiry/success', {
        replace: true,
        state: {
          enquiryId: res.data?.enquiryId,
          referenceCode: res.data?.referenceCode,
          eventType: form.eventType,
          name: form.name,
        },
      });
    } catch (err) {
      setSubmitError(getApiErrorMessage(err, 'Unable to submit your enquiry. Please try again.'));
    } finally {
      setSubmitting(false);
    }
  };

  const inputBase = (hasError) =>
    `w-full rounded-xl border bg-[#0B0D12]/75 px-4 py-3 text-sm text-[#F8FAFC] placeholder-[#64748B] outline-none transition focus:ring-2 ${
      hasError
        ? 'border-rose-400/60 focus:border-rose-400 focus:ring-rose-500/20'
        : 'border-white/10 focus:border-[#D4AF37]/65 focus:ring-[#D4AF37]/15'
    }`;

  return (
    <div className="flex flex-col">
      {/* Header */}
      <section className="relative overflow-hidden border-b border-white/10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_50%_0%,rgba(212,175,55,0.14),transparent_70%)]"
        />
        <div className="relative mx-auto max-w-5xl px-4 py-14 sm:px-6 sm:py-18 lg:px-8">
          <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.22em] text-[#D4AF37] uppercase">
            <Sparkles className="h-3.5 w-3.5" />
            Begin Your Celebration
          </span>
          <h1 className="font-display mt-4 text-4xl font-semibold tracking-tight text-[#F8FAFC] sm:text-5xl">
            Event Enquiry
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#94A3B8] sm:text-base">
            Share your event vision, preferred date, guest count, and budget range. Our senior
            producers respond within 24 hours with next steps and a consultation schedule.
          </p>
        </div>
      </section>

      {/* Form Section */}
      <section className="mx-auto w-full max-w-5xl px-4 py-12 pb-24 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <form
            onSubmit={handleSubmit}
            noValidate
            className="glass-panel rounded-3xl p-6 sm:p-9 lg:col-span-8"
          >
            {submitError && (
              <div
                role="alert"
                className="mb-6 flex items-start gap-3 rounded-2xl border border-rose-500/35 bg-rose-500/10 p-4 text-sm text-rose-200"
              >
                <AlertCircle className="mt-0.5 h-4.5 w-4.5 shrink-0 text-rose-300" />
                <span>{submitError}</span>
              </div>
            )}

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              {/* Full Name */}
              <div className="sm:col-span-2">
                <label htmlFor="name" className="mb-1.5 block text-xs font-semibold tracking-wider text-[#CBD5E1] uppercase">
                  Full Name *
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="e.g., Harpreet Singh Gill"
                  className={inputBase(fieldErrors.name)}
                />
                {fieldErrors.name && (
                  <p className="mt-1.5 text-xs text-rose-300">{fieldErrors.name}</p>
                )}
              </div>

              {/* Email */}
              <div>
                <label htmlFor="email" className="mb-1.5 block text-xs font-semibold tracking-wider text-[#CBD5E1] uppercase">
                  Email Address *
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  className={inputBase(fieldErrors.email)}
                />
                {fieldErrors.email && (
                  <p className="mt-1.5 text-xs text-rose-300">{fieldErrors.email}</p>
                )}
              </div>

              {/* Phone */}
              <div>
                <label htmlFor="phone" className="mb-1.5 block text-xs font-semibold tracking-wider text-[#CBD5E1] uppercase">
                  Phone Number *
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="+91 98765 43210"
                  className={inputBase(fieldErrors.phone)}
                />
                {fieldErrors.phone && (
                  <p className="mt-1.5 text-xs text-rose-300">{fieldErrors.phone}</p>
                )}
              </div>

              {/* Event Type */}
              <div className="sm:col-span-2">
                <label htmlFor="eventType" className="mb-1.5 block text-xs font-semibold tracking-wider text-[#CBD5E1] uppercase">
                  Event Type / Service *
                </label>
                <select
                  id="eventType"
                  name="eventType"
                  value={form.eventType}
                  onChange={handleChange}
                  className={inputBase(fieldErrors.eventType)}
                >
                  {eventOptions.map((opt) => (
                    <option key={opt} value={opt} className="bg-[#131720] text-[#F8FAFC]">
                      {opt}
                    </option>
                  ))}
                </select>
                {fieldErrors.eventType && (
                  <p className="mt-1.5 text-xs text-rose-300">{fieldErrors.eventType}</p>
                )}
              </div>

              {/* Preferred Event Date */}
              <div>
                <label htmlFor="eventDate" className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold tracking-wider text-[#CBD5E1] uppercase">
                  <Calendar className="h-3.5 w-3.5 text-[#D4AF37]" />
                  Preferred Event Date
                </label>
                <input
                  id="eventDate"
                  name="eventDate"
                  type="date"
                  value={form.eventDate}
                  onChange={handleChange}
                  className={inputBase(false)}
                />
              </div>

              {/* Guest Count */}
              <div>
                <label htmlFor="guestCount" className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold tracking-wider text-[#CBD5E1] uppercase">
                  <Users className="h-3.5 w-3.5 text-[#D4AF37]" />
                  Estimated Guest Count
                </label>
                <input
                  id="guestCount"
                  name="guestCount"
                  type="number"
                  min="1"
                  value={form.guestCount}
                  onChange={handleChange}
                  placeholder="e.g., 300"
                  className={inputBase(fieldErrors.guestCount)}
                />
                {fieldErrors.guestCount && (
                  <p className="mt-1.5 text-xs text-rose-300">{fieldErrors.guestCount}</p>
                )}
              </div>

              {/* Estimated Budget */}
              <div className="sm:col-span-2">
                <label htmlFor="budget" className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold tracking-wider text-[#CBD5E1] uppercase">
                  <Wallet className="h-3.5 w-3.5 text-[#D4AF37]" />
                  Estimated Budget Range
                </label>
                <select
                  id="budget"
                  name="budget"
                  value={form.budget}
                  onChange={handleChange}
                  className={inputBase(false)}
                >
                  {BUDGET_OPTIONS.map((opt) => (
                    <option key={opt} value={opt} className="bg-[#131720] text-[#F8FAFC]">
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              {/* Event Details */}
              <div className="sm:col-span-2">
                <label htmlFor="message" className="mb-1.5 block text-xs font-semibold tracking-wider text-[#CBD5E1] uppercase">
                  Event Details &amp; Vision
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell us about your preferred city/venue, number of functions, aesthetic inspiration, or special requirements..."
                  className={inputBase(false)}
                />
              </div>
            </div>

            <div className="mt-8 flex flex-col items-stretch justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center">
              <p className="text-xs text-[#64748B]">
                {user
                  ? `Submitting linked to your account (${user.email})`
                  : 'Submitting as a guest. Sign in to track enquiries later.'}
              </p>
              <Button type="submit" variant="primary" size="lg" disabled={submitting}>
                {submitting ? (
                  <>
                    <Loader2 className="h-4.5 w-4.5 animate-spin" />
                    Submitting...
                  </>
                ) : (
                  <>
                    Submit Enquiry
                    <Send className="h-4 w-4" />
                  </>
                )}
              </Button>
            </div>
          </form>

          {/* Aside Info Panel */}
          <aside className="space-y-5 lg:col-span-4">
            <div className="glass-panel rounded-3xl p-6 sm:p-7">
              <h2 className="font-display text-2xl font-semibold text-[#F8FAFC]">
                What to Expect
              </h2>
              <ol className="mt-5 space-y-4 text-sm text-[#94A3B8]">
                <li className="flex gap-3">
                  <span className="font-display text-lg font-semibold text-[#D4AF37]">01</span>
                  <span>Instant confirmation with a unique enquiry reference ID.</span>
                </li>
                <li className="flex gap-3">
                  <span className="font-display text-lg font-semibold text-[#D4AF37]">02</span>
                  <span>Our planning director reviews your dates and requirements within 24 hours.</span>
                </li>
                <li className="flex gap-3">
                  <span className="font-display text-lg font-semibold text-[#D4AF37]">03</span>
                  <span>We schedule a discovery call and share a tailored proposal.</span>
                </li>
              </ol>
            </div>

            <div className="glass-panel flex items-start gap-3.5 rounded-2xl p-5 text-xs leading-relaxed text-[#94A3B8]">
              <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#D4AF37]" />
              <p>
                Your contact information is strictly confidential and never shared with third-party
                marketers.
              </p>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
