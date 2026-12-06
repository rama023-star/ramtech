import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, AlertCircle } from 'lucide-react';
import { industriesData } from '../data/industriesData';
import { DynamicIcon } from '../components/ui/DynamicIcon';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { ImageBackdrop, CardImage } from '../components/ui/EditorialImage';
import { imagery, industryImage } from '../config/imagery';

interface IndustriesPageProps {
  onNavigate: (path: string) => void;
}

export const IndustriesPage: React.FC<IndustriesPageProps> = ({ onNavigate }) => {
  const [selectedIndustrySlug, setSelectedIndustrySlug] = useState<string>('all');

  const visibleIndustries =
    selectedIndustrySlug === 'all'
      ? industriesData
      : industriesData.filter((ind) => ind.slug === selectedIndustrySlug);

  return (
    <div className="w-full">
      <Breadcrumbs
        items={[{ name: 'Industries', path: '/industries' }]}
        onNavigate={onNavigate}
      />

      {/* Hero Header */}
      <section className="image-hero bg-[#050B14] border-b border-[#1E293B] py-16 lg:py-24">
        <ImageBackdrop image={imagery.architecture} />
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#071426] border border-[#1E293B] text-xs font-mono-tech text-[#06B6D4]">
            <span>SECTOR-SPECIFIC TECHNOLOGY ARCHITECTURES // 14 INDUSTRIES</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-display font-bold text-white max-w-4xl leading-tight">
            Addressing Real Operational Bottlenecks Across Key Economic Sectors
          </h1>
          <p className="text-base sm:text-lg text-[#CBD5E1] max-w-3xl leading-relaxed">
            Every industry faces distinct workflow, billing, security, and connectivity requirements. Below we outline how RAM TECH’s software systems, networking, and security technologies address typical operational challenges across 14 sectors.
          </p>

          {/* Industry Filter Pills */}
          <div className="pt-3 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setSelectedIndustrySlug('all')}
              className={`px-3.5 py-2 rounded-lg text-xs font-mono-tech uppercase cursor-pointer border transition-colors ${
                selectedIndustrySlug === 'all'
                  ? 'bg-[#2563EB] text-white border-[#3B82F6]'
                  : 'bg-[#071426] text-[#94A3B8] border-[#1E293B] hover:text-white'
              }`}
            >
              All 14 Industries
            </button>
            {industriesData.map((ind) => (
              <button
                key={ind.id}
                type="button"
                onClick={() => setSelectedIndustrySlug(ind.slug)}
                className={`px-3.5 py-2 rounded-lg text-xs font-medium cursor-pointer border transition-colors ${
                  selectedIndustrySlug === ind.slug
                    ? 'bg-[#2563EB] text-white border-[#3B82F6]'
                    : 'bg-[#071426] text-[#CBD5E1] border-[#1E293B] hover:text-white'
                }`}
              >
                {ind.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 14 Industry Cards */}
      <section className="bg-[#071426] py-16 lg:py-24">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {visibleIndustries.map((ind) => (
            <div
              key={ind.id}
              className="rounded-2xl bg-[#050B14] border border-[#1E293B] p-6 sm:p-8 space-y-6"
            >
              <CardImage image={industryImage(ind.slug)} className="card-image--wide" />
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-[#1E293B]">
                <div className="flex items-start sm:items-center gap-4">
                  <div className="p-3.5 rounded-xl bg-[#071426] border border-[#2563EB]/40 text-[#06B6D4] shrink-0">
                    <DynamicIcon name={ind.iconName} className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-xs font-mono-tech text-[#06B6D4]">
                      {ind.code}
                    </span>
                    <h2 className="text-2xl font-display font-bold text-white">
                      {ind.name}
                    </h2>
                    <p className="text-sm text-[#94A3B8] mt-1">{ind.summary}</p>
                  </div>
                </div>

                <a href={`/contact?tab=consultation&service=${encodeURIComponent(
                        `${ind.name} Sector Solution`
                      )}`}
                  className="self-start lg:self-center px-5 py-2.5 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-display font-semibold inline-flex items-center gap-2 shrink-0 cursor-pointer"
                >
                  <span>Discuss {ind.name} Scope</span>
                  <ArrowRight className="w-4 h-4 text-[#06B6D4]" />
                </a>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                {/* Typical Challenges */}
                <div className="lg:col-span-5 p-5 rounded-xl bg-[#071426] border border-[#1E293B] space-y-3">
                  <div className="text-xs font-mono-tech uppercase text-amber-300 flex items-center gap-1.5">
                    <AlertCircle className="w-4 h-4" />
                    <span>TYPICAL SECTOR CHALLENGES</span>
                  </div>
                  <ul className="space-y-2.5">
                    {ind.typicalChallenges.map((ch) => (
                      <li
                        key={ch}
                        className="text-xs text-[#CBD5E1] flex items-start gap-2.5 leading-relaxed"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-amber-400 mt-1.5 shrink-0" />
                        <span>{ch}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* RAM TECH Technological Solutions */}
                <div className="lg:col-span-5 p-5 rounded-xl bg-[#071426] border border-[#1E293B] space-y-3">
                  <div className="text-xs font-mono-tech uppercase text-[#06B6D4] flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>HOW RAM TECH TECHNOLOGIES ADDRESS THEM</span>
                  </div>
                  <ul className="space-y-2.5">
                    {ind.ramTechSolutions.map((sol) => (
                      <li
                        key={sol}
                        className="text-xs text-[#E2E8F0] flex items-start gap-2.5 leading-relaxed"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 mt-0.5 shrink-0" />
                        <span>{sol}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Recommended Products & Services */}
                <div className="lg:col-span-2 p-5 rounded-xl bg-[#071426] border border-[#1E293B] flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <div className="text-[10px] font-mono-tech uppercase text-[#94A3B8]">
                      RECOMMENDED SYSTEMS
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {ind.recommendedProducts.map((p) => (
                        <a href={'/products'}
                          key={p}
                          className="px-2 py-1 rounded bg-[#050B14] border border-[#1E293B] text-[11px] font-mono-tech text-[#06B6D4] hover:text-white cursor-pointer"
                        >
                          {p}
                        </a>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2 pt-3 border-t border-[#1E293B]">
                    <div className="text-[10px] font-mono-tech uppercase text-[#94A3B8]">
                      SERVICE DOMAINS
                    </div>
                    <div className="flex flex-col gap-1">
                      {ind.recommendedServices.map((s) => (
                        <span key={s} className="text-[11px] text-[#CBD5E1]">
                          • {s}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
