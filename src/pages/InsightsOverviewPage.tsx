import React, { useState } from 'react';
import { ArrowRight, Clock, Search, Calendar, User } from 'lucide-react';
import {
  insightsData,
  insightCategories,
  InsightCategory,
} from '../data/insightsData';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { ImageBackdrop, CardImage } from '../components/ui/EditorialImage';
import { imagery, topicImage } from '../config/imagery';

interface InsightsOverviewPageProps {
  onNavigate: (path: string) => void;
}

export const InsightsOverviewPage: React.FC<InsightsOverviewPageProps> = ({
  onNavigate,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<
    'All Categories' | InsightCategory
  >('All Categories');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredArticles = insightsData.filter((art) => {
    const matchesCat =
      selectedCategory === 'All Categories' || art.category === selectedCategory;
    const q = searchQuery.toLowerCase().trim();
    const matchesQuery =
      !q ||
      art.title.toLowerCase().includes(q) ||
      art.description.toLowerCase().includes(q) ||
      art.seoKeywords.some((k) => k.toLowerCase().includes(q));
    return matchesCat && matchesQuery;
  });

  return (
    <div className="w-full">
      <Breadcrumbs
        items={[{ name: 'Insights', path: '/insights' }]}
        onNavigate={onNavigate}
      />

      {/* Hero Header */}
      <section className="image-hero bg-[#050B14] border-b border-[#1E293B] py-16 lg:py-24">
        <ImageBackdrop image={imagery.software} />
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#071426] border border-[#1E293B] text-xs font-mono-tech text-[#06B6D4]">
            <span>INSIGHTS, TECHNICAL PUBLICATIONS & RESOURCES</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-display font-bold text-white max-w-4xl leading-tight">
            Engineering Briefs on Software, Cybersecurity, Cloud & Digital Transformation
          </h1>
          <p className="text-base sm:text-lg text-[#CBD5E1] max-w-3xl leading-relaxed">
            Actionable technical articles written by RAM TECH engineering practices—designed for executives, IT managers, and operations leaders across Uganda and Africa.
          </p>

          {/* Search & 9 Category Filter Bar */}
          <div className="pt-4 space-y-4">
            <div className="relative max-w-md">
              <Search className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search articles by topic or keyword..."
                aria-label="Search insight articles"
                className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-[#071426] border border-[#1E293B] text-white placeholder-[#64748B] text-xs focus:border-[#06B6D4] focus:outline-none"
              />
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setSelectedCategory('All Categories')}
                className={`px-3.5 py-2 rounded-lg text-xs font-mono-tech uppercase cursor-pointer border transition-colors ${
                  selectedCategory === 'All Categories'
                    ? 'bg-[#2563EB] text-white border-[#3B82F6]'
                    : 'bg-[#071426] text-[#94A3B8] border-[#1E293B] hover:text-white'
                }`}
              >
                All Categories ({insightsData.length})
              </button>
              {insightCategories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3.5 py-2 rounded-lg text-xs font-mono-tech uppercase cursor-pointer border transition-colors ${
                    selectedCategory === cat
                      ? 'bg-[#2563EB] text-white border-[#3B82F6]'
                      : 'bg-[#071426] text-[#94A3B8] border-[#1E293B] hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Articles Grid */}
      <section className="bg-[#071426] py-16 lg:py-24">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredArticles.map((article) => (
              <article
                key={article.id}
                onClick={() => onNavigate(`/insights/${article.slug}`)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onNavigate(`/insights/${article.slug}`);
                  }
                }}
                className="rounded-2xl bg-[#050B14] border border-[#1E293B] hover:border-[#06B6D4] p-6 flex flex-col justify-between space-y-6 transition-all cursor-pointer group"
              >
                <div className="space-y-4">
                  {/* Cover Schematic Banner */}
                  <CardImage image={topicImage(article.category)} />
                  <div className="p-4 rounded-xl bg-[#071426] border border-[#1E293B] flex items-center justify-between">
                    <span className="px-2.5 py-1 rounded bg-[#2563EB]/20 border border-[#2563EB]/40 text-[10px] font-mono-tech text-[#06B6D4]">
                      {article.category.toUpperCase()}
                    </span>
                    <span className="text-[11px] font-mono-tech text-[#94A3B8]">
                      {article.code}
                    </span>
                  </div>

                  <h2 className="text-xl font-display font-bold text-white group-hover:text-[#06B6D4] transition-colors leading-snug">
                    {article.title}
                  </h2>

                  <p className="text-xs sm:text-sm text-[#CBD5E1] leading-relaxed">
                    {article.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#1E293B] space-y-3">
                  <div className="flex items-center justify-between text-xs text-[#94A3B8] font-mono-tech">
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-[#06B6D4]" />
                      {article.publishedDate}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-[#06B6D4]" />
                      {article.readingTime}
                    </span>
                  </div>

                  <div className="flex items-center justify-between text-xs">
                    <span className="text-[#94A3B8] inline-flex items-center gap-1.5 truncate">
                      <User className="w-3.5 h-3.5 text-[#2563EB]" />
                      {article.authorRole}
                    </span>
                    <span className="font-mono-tech text-[#06B6D4] inline-flex items-center gap-1 shrink-0">
                      Read Brief <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
