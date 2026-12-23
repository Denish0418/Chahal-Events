import { useCallback, useEffect, useState } from 'react';
import { Calendar, Users, Wallet, MessageSquarePlus, Sparkles } from 'lucide-react';
import api, { getApiErrorMessage } from '../../api/axios';
import { Button, SkeletonBlock, ErrorBanner } from '../../components/ui';

const STATUS_STYLES = {
  new: 'border-[#D4AF37]/40 bg-[#D4AF37]/15 text-[#E5C76B]',
  'in-review': 'border-sky-400/40 bg-sky-500/15 text-sky-300',
  contacted: 'border-violet-400/40 bg-violet-500/15 text-violet-300',
  closed: 'border-emerald-400/40 bg-emerald-500/15 text-emerald-300',
};

const formatDate = (value) => {
  if (!value) return 'To be decided';
  try {
    return new Date(value).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  } catch {
    return '—';
  }
};

export default function MyEnquiriesPage() {
  const [enquiries, setEnquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchMyEnquiries = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const res = await api.get('/enquiries/my');
      setEnquiries(Array.isArray(res.data?.data) ? res.data.data : []);
    } catch (err) {
      setError(getApiErrorMessage(err, 'Failed to load your enquiries.'));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchMyEnquiries();
  }, [fetchMyEnquiries]);

  return (
    <div className="mx-auto w-full max-w-6xl flex-1 px-4 py-14 pb-24 sm:px-6 lg:px-8">
      <div className="flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-end">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.22em] text-[#D4AF37] uppercase">
            <Sparkles className="h-3.5 w-3.5" />
            Client Portal
          </span>
          <h1 className="font-display mt-3 text-4xl font-semibold text-[#F8FAFC]">
            My Enquiries
          </h1>
          <p className="mt-2 text-sm text-[#94A3B8]">
            Track every event brief you&apos;ve submitted and its latest review status.
          </p>
        </div>

        <Button to="/enquiry" variant="primary" size="md">
          <MessageSquarePlus className="h-4 w-4" />
          New Event Enquiry
        </Button>
      </div>

      <div className="mt-10">
        {loading ? (
          <div className="space-y-4">
            {Array.from({ length: 3 }).map((_, idx) => (
              <div key={idx} className="glass-panel rounded-2xl p-6 space-y-4">
                <div className="flex justify-between">
                  <SkeletonBlock className="h-6 w-52" />
                  <SkeletonBlock className="h-6 w-24 rounded-full" />
                </div>
                <div className="flex gap-4">
                  <SkeletonBlock className="h-4 w-32" />
                  <SkeletonBlock className="h-4 w-28" />
                  <SkeletonBlock className="h-4 w-28" />
                </div>
              </div>
            ))}
          </div>
        ) : error ? (
          <ErrorBanner title="Could Not Load Enquiries" message={error} onRetry={fetchMyEnquiries} />
        ) : enquiries.length === 0 ? (
          <div className="glass-panel flex flex-col items-center justify-center rounded-3xl px-6 py-20 text-center">
            <span className="flex h-14 w-14 items-center justify-center rounded-full border border-[#D4AF37]/30 bg-[#D4AF37]/10 text-[#E5C76B]">
              <MessageSquarePlus className="h-6 w-6" />
            </span>
            <h2 className="font-display mt-5 text-2xl font-semibold text-[#F8FAFC]">
              No Enquiries Yet
            </h2>
            <p className="mt-2 max-w-md text-sm text-[#94A3B8]">
              When you submit an event enquiry while signed in, it will appear right here with live
              status updates.
            </p>
            <Button to="/enquiry" variant="primary" size="md" className="mt-6">
              Submit Your First Enquiry
            </Button>
          </div>
        ) : (
          <div className="space-y-4">
            {enquiries.map((enquiry) => {
              const badgeStyle =
                STATUS_STYLES[enquiry.status] || 'border-white/20 bg-white/10 text-[#CBD5E1]';
              const refCode = `CE-${String(enquiry._id).slice(-6).toUpperCase()}`;

              return (
                <article
                  key={enquiry._id}
                  className="glass-panel-hover rounded-2xl p-6"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <p className="font-mono text-[11px] text-[#94A3B8]">Ref: {refCode}</p>
                      <h2 className="font-display mt-1 text-2xl font-semibold text-[#F8FAFC]">
                        {enquiry.eventType}
                      </h2>
                    </div>

                    <span
                      className={`inline-flex items-center rounded-full border px-3.5 py-1 text-xs font-semibold uppercase tracking-wider ${badgeStyle}`}
                    >
                      {enquiry.status}
                    </span>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#CBD5E1] sm:text-sm">
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="h-4 w-4 text-[#D4AF37]" />
                      Event Date: {formatDate(enquiry.eventDate)}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Users className="h-4 w-4 text-[#D4AF37]" />
                      Guests: {enquiry.guestCount || 'TBD'}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Wallet className="h-4 w-4 text-[#D4AF37]" />
                      Budget: {enquiry.budget || 'To be discussed'}
                    </span>
                  </div>

                  {enquiry.message && (
                    <p className="mt-4 border-t border-white/8 pt-4 text-sm leading-relaxed text-[#94A3B8]">
                      {enquiry.message}
                    </p>
                  )}

                  <p className="mt-4 text-[11px] text-[#64748B]">
                    Submitted on {formatDate(enquiry.createdAt)}
                  </p>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
