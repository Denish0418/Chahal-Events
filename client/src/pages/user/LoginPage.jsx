import { useMemo, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  AlertCircle,
  Loader2,
  Lock,
  Sparkles,
  ArrowRight,
  Eye,
  EyeOff,
  Check,
  CheckCircle2,
  XCircle,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { getApiErrorMessage } from '../../api/axios';
import { Button } from '../../components/ui';

const NAME_REGEX = /^[A-Za-z\s]+$/;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_REGEX = /^[0-9]{10}$/;

const PASSWORD_RULES = [
  { key: 'length', label: '8+ chars', test: (v) => v.length >= 8 },
  { key: 'upper', label: 'Uppercase (A-Z)', test: (v) => /[A-Z]/.test(v) },
  { key: 'lower', label: 'Lowercase (a-z)', test: (v) => /[a-z]/.test(v) },
  { key: 'number', label: 'Number (0-9)', test: (v) => /[0-9]/.test(v) },
  {
    key: 'special',
    label: 'Special char',
    test: (v) => /[!@#$%^&*()_+\-=[\]{}|;:'",.<>?/]/.test(v),
  },
];

function validateField(field, value) {
  if (field === 'name') {
    const trimmed = value.trim();
    if (!trimmed) return 'Full name is required.';
    if (trimmed.length < 3) return 'Full name must be at least 3 characters long.';
    if (!NAME_REGEX.test(trimmed)) return 'Full name can contain only letters and spaces.';
    return '';
  }
  if (field === 'email') {
    const trimmed = value.trim().toLowerCase();
    if (!trimmed) return 'Email address is required.';
    if (!EMAIL_REGEX.test(trimmed)) return 'Please enter a valid email address.';
    return '';
  }
  if (field === 'phone') {
    if (!value) return 'Phone number is required.';
    if (!PHONE_REGEX.test(value)) return 'Phone number must be exactly 10 digits.';
    return '';
  }
  if (field === 'password') {
    if (!value) return 'Password is required.';
    if (value.length < 8) return 'Password must be at least 8 characters long.';
    if (!/[A-Z]/.test(value)) return 'Include at least 1 uppercase letter (A-Z).';
    if (!/[a-z]/.test(value)) return 'Include at least 1 lowercase letter (a-z).';
    if (!/[0-9]/.test(value)) return 'Include at least 1 number (0-9).';
    if (!/[!@#$%^&*()_+\-=[\]{}|;:'",.<>?/]/.test(value)) {
      return 'Include at least 1 special character (!@#$...).';
    }
    return '';
  }
  return '';
}

export default function LoginPage() {
  const [mode, setMode] = useState('login'); // 'login' | 'register'
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
  });
  const [touched, setTouched] = useState({});
  const [fieldErrors, setFieldErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const { loginUser, register } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const fromPathname =
    typeof location.state?.from === 'string'
      ? location.state.from
      : location.state?.from?.pathname;

  const passwordChecks = useMemo(
    () => PASSWORD_RULES.map((rule) => ({ ...rule, passed: rule.test(form.password) })),
    [form.password]
  );

  const updateFieldError = (name, nextValue) => {
    if (mode !== 'register') return;
    const msg = validateField(name, nextValue);
    setFieldErrors((prev) => ({ ...prev, [name]: msg }));
  };

  const handleChange = (e) => {
    const { name } = e.target;
    let { value } = e.target;

    // Strip non-digit characters and cap at 10 digits for Phone Number
    if (name === 'phone') {
      value = value.replace(/\D/g, '').slice(0, 10);
    }

    setForm((prev) => ({ ...prev, [name]: value }));
    if (serverError) setServerError('');

    if (mode === 'register') {
      setTouched((prev) => ({ ...prev, [name]: true }));
      updateFieldError(name, value);
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    if (mode !== 'register') return;
    setTouched((prev) => ({ ...prev, [name]: true }));
    updateFieldError(name, value);
  };

  const handleModeSwitch = (nextMode) => {
    setMode(nextMode);
    setServerError('');
    setFieldErrors({});
    setTouched({});
    setShowPassword(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError('');

    if (mode === 'register') {
      const nextErrors = {
        name: validateField('name', form.name),
        email: validateField('email', form.email),
        phone: validateField('phone', form.phone),
        password: validateField('password', form.password),
      };
      setTouched({ name: true, email: true, phone: true, password: true });
      setFieldErrors(nextErrors);

      if (Object.values(nextErrors).some(Boolean)) {
        return;
      }
    } else {
      if (!form.email.trim() || !EMAIL_REGEX.test(form.email.trim().toLowerCase())) {
        setServerError('Please enter a valid email address.');
        return;
      }
      if (!form.password) {
        setServerError('Please enter your password.');
        return;
      }
    }

    setSubmitting(true);
    try {
      const authenticatedUser =
        mode === 'login'
          ? await loginUser({ email: form.email.trim().toLowerCase(), password: form.password })
          : await register({
              name: form.name.trim(),
              email: form.email.trim().toLowerCase(),
              phone: form.phone,
              password: form.password,
            });

      if (authenticatedUser?.role === 'admin') {
        navigate('/admin/dashboard', { replace: true });
      } else if (fromPathname && !fromPathname.startsWith('/admin')) {
        navigate(fromPathname, { replace: true });
      } else {
        navigate('/my-enquiries', { replace: true });
      }
    } catch (err) {
      const data = err?.response?.data;

      if (mode === 'register' && data) {
        // Map structured backend field errors (400 validation or 409 duplicate) directly under matching fields
        const mappedErrors = {};
        if (data.errors && typeof data.errors === 'object') {
          Object.assign(mappedErrors, data.errors);
        } else if (data.field && data.message) {
          mappedErrors[data.field] = data.message;
        }

        if (Object.keys(mappedErrors).length > 0) {
          setTouched((prev) => ({
            ...prev,
            ...Object.keys(mappedErrors).reduce((acc, k) => ({ ...acc, [k]: true }), {}),
          }));
          setFieldErrors((prev) => ({ ...prev, ...mappedErrors }));
          setServerError(data.message || 'Please fix the highlighted fields.');
          return;
        }
      }

      setServerError(getApiErrorMessage(err, 'Authentication failed. Please check your details.'));
    } finally {
      setSubmitting(false);
    }
  };

  const getFieldState = (name) => {
    if (mode !== 'register' || !touched[name]) return 'neutral';
    return fieldErrors[name] ? 'error' : 'valid';
  };

  const inputClass = (name, extraPad = '') => {
    const state = getFieldState(name);
    const borderClass =
      state === 'error'
        ? 'border-rose-400/70 focus:border-rose-400 focus:ring-rose-500/20'
        : state === 'valid'
          ? 'border-emerald-400/50 focus:border-[#D4AF37]/70 focus:ring-[#D4AF37]/15'
          : 'border-white/10 focus:border-[#D4AF37]/65 focus:ring-[#D4AF37]/15';

    return `w-full rounded-xl border bg-[#0B0D12]/75 px-4 py-3 text-sm text-[#F8FAFC] placeholder-[#64748B] outline-none transition focus:ring-2 ${borderClass} ${extraPad}`;
  };

  const renderStatusIcon = (name) => {
    const state = getFieldState(name);
    if (state === 'valid') {
      return (
        <CheckCircle2
          aria-hidden="true"
          className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-emerald-400"
        />
      );
    }
    if (state === 'error') {
      return (
        <XCircle
          aria-hidden="true"
          className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-rose-400"
        />
      );
    }
    return null;
  };

  return (
    <section className="mx-auto flex w-full max-w-lg flex-1 items-center justify-center px-4 py-14 sm:px-6 sm:py-20">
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
                : 'Register with verified details to track your enquiries with Chahal Events.'}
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

          {/* General / Server Error Banner */}
          {serverError && (
            <div
              role="alert"
              className="mt-5 flex items-start gap-2.5 rounded-xl border border-rose-500/35 bg-rose-500/10 p-3.5 text-xs text-rose-200 sm:text-sm"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-300" />
              <span>{serverError}</span>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
            {/* Full Name (Register only) */}
            {mode === 'register' && (
              <div>
                <label
                  htmlFor="name"
                  className="mb-1.5 block text-xs font-semibold tracking-wider text-[#CBD5E1] uppercase"
                >
                  Full Name <span className="text-[#D4AF37]">*</span>
                </label>
                <div className="relative">
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    value={form.name}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder="e.g., Simran Kaur"
                    aria-invalid={getFieldState('name') === 'error'}
                    className={inputClass('name', 'pr-10')}
                  />
                  {renderStatusIcon('name')}
                </div>
                {touched.name && fieldErrors.name && (
                  <p className="mt-1.5 text-xs text-rose-300">{fieldErrors.name}</p>
                )}
              </div>
            )}

            {/* Email Address */}
            <div>
              <label
                htmlFor="email"
                className="mb-1.5 block text-xs font-semibold tracking-wider text-[#CBD5E1] uppercase"
              >
                Email Address <span className="text-[#D4AF37]">*</span>
              </label>
              <div className="relative">
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  value={form.email}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  placeholder="you@example.com"
                  aria-invalid={getFieldState('email') === 'error'}
                  className={inputClass('email', mode === 'register' ? 'pr-10' : '')}
                />
                {renderStatusIcon('email')}
              </div>
              {mode === 'register' && touched.email && fieldErrors.email && (
                <p className="mt-1.5 text-xs text-rose-300">{fieldErrors.email}</p>
              )}
            </div>

            {/* Phone Number (Register only, strict 10 digits) */}
            {mode === 'register' && (
              <div>
                <div className="mb-1.5 flex items-center justify-between">
                  <label
                    htmlFor="phone"
                    className="text-xs font-semibold tracking-wider text-[#CBD5E1] uppercase"
                  >
                    Phone Number <span className="text-[#D4AF37]">*</span>
                  </label>
                  <span className="text-[11px] font-mono text-[#64748B]">
                    {form.phone.length}/10 digits
                  </span>
                </div>
                <div className="relative">
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    inputMode="numeric"
                    required
                    maxLength={10}
                    autoComplete="tel-national"
                    value={form.phone}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder="9876543210"
                    aria-invalid={getFieldState('phone') === 'error'}
                    className={inputClass('phone', 'pr-10 font-mono tracking-wider')}
                  />
                  {renderStatusIcon('phone')}
                </div>
                {touched.phone && fieldErrors.phone && (
                  <p className="mt-1.5 text-xs text-rose-300">{fieldErrors.phone}</p>
                )}
              </div>
            )}

            {/* Password */}
            <div>
              <div className="mb-1.5 flex items-center justify-between">
                <label
                  htmlFor="password"
                  className="text-xs font-semibold tracking-wider text-[#CBD5E1] uppercase"
                >
                  Password <span className="text-[#D4AF37]">*</span>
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
              <div className="relative">
                <input
                  id="password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
                  value={form.password}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  placeholder={
                    mode === 'login' ? 'Enter your password' : 'Create a strong password'
                  }
                  aria-invalid={getFieldState('password') === 'error'}
                  className={inputClass('password', 'pr-11')}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#94A3B8] transition hover:text-[#F8FAFC] cursor-pointer"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>

              {mode === 'register' && touched.password && fieldErrors.password && (
                <p className="mt-1.5 text-xs text-rose-300">{fieldErrors.password}</p>
              )}

              {/* Live Password Strength Checklist (Register mode) */}
              {mode === 'register' && (
                <div className="mt-3 rounded-xl border border-white/8 bg-[#0B0D12]/60 p-3">
                  <p className="mb-2 text-[10px] font-semibold tracking-[0.16em] text-[#94A3B8] uppercase">
                    Password Requirements
                  </p>
                  <ul className="grid grid-cols-2 gap-x-3 gap-y-1.5 sm:grid-cols-3">
                    {passwordChecks.map((rule) => (
                      <li
                        key={rule.key}
                        className={`flex items-center gap-1.5 text-[11px] transition-colors ${
                          rule.passed ? 'text-emerald-300' : 'text-[#64748B]'
                        }`}
                      >
                        <span
                          className={`flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-full border transition-colors ${
                            rule.passed
                              ? 'border-emerald-400/60 bg-emerald-500/20 text-emerald-300'
                              : 'border-white/15 bg-white/5 text-transparent'
                          }`}
                        >
                          <Check className="h-2.5 w-2.5" />
                        </span>
                        <span>{rule.label}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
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

          <div className="mt-6 flex flex-col items-center gap-3 border-t border-white/10 pt-5 text-xs text-[#64748B]">
            <span className="inline-flex items-center gap-2">
              <Lock className="h-3.5 w-3.5 text-[#D4AF37]" />
              Secured with encrypted JWT authentication
            </span>
            <Link to="/admin/login" className="text-[#94A3B8] transition hover:text-[#E5C76B]">
              Administrator? Sign in to the Admin Portal &rarr;
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
