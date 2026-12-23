import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, AlertCircle, Loader2, KeyRound } from 'lucide-react';
import api, { getApiErrorMessage } from '../../api/axios';
import { Button } from '../../components/ui';

export default function ForgotAccessPage() {
  const [email, setEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!email.trim() || !/^\S+@\S+\.\S+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await api.post('/auth/forgot-password', { email: email.trim() });
      setSuccessMessage(
        res.data?.message ||
          'If an account exists for that email address, reset instructions have been sent.'
      );
    } catch (err) {
      setError(getApiErrorMessage(err, 'Unable to process reset request right now.'));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="mx-auto flex w-full max-w-lg flex-1 items-center justify-center px-4 py-16 sm:px-6 sm:py-22">
      <div className="glass-panel w-full rounded-3xl p-7 shadow-2xl shadow-black/50 sm:p-10">
        <Link
          to="/login"
          className="mb-6 inline-flex items-center gap-2 text-xs font-medium text-[#94A3B8] transition hover:text-[#E5C76B]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Sign In
        </Link>

        {successMessage ? (
          <div className="flex flex-col items-center text-center py-4">
            <span className="flex h-14 w-14 items-center justify-center rounded-full border border-emerald-400/40 bg-emerald-500/15 text-emerald-300">
              <CheckCircle2 className="h-7 w-7" />
            </span>
            <h1 className="font-display mt-5 text-3xl font-semibold text-[#F8FAFC]">
              Check Your Inbox
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-[#94A3B8]">{successMessage}</p>
            <Button to="/login" variant="primary" size="md" className="mt-7">
              Return to Sign In
            </Button>
          </div>
        ) : (
          <>
            <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#D4AF37]/35 bg-[#D4AF37]/10 text-[#E5C76B]">
              <KeyRound className="h-5.5 w-5.5" />
            </span>
            <h1 className="font-display mt-5 text-3xl font-semibold text-[#F8FAFC]">
              Forgot Access
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-[#94A3B8]">
              Enter the email address associated with your Chahal Events account to request access
              recovery instructions.
            </p>

            {error && (
              <div
                role="alert"
                className="mt-5 flex items-start gap-2.5 rounded-xl border border-rose-500/35 bg-rose-500/10 p-3.5 text-xs text-rose-200"
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-300" />
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div>
                <label htmlFor="reset-email" className="mb-1.5 block text-xs font-semibold tracking-wider text-[#CBD5E1] uppercase">
                  Email Address
                </label>
                <input
                  id="reset-email"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (error) setError('');
                  }}
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-white/10 bg-[#0B0D12]/75 px-4 py-3 text-sm text-[#F8FAFC] placeholder-[#64748B] outline-none transition focus:border-[#D4AF37]/65 focus:ring-2 focus:ring-[#D4AF37]/15"
                />
              </div>

              <Button type="submit" variant="primary" size="lg" disabled={submitting} className="w-full">
                {submitting ? (
                  <>
                    <Loader2 className="h-4.5 w-4.5 animate-spin" />
                    Sending Request...
                  </>
                ) : (
                  'Send Reset Instructions'
                )}
              </Button>
            </form>
          </>
        )}
      </div>
    </section>
  );
}
