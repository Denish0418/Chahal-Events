import { Loader2, Sparkles } from 'lucide-react';

export default function FullScreenAuthLoader({ message = 'Verifying your session...' }) {
  return (
    <div className="flex min-h-screen w-full flex-col items-center justify-center bg-[#0B0D12] px-4 text-[#F8FAFC]">
      <div className="glass-panel flex flex-col items-center gap-4 rounded-3xl px-10 py-8 shadow-2xl shadow-black/50">
        <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#D4AF37]/40 bg-[#D4AF37]/10 text-[#E5C76B]">
          <Sparkles className="h-6 w-6" />
        </span>
        <div className="flex items-center gap-2.5 text-sm font-medium text-[#CBD5E1]">
          <Loader2 className="h-4.5 w-4.5 animate-spin text-[#D4AF37]" />
          <span>{message}</span>
        </div>
      </div>
    </div>
  );
}
