import React, { useState, useEffect } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Clock,
  Calendar,
  Share2,
  CheckCircle2,
  Terminal,
  Copy,
  Check,
} from 'lucide-react';
import { insightsData } from '../data/insightsData';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { ImageBackdrop } from '../components/ui/EditorialImage';
import { topicImage } from '../config/imagery';
import { buildPageSEO } from '../utils/seoManager';
import { getPageSEO } from '../data/pageRoutes';

interface InsightDetailPageProps {
  slug: string;
  onNavigate: (path: string) => void;
}

export const InsightDetailPage: React.FC<InsightDetailPageProps> = ({
  slug,
  onNavigate,
}) => {
  const article = insightsData.find((a) => a.slug === slug);
  const [readingProgress, setReadingProgress] = useState(0);
  const [copiedLink, setCopiedLink] = useState(false);

  useEffect(() => {
    const updateProgress = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setReadingProgress(100);
      } else {
        const pct = Math.min(100, Math.max(0, (scrollTop / docHeight) * 100));
        setReadingProgress(pct);
      }
    };
    window.addEventListener('scroll', updateProgress, { passive: true });
    updateProgress();
    return () => window.removeEventListener('scroll', updateProgress);
  }, [slug]);

  if (!article) {
    return (
      <div className="max-w-[1380px] mx-auto px-4 py-24 text-center space-y-4">
        <h1 className="text-2xl font-display font-bold text-white">
          Article Not Found
        </h1>
        <a href={'/insights'}
          className="px-5 py-2.5 rounded-lg bg-[#2563EB] text-white text-sm cursor-pointer"
        >
          Return to Insights
        </a>
      </div>
    );
  }

  const relatedArticles = insightsData.filter((a) =>
    article.relatedSlugs.includes(a.slug)
  );

  const shareUrl = buildPageSEO(getPageSEO(`/insights/${slug}`)).url;

  const handleCopyShareLink = () => {
    navigator.clipboard?.writeText(shareUrl);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2500);
  };

  return (
    <div className="w-full relative">
      {/* Top Viewport Reading Progress Indicator */}
      <div
        aria-label="Reading progress"
        className="fixed top-0 left-0 right-0 h-1 bg-[#050B14] z-[60]"
      >
        <div
          className="h-full bg-gradient-to-r from-[#2563EB] to-[#06B6D4] transition-all duration-100"
          style={{ width: `${readingProgress}%` }}
        />
      </div>

      <Breadcrumbs
        items={[
          { name: 'Insights', path: '/insights' },
          { name: article.title, path: `/insights/${article.slug}` },
        ]}
        onNavigate={onNavigate}
      />

      {/* Article Header */}
      <header className="image-hero bg-[#050B14] border-b border-[#1E293B] py-16 lg:py-20">
        <ImageBackdrop image={topicImage(article.category)} className="image-backdrop--quiet" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <a href={'/insights'}
            className="inline-flex items-center gap-1.5 text-xs font-mono-tech text-[#94A3B8] hover:text-white cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5 text-[#06B6D4]" />
            <span>ALL INSIGHTS & TECHNICAL PUBLICATIONS</span>
          </a>

          <div className="flex flex-wrap items-center gap-3 text-xs font-mono-tech">
            <span className="px-3 py-1 rounded bg-[#2563EB]/20 border border-[#2563EB]/40 text-[#06B6D4]">
              {article.category.toUpperCase()}
            </span>
            <span className="text-[#94A3B8] inline-flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-[#06B6D4]" />
              {article.publishedDate}
            </span>
            <span className="text-[#94A3B8] inline-flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-[#06B6D4]" />
              {article.readingTime}
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-white leading-tight">
            {article.title}
          </h1>

          <p className="text-base sm:text-lg text-[#CBD5E1] leading-relaxed">
            {article.description}
          </p>

          <div className="pt-4 border-t border-[#1E293B] flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="text-xs font-bold text-white">{article.author}</div>
              <div className="text-xs font-mono-tech text-[#06B6D4]">
                {article.authorRole}
              </div>
            </div>

            {/* Social Sharing Links */}
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono-tech text-[#94A3B8] inline-flex items-center gap-1 mr-1">
                <Share2 className="w-3.5 h-3.5 text-[#06B6D4]" />
                <span>SHARE:</span>
              </span>
              <a
                href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(
                  shareUrl
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-2.5 py-1.5 rounded bg-[#071426] border border-[#1E293B] hover:border-[#06B6D4] text-xs font-mono-tech text-white"
              >
                LinkedIn
              </a>
              <a
                href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(
                  article.title
                )}&url=${encodeURIComponent(shareUrl)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-2.5 py-1.5 rounded bg-[#071426] border border-[#1E293B] hover:border-[#06B6D4] text-xs font-mono-tech text-white"
              >
                X / Twitter
              </a>
              <button
                type="button"
                onClick={handleCopyShareLink}
                className="px-2.5 py-1.5 rounded bg-[#071426] border border-[#1E293B] hover:border-[#06B6D4] text-xs font-mono-tech text-white inline-flex items-center gap-1 cursor-pointer"
              >
                {copiedLink ? (
                  <>
                    <Check className="w-3 h-3 text-emerald-400" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3 h-3 text-[#06B6D4]" />
                    <span>Copy Link</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Article Body */}
      <section className="bg-[#F8FAFC] text-[#0F172A] py-16 lg:py-20 bg-arch-grid-light border-b border-[#E2E8F0]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {article.sections.map((section) => (
            <div
              key={section.heading}
              className="p-6 sm:p-8 rounded-2xl bg-white border border-[#E2E8F0] shadow-sm space-y-4"
            >
              <h2 className="text-xl sm:text-2xl font-display font-bold text-[#0F172A]">
                {section.heading}
              </h2>

              {section.paragraphs.map((para, pIdx) => (
                <p
                  key={pIdx}
                  className="text-sm sm:text-base text-[#334155] leading-relaxed"
                >
                  {para}
                </p>
              ))}

              {section.bulletPoints && (
                <ul className="space-y-2.5 pt-2">
                  {section.bulletPoints.map((bp) => (
                    <li
                      key={bp}
                      className="text-sm text-[#1E293B] flex items-start gap-2.5"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5" />
                      <span>{bp}</span>
                    </li>
                  ))}
                </ul>
              )}

              {section.technicalCallout && (
                <div className="mt-4 p-4 rounded-xl bg-[#050B14] text-white border border-[#1E293B] space-y-1.5">
                  <div className="text-[10px] font-mono-tech uppercase text-[#06B6D4] flex items-center gap-1.5">
                    <Terminal className="w-3.5 h-3.5" />
                    <span>{section.technicalCallout.title}</span>
                  </div>
                  <pre className="text-xs font-mono-tech text-[#E2E8F0] overflow-x-auto whitespace-pre-wrap">
                    {section.technicalCallout.codeOrSpec}
                  </pre>
                </div>
              )}
            </div>
          ))}

          {/* Article CTA */}
          <div className="p-8 rounded-2xl bg-[#071426] text-white border border-[#1E293B] flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="space-y-1">
              <div className="text-xs font-mono-tech text-[#06B6D4] uppercase">
                CONSULT WITH THE AUTHORS
              </div>
              <h3 className="text-xl font-display font-bold">
                Need to Implement This Architecture in Your Organization?
              </h3>
              <p className="text-xs text-[#CBD5E1]">
                Schedule a discovery consultation with {article.author}.
              </p>
            </div>
            <a href={'/contact?tab=consultation'}
              className="px-6 py-3 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-display font-semibold inline-flex items-center gap-2 shrink-0 cursor-pointer"
            >
              <span>Request Consultation</span>
              <ArrowRight className="w-4 h-4 text-[#06B6D4]" />
            </a>
          </div>
        </div>
      </section>

      {/* Related Articles */}
      {relatedArticles.length > 0 && (
        <section className="bg-[#050B14] py-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
            <h2 className="text-2xl font-display font-bold text-white">
              Related Technical Briefs
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {relatedArticles.map((rel) => (
                <a href={`/insights/${rel.slug}`}
                  key={rel.id}
                  className="p-6 rounded-2xl bg-[#071426] border border-[#1E293B] hover:border-[#06B6D4] text-left transition-all cursor-pointer space-y-2"
                >
                  <span className="text-[10px] font-mono-tech text-[#06B6D4] uppercase">
                    {rel.category} • {rel.readingTime}
                  </span>
                  <h3 className="text-base font-display font-bold text-white">
                    {rel.title}
                  </h3>
                  <p className="text-xs text-[#94A3B8] line-clamp-2">
                    {rel.description}
                  </p>
                </a>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
};
