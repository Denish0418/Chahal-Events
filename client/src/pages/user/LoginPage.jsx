import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AlertCircle, Loader2, Lock, Sparkles, ArrowRight } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { getApiErrorMessage } from '../../api/axios';
import { Button } from '../../components/ui';

export default function LoginPage() {
  const [mode, setMode] = useState('login'); // 'login' | 'register'
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
  });
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const { login, register } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const fromPath = location.state?.from;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (error) setError('');
  };

  const handleModeSwitch = (nextMode) => {
    setMode(nextMode);
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (mode === 'register' && !form.name.trim()) {
      setError('Please enter your full name.');
      return;
    }
    if (!form.email.trim() || !form.password) {
      setError('Please enter both your email address and password.');
      return;
    }
    if (mode === 'register' && form.password.length < 6) {
      setError('Password must be at least 6 characters long.');
      return;
    }

    setSubmitting(true);
    try {
      const authenticatedUser =
        mode === 'login'
          ? await login({ email: form.email.trim(), password: form.password })
          : await register({
              name: form.name.trim(),
              email: form.email.trim(),
              phone: form.phone.trim(),
              password: form.password,
            });

      if (authenticatedUser?.role === 'admin') {
        navigate('/admin/dashboard', { replace: true });
      } else if (fromPath && !fromPath.startsWith('/admin')) {
        navigate(fromPath, { replace: true });
      } else {
        navigate('/my-enquiries', { replace: true });
      }
    } catch (err) {
      setError(getApiErrorMessage(err, 'Authentication failed. Please check your details.'));
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass =
    'w-full rounded-xl border border-white/10 bg-[#0B0D12]/75 px-4 py-3 text-sm text-[#F8FAFC] placeholder-[#64748B] outline-none transition focus:border-[#D4AF37]/65 focus:ring-2 focus:ring-[#D4AF37]/15';

  return (
    <section className="mx-auto flex w-full max-w-lg flex-1 items-center justify-center px-4 py-16 sm:px-6 sm:py-22">
      <div className="glass-panel relative w-full overflow-hidden rounded-3xl p-7 shadow-2xl shadow-black/50 sm:p-10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-[#D4AF37]/12 blur-3xl"
        />

        <div className="relative z-10">
          {/* Header */}
          <div className="text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/35 bg-[#D4AF37]/10 px-3.5 py-1 text-[11px] font-semibold tracking-[0.18em] text-[#E5C76B] uppercase">
              <Sparkles className="h-3.5 w-3.5" />
              Client Portal
            </span>
            <h1 className="font-display mt-4 text-3xl font-semibold text-[#F8FAFC] sm:text-4xl">
              {mode === 'login' ? 'Welcome Back' : 'Create Your Account'}
            </h1>
            <p className="mt-2 text-sm text-[#94A3B8]">
              {mode === 'login'
                ? 'Sign in to track your event enquiries and manage your profile.'
                : 'Register to save and track your event enquiries with Chahal Events.'}
            </p>
          </div>

          {/* Toggle Tabs */}
          <div className="mt-7 grid grid-cols-2 rounded-xl border border-white/10 bg-[#0B0D12]/65 p-1">
            <button
              type="button"
              onClick={() => handleModeSwitch('login')}
              className={`rounded-lg py-2.5 text-xs font-semibold tracking-wider uppercase transition cursor-pointer ${
                mode === 'login'
                  ? 'bg-[#D4AF37] text-[#0B0D12] shadow-md shadow-[#D4AF37]/20'
                  : 'text-[#94A3B8] hover:text-[#F8FAFC]'
              }`}
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => handleModeSwitch('register')}
              className={`rounded-lg py-2.5 text-xs font-semibold tracking-wider uppercase transition cursor-pointer ${
                mode === 'register'
                  ? 'bg-[#D4AF37] text-[#0B0D12] shadow-md shadow-[#D4AF37]/20'
                  : 'text-[#94A3B8] hover:text-[#F8FAFC]'
              }`}
            >
              Create Account
            </button>
          </div>

          {/* Error Banner */}
          {error && (
            <div
              role="alert"
              className="mt-5 flex items-start gap-2.5 rounded-xl border border-rose-500/35 bg-rose-500/10 p-3.5 text-xs text-rose-200 sm:text-sm"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-300" />
              <span>{error}</span>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            {mode === 'register' && (
              <div>
                <label htmlFor="name" className="mb-1.5 block text-xs font-semibold tracking-wider text-[#CBD5E1] uppercase">
                  Full Name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  className={inputClass}
                />
              </div>
            )}

            <div>
              <label htmlFor="email" className="mb-1.5 block text-xs font-semibold tracking-wider text-[#CBD5E1] uppercase">
                Email Address
              </label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                value={form.email}
                onChange={handleChange}
                placeholder="you@example.com"
                className={inputClass}
              />
            </div>

            {mode === 'register' && (
              <div>
                <label htmlFor="phone" className="mb-1.5 block text-xs font-semibold tracking-wider text-[#CBD5E1] uppercase">
                  Phone Number <span className="text-[#64748B] normal-case">(optional)</span>
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="+91 98765 43210"
                  className={inputClass}
                />
              </div>
            )}

            <div>
              <div className="mb-1.5 flex items-center justify-between">
                <label htmlFor="password" className="text-xs font-semibold tracking-wider text-[#CBD5E1] uppercase">
                  Password
                </label>
                {mode === 'login' && (
                  <Link
                    to="/forgot-access"
                    className="text-xs font-medium text-[#D4AF37] hover:text-[#E5C76B]"
                  >
                    Forgot access?
                  </Link>
                )}
              </div>
              <input
                id="password"
                name="password"
                type="password"
                autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
                value={form.password}
                onChange={handleChange}
                placeholder={mode === 'login' ? 'Enter your password' : 'Minimum 6 characters'}
                className={inputClass}
              />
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
                  {mode === 'login' ? 'Signing In...' : 'Creating Account...'}
                </>
              ) : (
                <>
                  {mode === 'login' ? 'Sign In' : 'Create Account'}
                  <ArrowRight className="h-4 w-4" />
                </>
              )}
            </Button>
          </form>

          <div className="mt-6 flex items-center justify-center gap-2 border-t border-white/10 pt-5 text-xs text-[#64748B]">
            <Lock className="h-3.5 w-3.5 text-[#D4AF37]" />
            Secured with encrypted JWT authentication
          </div>
        </div>
      </div>
    </section>
  );
}
