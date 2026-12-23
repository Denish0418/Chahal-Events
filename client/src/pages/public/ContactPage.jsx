import { useCallback, useEffect, useState } from 'react';
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Share2,
  ArrowUpRight,
  Navigation,
} from 'lucide-react';
import api, { getApiErrorMessage } from '../../api/axios';
import { Button, SkeletonBlock, ErrorBanner } from '../../components/ui';

function buildSocialList(socialLinks = {}) {
  const map = [
    { key: 'instagram', label: 'Instagram' },
    { key: 'facebook', label: 'Facebook' },
    { key: 'youtube', label: 'YouTube' },
    { key: 'linkedin', label: 'LinkedIn' },
    { key: 'pinterest', label: 'Pinterest' },
    { key: 'twitter', label: 'Twitter / X' },
  ];

  return map
    .filter(({ key }) => Boolean(socialLinks[key]))
    .map(({ key, label }) => ({
      label,
      href: socialLinks[key],
      handle: socialLinks[key].replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, ''),
    }));
}

export default function ContactPage() {
  const [settings, setSettings] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchSettings = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const res = await api.get('/public/settings');
      setSettings(res.data?.data || null);
    } catch (err) {
      setError(getApiErrorMessage(err, 'Failed to load studio contact details.'));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchSettings();
  }, [fetchSettings]);

  const socialItems = buildSocialList(settings?.socialLinks);
  const phone = settings?.contactPhone || '';
  const secondaryPhone = settings?.secondaryPhone || '';
  const email = settings?.contactEmail || '';
  const addressLine1 = settings?.addressLine1 || settings?.address || '';
  const addressLine2 = settings?.addressLine2 || '';

  return (
    <div className="flex flex-col">
      {/* Header */}
      <section className="relative overflow-hidden border-b border-white/10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_50%_0%,rgba(212,175,55,0.14),transparent_70%)]"
        />
        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-22 lg:px-8">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.22em] text-[#D4AF37] uppercase">
              <span className="h-px w-6 bg-[#D4AF37]/60" />
              Get In Touch
            </span>
            <h1 className="font-display mt-4 text-4xl font-semibold tracking-tight text-[#F8FAFC] sm:text-5xl">
              Connect With {settings?.siteName || 'Chahal Events'}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#94A3B8]">
              Visit our Chandigarh design studio, call our producers directly, or submit your event
              brief online for a tailored consultation.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Cards */}
      <section className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        {loading ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="glass-panel space-y-4 rounded-2xl p-6">
                <SkeletonBlock className="h-11 w-11 rounded-xl" />
                <SkeletonBlock className="h-6 w-28" />
                <SkeletonBlock className="h-4 w-full" />
                <SkeletonBlock className="h-4 w-3/4" />
              </div>
            ))}
          </div>
        ) : error ? (
          <ErrorBanner
            title="Unable to Load Contact Information"
            message={error}
            onRetry={fetchSettings}
          />
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {/* Phone */}
            <div className="glass-panel-hover flex flex-col gap-4 rounded-2xl p-6">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#D4AF37]/35 bg-[#D4AF37]/10 text-[#E5C76B]">
                <Phone className="h-5 w-5" />
              </span>
              <div>
                <h2 className="font-display text-xl font-semibold text-[#F8FAFC]">Phone</h2>
                <p className="mt-2 text-sm font-medium text-[#E2E8F0]">{phone || '—'}</p>
                {secondaryPhone && (
                  <p className="mt-0.5 text-sm text-[#94A3B8]">{secondaryPhone}</p>
                )}
              </div>
              {phone && (
                <a
                  href={`tel:${phone.replace(/\s+/g, '')}`}
                  className="mt-auto inline-flex items-center gap-1.5 text-xs font-semibold text-[#D4AF37] hover:text-[#E5C76B]"
                >
                  Call Studio
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}
            </div>

            {/* Email */}
            <div className="glass-panel-hover flex flex-col gap-4 rounded-2xl p-6">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#D4AF37]/35 bg-[#D4AF37]/10 text-[#E5C76B]">
                <Mail className="h-5 w-5" />
              </span>
              <div>
                <h2 className="font-display text-xl font-semibold text-[#F8FAFC]">Email</h2>
                <p className="mt-2 break-all text-sm font-medium text-[#E2E8F0]">
                  {email || '—'}
                </p>
                <p className="mt-1 text-xs text-[#94A3B8]">Responses within 1 business day</p>
              </div>
              {email && (
                <a
                  href={`mailto:${email}`}
                  className="mt-auto inline-flex items-center gap-1.5 text-xs font-semibold text-[#D4AF37] hover:text-[#E5C76B]"
                >
                  Send Email
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}
            </div>

            {/* Studio Address */}
            <div className="glass-panel-hover flex flex-col gap-4 rounded-2xl p-6">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#D4AF37]/35 bg-[#D4AF37]/10 text-[#E5C76B]">
                <MapPin className="h-5 w-5" />
              </span>
              <div>
                <h2 className="font-display text-xl font-semibold text-[#F8FAFC]">Studio Address</h2>
                <p className="mt-2 text-sm text-[#E2E8F0]">{addressLine1 || '—'}</p>
                {addressLine2 && <p className="mt-0.5 text-sm text-[#94A3B8]">{addressLine2}</p>}
              </div>
              {settings?.hours && (
                <div className="mt-auto flex items-center gap-1.5 text-xs text-[#94A3B8]">
                  <Clock className="h-3.5 w-3.5 text-[#D4AF37]" />
                  {settings.hours}
                </div>
              )}
            </div>

            {/* Social Links */}
            <div className="glass-panel-hover flex flex-col gap-4 rounded-2xl p-6">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#D4AF37]/35 bg-[#D4AF37]/10 text-[#E5C76B]">
                <Share2 className="h-5 w-5" />
              </span>
              <div>
                <h2 className="font-display text-xl font-semibold text-[#F8FAFC]">Social Links</h2>
                {socialItems.length > 0 ? (
                  <ul className="mt-2.5 space-y-2 text-sm">
                    {socialItems.map((social) => (
                      <li key={social.label}>
                        <a
                          href={social.href}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center justify-between gap-2 text-[#CBD5E1] transition hover:text-[#E5C76B]"
                        >
                          <span>{social.label}</span>
                          <span className="truncate text-xs text-[#64748B] max-w-[140px]">
                            {social.handle}
                          </span>
                        </a>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-2 text-sm text-[#94A3B8]">Social channels coming soon.</p>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Styled Dark-Mode Map Placeholder + Enquiry CTA Card */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="glass-panel relative flex min-h-[340px] flex-col items-center justify-center overflow-hidden rounded-3xl p-8 text-center lg:col-span-7">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-25"
              style={{
                backgroundImage:
                  'linear-gradient(to right, rgba(148,163,184,0.18) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,163,184,0.18) 1px, transparent 1px)',
                backgroundSize: '38px 38px',
              }}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.18),transparent_58%)]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/4 top-1/3 h-px w-1/2 rotate-12 bg-[#D4AF37]/25"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/3 bottom-1/3 h-px w-1/2 -rotate-12 bg-white/10"
            />

            <div className="relative z-10 flex flex-col items-center gap-4">
              <span className="flex h-14 w-14 items-center justify-center rounded-full border border-[#D4AF37]/60 bg-[#0B0D12]/90 text-[#E5C76B] shadow-lg shadow-[#D4AF37]/20">
                <MapPin className="h-6 w-6" />
              </span>
              <div>
                <p className="text-[11px] font-semibold tracking-[0.2em] text-[#D4AF37] uppercase">
                  Studio Location · Dark Map View
                </p>
                <h3 className="font-display mt-1.5 text-2xl font-semibold text-[#F8FAFC]">
                  Sector 17-E, Chandigarh
                </h3>
                <p className="mt-1 text-sm text-[#94A3B8]">
                  {settings?.address || 'SCO 42, 2nd Floor, Sector 17-E, Chandigarh, 160017, India'}
                </p>
              </div>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#0B0D12]/75 px-4 py-2 text-xs font-medium text-[#CBD5E1] backdrop-blur-md">
                <Navigation className="h-3.5 w-3.5 text-[#D4AF37]" />
                Interactive Google Maps embed connects in integration phase
              </span>
            </div>
          </div>

          {/* Enquiry CTA Card */}
          <div className="glass-panel relative flex flex-col justify-between overflow-hidden rounded-3xl p-8 sm:p-10 lg:col-span-5">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-[#D4AF37]/15 blur-3xl"
            />
            <div className="relative z-10">
              <span className="text-xs font-semibold tracking-[0.22em] text-[#D4AF37] uppercase">
                Start Planning
              </span>
              <h2 className="font-display mt-3 text-3xl font-semibold leading-tight text-[#F8FAFC]">
                Have a Date &amp; Vision in Mind?
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#94A3B8] sm:text-base">
                Open our full Event Enquiry form to share your event type, expected guest count,
                location, and budget preferences. We&apos;ll prepare a personalized concept deck
                ahead of your consultation.
              </p>
              {settings?.consultationNote && (
                <p className="mt-4 text-xs text-[#64748B]">{settings.consultationNote}</p>
              )}
            </div>

            <div className="relative z-10 mt-8 flex flex-wrap gap-3">
              <Button to="/enquiry" variant="primary" size="lg" className="w-full sm:w-auto">
                Open Event Enquiry Form
                <ArrowUpRight className="h-4.5 w-4.5" />
              </Button>
              <Button to="/services" variant="secondary" size="lg" className="w-full sm:w-auto">
                Browse Services
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
