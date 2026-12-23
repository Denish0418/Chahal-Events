import { useState } from 'react';
import { Cookie, Lock, CheckCircle2, Save } from 'lucide-react';
import { Button } from '../../components/ui';

const STORAGE_KEY = 'chahal_cookie_preferences';

function loadPreferences() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        essential: true,
        analytics: Boolean(parsed.analytics),
        marketing: Boolean(parsed.marketing),
      };
    }
  } catch {
    // ignore storage errors
  }
  return { essential: true, analytics: true, marketing: false };
}

function Toggle({ checked, disabled = false, onChange, label }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      disabled={disabled}
      onClick={() => !disabled && onChange(!checked)}
      className={`relative inline-flex h-7 w-12 shrink-0 items-center rounded-full border transition-colors duration-200 ${
        checked
          ? 'border-[#D4AF37]/60 bg-[#D4AF37]'
          : 'border-white/15 bg-white/10'
      } ${disabled ? 'cursor-not-allowed opacity-70' : 'cursor-pointer'}`}
    >
      <span
        className={`inline-block h-5 w-5 transform rounded-full shadow-sm transition-transform duration-200 ${
          checked ? 'translate-x-6 bg-[#0B0D12]' : 'translate-x-1 bg-[#F8FAFC]'
        }`}
      />
    </button>
  );
}

export default function CookiesPage() {
  const [prefs, setPrefs] = useState(loadPreferences);
  const [savedToast, setSavedToast] = useState(false);

  const savePreferences = (nextPrefs) => {
    setPrefs(nextPrefs);
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ ...nextPrefs, updatedAt: new Date().toISOString() })
      );
    } catch {
      // ignore storage errors
    }
    setSavedToast(true);
    setTimeout(() => setSavedToast(false), 3500);
  };

  return (
    <section className="mx-auto w-full max-w-3xl flex-1 px-4 py-14 pb-24 sm:px-6 lg:px-8">
      <div className="glass-panel rounded-3xl p-7 sm:p-11">
        <span className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/35 bg-[#D4AF37]/10 px-3.5 py-1 text-[11px] font-semibold tracking-[0.2em] text-[#E5C76B] uppercase">
          <Cookie className="h-3.5 w-3.5" />
          Privacy Controls
        </span>

        <h1 className="font-display mt-5 text-4xl font-semibold text-[#F8FAFC] sm:text-5xl">
          Cookie Preferences
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[#94A3B8] sm:text-base">
          Choose which cookies Chahal Events may use during your visit. Essential cookies stay
          active so core site functionality and authentication continue working smoothly.
        </p>

        {savedToast && (
          <div
            role="status"
            className="mt-6 flex items-center gap-2.5 rounded-xl border border-emerald-400/35 bg-emerald-500/10 p-3.5 text-sm text-emerald-200"
          >
            <CheckCircle2 className="h-4.5 w-4.5 shrink-0 text-emerald-300" />
            <span>Your cookie preferences have been saved locally.</span>
          </div>
        )}

        <div className="mt-8 space-y-4">
          {/* Essential */}
          <div className="flex items-start justify-between gap-5 rounded-2xl border border-white/10 bg-[#0B0D12]/55 p-5">
            <div>
              <div className="flex items-center gap-2">
                <h2 className="font-display text-xl font-semibold text-[#F8FAFC]">
                  Essential Cookies
                </h2>
                <span className="inline-flex items-center gap-1 rounded-full border border-[#D4AF37]/30 bg-[#D4AF37]/10 px-2.5 py-0.5 text-[10px] font-semibold tracking-wider text-[#E5C76B] uppercase">
                  <Lock className="h-2.5 w-2.5" />
                  Always On
                </span>
              </div>
              <p className="mt-1.5 text-sm text-[#94A3B8]">
                Required for secure navigation, authentication sessions, and submitting event
                enquiries reliably.
              </p>
            </div>
            <Toggle checked disabled onChange={() => {}} label="Essential cookies (always enabled)" />
          </div>

          {/* Analytics */}
          <div className="flex items-start justify-between gap-5 rounded-2xl border border-white/10 bg-[#0B0D12]/55 p-5">
            <div>
              <h2 className="font-display text-xl font-semibold text-[#F8FAFC]">
                Analytics Cookies
              </h2>
              <p className="mt-1.5 text-sm text-[#94A3B8]">
                Help us understand which services and portfolio collections visitors explore most so
                we can refine our platform.
              </p>
            </div>
            <Toggle
              checked={prefs.analytics}
              onChange={(val) => setPrefs((p) => ({ ...p, analytics: val }))}
              label="Toggle analytics cookies"
            />
          </div>

          {/* Marketing */}
          <div className="flex items-start justify-between gap-5 rounded-2xl border border-white/10 bg-[#0B0D12]/55 p-5">
            <div>
              <h2 className="font-display text-xl font-semibold text-[#F8FAFC]">
                Marketing Cookies
              </h2>
              <p className="mt-1.5 text-sm text-[#94A3B8]">
                Used occasionally to tailor seasonal wedding showcases and celebration inspiration
                across social channels.
              </p>
            </div>
            <Toggle
              checked={prefs.marketing}
              onChange={(val) => setPrefs((p) => ({ ...p, marketing: val }))}
              label="Toggle marketing cookies"
            />
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-6">
          <div className="flex flex-wrap gap-2.5">
            <Button
              variant="secondary"
              size="sm"
              onClick={() => savePreferences({ essential: true, analytics: false, marketing: false })}
            >
              Essential Only
            </Button>
            <Button
              variant="secondary"
              size="sm"
              onClick={() => savePreferences({ essential: true, analytics: true, marketing: true })}
            >
              Accept All
            </Button>
          </div>
          <Button variant="primary" size="md" onClick={() => savePreferences(prefs)}>
            <Save className="h-4 w-4" />
            Save Preferences
          </Button>
        </div>
      </div>
    </section>
  );
}
