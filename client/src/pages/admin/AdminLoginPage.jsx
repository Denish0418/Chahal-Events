import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  ShieldCheck,
  AlertCircle,
  Loader2,
  Lock,
  LogOut,
  Eye,
  EyeOff,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { getApiErrorMessage } from '../../api/axios';
import { Button } from '../../components/ui';

export default function AdminLoginPage() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const { loginAdmin, isAuthenticated, isAdmin, user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const fromPathname =
    typeof location.state?.from === 'string'
      ? location.state.from
      : location.state?.from?.pathname;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!form.email.trim() || !/^\S+@\S+\.\S+$/.test(form.email.trim())) {
      setError('Please enter a valid administrator email address.');
      return;
    }
    if (!form.password) {
      setError('Please enter your administrator password.');
      return;
    }

    setSubmitting(true);
    try {
      await loginAdmin({ email: form.email.trim(), password: form.password });
      const target =
        fromPathname && fromPathname.startsWith('/admin') && fromPathname !== '/admin/login'
          ? fromPathname
          : '/admin/dashboard';
      navigate(target, { replace: true });
    } catch (err) {
      setError(
        getApiErrorMessage(err, 'Invalid administrator credentials or insufficient privileges.')
      );
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass =
    'w-full rounded-xl border border-white/10 bg-[#0B0D12]/80 px-4 py-3 text-sm text-[#F8FAFC] placeholder-[#64748B] outline-none transition focus:border-[#D4AF37]/70 focus:ring-2 focus:ring-[#D4AF37]/20';

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#0B0D12] px-4 py-12 text-[#F8FAFC]">
      <div className="w-full max-w-md">
        <Link
          to="/"
          className="mb-6 inline-flex items-center gap-2 text-xs font-medium text-[#94A3B8] transition hover:text-[#E5C76B]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Chahal Events
        </Link>

        <div className="glass-panel relative overflow-hidden rounded-3xl p-7 shadow-2xl shadow-black/60 sm:p-10">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 left-1/2 h-56 w-56 -translate-x-1/2 rounded-full bg-[#D4AF37]/15 blur-3xl"
          />

          <div className="relative z-10">
            <div className="flex flex-col items-center text-center">
              <span className="flex h-13 w-13 items-center justify-center rounded-2xl border border-[#D4AF37]/45 bg-[#D4AF37]/12 text-[#E5C76B] shadow-lg shadow-[#D4AF37]/15">
                <ShieldCheck className="h-6.5 w-6.5" />
              </span>
              <span className="mt-4 text-[10px] font-semibold tracking-[0.24em] text-[#D4AF37] uppercase">
                Restricted Gateway
              </span>
              <h1 className="font-display mt-2 text-3xl font-semibold text-[#F8FAFC] sm:text-4xl">
                Admin Control Panel
              </h1>
              <p className="mt-2 text-sm text-[#94A3B8]">
                Authorized Chahal Events administrators only.
              </p>
            </div>

            {/* Warn if currently logged in as a standard user */}
            {isAuthenticated && !isAdmin && (
              <div className="mt-5 flex flex-col gap-3 rounded-xl border border-amber-400/35 bg-amber-500/10 p-3.5 text-xs text-amber-200">
                <p>
                  You are currently signed in as regular user{' '}
                  <strong className="text-[#F8FAFC]">{user?.email}</strong>. Sign in with an admin
                  account below or sign out first.
                </p>
                <button
                  type="button"
                  onClick={() => logout()}
                  className="inline-flex w-fit items-center gap-1.5 font-semibold text-[#E5C76B] hover:underline cursor-pointer"
                >
                  <LogOut className="h-3.5 w-3.5" />
                  Sign out of {user?.email}
                </button>
              </div>
            )}

            {error && (
              <div
                role="alert"
                className="mt-5 flex items-start gap-2.5 rounded-xl border border-rose-500/40 bg-rose-500/12 p-3.5 text-xs text-rose-200 sm:text-sm"
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-300" />
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
              <div>
                <label
                  htmlFor="admin-email"
                  className="mb-1.5 block text-xs font-semibold tracking-wider text-[#CBD5E1] uppercase"
                >
                  Administrator Email
                </label>
                <input
                  id="admin-email"
                  type="email"
                  autoComplete="email"
                  value={form.email}
                  onChange={(e) => {
                    setForm((p) => ({ ...p, email: e.target.value }));
                    if (error) setError('');
                  }}
                  placeholder="admin@chahalevents.com"
                  className={inputClass}
                />
              </div>

              <div>
                <label
                  htmlFor="admin-password"
                  className="mb-1.5 block text-xs font-semibold tracking-wider text-[#CBD5E1] uppercase"
                >
                  Password
                </label>
                <div className="relative">
                  <input
                    id="admin-password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="current-password"
                    value={form.password}
                    onChange={(e) => {
                      setForm((p) => ({ ...p, password: e.target.value }));
                      if (error) setError('');
                    }}
                    placeholder="Enter administrator password"
                    className={`${inputClass} pr-11`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#94A3B8] hover:text-[#F8FAFC] cursor-pointer"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              <Button
                type="submit"
                variant="primary"
                size="lg"
                disabled={submitting}
                className="mt-2 w-full"
              >
                {submitting ? (
                  <>
                    <Loader2 className="h-4.5 w-4.5 animate-spin" />
                    Authenticating...
                  </>
                ) : (
                  'Sign In to Admin Panel'
                )}
              </Button>
            </form>

            <div className="mt-6 flex items-center justify-center gap-2 border-t border-white/10 pt-5 text-[11px] text-[#64748B]">
              <Lock className="h-3.5 w-3.5 text-[#D4AF37]" />
              Role-Based Access Control · All logins are audit logged
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
