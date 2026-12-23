import { useEffect, useState } from 'react';
import { ShieldCheck, FileText, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import api from '../../api/axios';
import { SkeletonBlock } from '../ui';

export default function LegalDocumentView({ pageKey, eyebrow, fallback }) {
  const [doc, setDoc] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    api
      .get(`/public/content/${pageKey}`)
      .then((res) => {
        if (!active) return;
        const apiData = res.data?.data;
        if (apiData?.content && typeof apiData.content === 'object') {
          setDoc({
            title: apiData.title || fallback.title,
            lastUpdated: apiData.content.lastUpdated || fallback.lastUpdated,
            intro: apiData.content.intro || fallback.intro,
            sections:
              Array.isArray(apiData.content.sections) && apiData.content.sections.length > 0
                ? apiData.content.sections
                : fallback.sections,
          });
        } else {
          setDoc(fallback);
        }
      })
      .catch(() => {
        if (active) setDoc(fallback);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [pageKey, fallback]);

  const Icon = pageKey === 'privacy' ? ShieldCheck : FileText;
  const content = doc || fallback;

  return (
    <article className="mx-auto w-full max-w-4xl flex-1 px-4 py-14 pb-24 sm:px-6 lg:px-8">
      <Link
        to="/"
        className="mb-8 inline-flex items-center gap-2 text-xs font-medium text-[#94A3B8] transition hover:text-[#E5C76B]"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Back to Home
      </Link>

      {loading ? (
        <div className="glass-panel space-y-5 rounded-3xl p-8 sm:p-12">
          <SkeletonBlock className="h-6 w-36 rounded-full" />
          <SkeletonBlock className="h-12 w-2/3" />
          <SkeletonBlock className="h-20 w-full" />
          <SkeletonBlock className="h-24 w-full" />
          <SkeletonBlock className="h-24 w-full" />
        </div>
      ) : (
        <div className="glass-panel rounded-3xl p-7 sm:p-12">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/35 bg-[#D4AF37]/10 px-3.5 py-1 text-[11px] font-semibold tracking-[0.2em] text-[#E5C76B] uppercase">
            <Icon className="h-3.5 w-3.5" />
            {eyebrow}
          </span>

          <h1 className="font-display mt-5 text-4xl font-semibold text-[#F8FAFC] sm:text-5xl">
            {content.title}
          </h1>

          {content.lastUpdated && (
            <p className="mt-2 text-xs text-[#64748B]">Last updated: {content.lastUpdated}</p>
          )}

          <p className="mt-6 text-base leading-relaxed text-[#CBD5E1]">{content.intro}</p>

          <div className="mt-10 space-y-8 border-t border-white/10 pt-8">
            {content.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="font-display text-2xl font-semibold text-[#F8FAFC]">
                  {section.heading}
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-[#94A3B8] sm:text-base">
                  {section.body}
                </p>
              </section>
            ))}
          </div>
        </div>
      )}
    </article>
  );
}
