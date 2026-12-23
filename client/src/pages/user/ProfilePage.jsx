import { useEffect, useState } from 'react';
import {
  UserCircle2,
  Mail,
  Shield,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Save,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { getApiErrorMessage } from '../../api/axios';
import { Button } from '../../components/ui';

export default function ProfilePage() {
  const { user, updateProfile } = useAuth();
  const [form, setForm] = useState({
    name: user?.name || '',
    phone: user?.phone || '',
  });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [toast, setToast] = useState('');

  useEffect(() => {
    setForm({
      name: user?.name || '',
      phone: user?.phone || '',
    });
  }, [user]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setToast('');

    if (!form.name.trim()) {
      setError('Full name cannot be empty.');
      return;
    }

    setSaving(true);
    try {
      await updateProfile({ name: form.name.trim(), phone: form.phone.trim() });
      setToast('Profile changes saved successfully.');
    } catch (err) {
      setError(getApiErrorMessage(err, 'Failed to update your profile.'));
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="mx-auto w-full max-w-3xl flex-1 px-4 py-14 pb-24 sm:px-6 lg:px-8">
      <div className="mb-8 flex items-center gap-4">
        <span className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#D4AF37]/40 bg-[#D4AF37]/10 text-[#E5C76B]">
          <UserCircle2 className="h-8 w-8" />
        </span>
        <div>
          <h1 className="font-display text-3xl font-semibold text-[#F8FAFC] sm:text-4xl">
            My Profile
          </h1>
          <p className="text-sm text-[#94A3B8]">
            Manage your account contact details for faster event enquiries.
          </p>
        </div>
      </div>

      {/* Read-only Account Summary */}
      <div className="glass-panel mb-6 grid grid-cols-1 gap-4 rounded-2xl p-5 sm:grid-cols-2">
        <div className="flex items-center gap-3">
          <Mail className="h-4.5 w-4.5 text-[#D4AF37]" />
          <div className="min-w-0">
            <p className="text-[10px] font-semibold tracking-wider text-[#94A3B8] uppercase">
              Email Address
            </p>
            <p className="truncate text-sm font-medium text-[#F8FAFC]">{user?.email}</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Shield className="h-4.5 w-4.5 text-[#D4AF37]" />
          <div>
            <p className="text-[10px] font-semibold tracking-wider text-[#94A3B8] uppercase">
              Account Role
            </p>
            <span className="mt-0.5 inline-flex items-center rounded-full border border-[#D4AF37]/35 bg-[#D4AF37]/10 px-2.5 py-0.5 text-xs font-semibold uppercase tracking-wider text-[#E5C76B]">
              {user?.role || 'user'}
            </span>
          </div>
        </div>
      </div>

      {/* Editable Profile Form */}
      <form onSubmit={handleSubmit} className="glass-panel rounded-3xl p-6 sm:p-9 space-y-5">
        {toast && (
          <div
            role="status"
            className="flex items-center gap-2.5 rounded-xl border border-emerald-400/35 bg-emerald-500/10 p-3.5 text-sm text-emerald-200"
          >
            <CheckCircle2 className="h-4.5 w-4.5 shrink-0 text-emerald-300" />
            <span>{toast}</span>
          </div>
        )}

        {error && (
          <div
            role="alert"
            className="flex items-center gap-2.5 rounded-xl border border-rose-500/35 bg-rose-500/10 p-3.5 text-sm text-rose-200"
          >
            <AlertCircle className="h-4.5 w-4.5 shrink-0 text-rose-300" />
            <span>{error}</span>
          </div>
        )}

        <div>
          <label htmlFor="profile-name" className="mb-1.5 block text-xs font-semibold tracking-wider text-[#CBD5E1] uppercase">
            Full Name
          </label>
          <input
            id="profile-name"
            type="text"
            value={form.name}
            onChange={(e) => {
              setForm((prev) => ({ ...prev, name: e.target.value }));
              if (toast) setToast('');
            }}
            className="w-full rounded-xl border border-white/10 bg-[#0B0D12]/75 px-4 py-3 text-sm text-[#F8FAFC] outline-none transition focus:border-[#D4AF37]/65 focus:ring-2 focus:ring-[#D4AF37]/15"
          />
        </div>

        <div>
          <label htmlFor="profile-phone" className="mb-1.5 block text-xs font-semibold tracking-wider text-[#CBD5E1] uppercase">
            Phone Number
          </label>
          <input
            id="profile-phone"
            type="tel"
            value={form.phone}
            onChange={(e) => {
              setForm((prev) => ({ ...prev, phone: e.target.value }));
              if (toast) setToast('');
            }}
            placeholder="+91 98765 43210"
            className="w-full rounded-xl border border-white/10 bg-[#0B0D12]/75 px-4 py-3 text-sm text-[#F8FAFC] placeholder-[#64748B] outline-none transition focus:border-[#D4AF37]/65 focus:ring-2 focus:ring-[#D4AF37]/15"
          />
        </div>

        <div className="flex justify-end pt-2">
          <Button type="submit" variant="primary" size="lg" disabled={saving}>
            {saving ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Saving...
              </>
            ) : (
              <>
                <Save className="h-4 w-4" />
                Save Changes
              </>
            )}
          </Button>
        </div>
      </form>
    </div>
  );
}
