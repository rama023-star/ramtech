import React from 'react';
import { ArrowRight, CheckCircle2, Layers, ShieldCheck } from 'lucide-react';
import { solutionsData } from '../data/solutionsData';
import { servicesData } from '../data/servicesData';
import { productsData } from '../data/productsData';
import { DynamicIcon } from '../components/ui/DynamicIcon';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { ImageBackdrop } from '../components/ui/EditorialImage';
import { imagery } from '../config/imagery';

interface SolutionsPageProps {
  onNavigate: (path: string) => void;
}

export const SolutionsPage: React.FC<SolutionsPageProps> = ({ onNavigate }) => {
  return (
    <div className="w-full">
      <Breadcrumbs
        items={[{ name: 'Solutions', path: '/solutions' }]}
        onNavigate={onNavigate}
      />

      {/* Hero Header */}
      <section className="image-hero bg-[#050B14] border-b border-[#1E293B] py-16 lg:py-24">
        <ImageBackdrop image={imagery.digital} className="image-backdrop--digital" />
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#071426] border border-[#1E293B] text-xs font-mono-tech text-[#06B6D4]">
            <span>CROSS-DOMAIN ENTERPRISE SOLUTIONS</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-display font-bold text-white max-w-4xl leading-tight">
            Integrated Software, Security & Infrastructure Blueprints
          </h1>
          <p className="text-base sm:text-lg text-[#CBD5E1] max-w-3xl leading-relaxed">
            RAM TECH combines software engineering, SaaS management systems, structured networking, and physical security into unified operational architectures—eliminating multi-vendor coordination gaps.
          </p>
        </div>
      </section>

      {/* Solutions Deep Dive */}
      <section className="bg-[#071426] py-16 lg:py-24">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {solutionsData.map((sol) => {
            const linkedServices = servicesData.filter((s) =>
              sol.includedServiceSlugs.includes(s.slug)
            );
            const linkedProducts = productsData.filter((p) =>
              sol.includedProductSlugs.includes(p.slug)
            );

            return (
              <div
                key={sol.id}
                className="rounded-2xl bg-[#050B14] border border-[#1E293B] p-6 sm:p-10 space-y-8"
              >
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-[#1E293B]">
                  <div className="space-y-2">
                    <div className="flex items-center gap-3">
                      <span className="px-2.5 py-1 rounded bg-[#2563EB]/20 border border-[#2563EB]/40 text-xs font-mono-tech text-[#06B6D4]">
                        {sol.code}
                      </span>
                      <span className="text-xs font-mono-tech text-[#94A3B8]">
                        TARGET: {sol.targetSegment}
                      </span>
                    </div>
                    <h2 className="text-2xl sm:text-3xl font-display font-bold text-white">
                      {sol.title}
                    </h2>
                    <p className="text-sm text-[#06B6D4] font-medium">
                      {sol.subtitle}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-3 shrink-0">
                    <a href={`/contact?tab=consultation&service=${encodeURIComponent(
                            sol.title
                          )}`}
                      className="px-5 py-3 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-display font-semibold inline-flex items-center gap-2 cursor-pointer"
                    >
                      <span>Schedule Architecture Review</span>
                      <ArrowRight className="w-4 h-4 text-[#06B6D4]" />
                    </a>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                  {/* Left 6 Cols: Overview, Pain Points & Outcomes */}
                  <div className="lg:col-span-6 space-y-6">
                    <p className="text-sm text-[#CBD5E1] leading-relaxed">
                      {sol.overview}
                    </p>

                    <div className="p-5 rounded-xl bg-[#071426] border border-[#1E293B] space-y-3">
                      <div className="text-xs font-mono-tech uppercase text-amber-300">
                        OPERATIONAL CHALLENGES SOLVED
                      </div>
                      <ul className="space-y-2">
                        {sol.painPointsSolved.map((pt) => (
                          <li
                            key={pt}
                            className="text-xs text-[#E2E8F0] flex items-start gap-2"
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-amber-400 mt-1.5 shrink-0" />
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="p-5 rounded-xl bg-[#071426] border border-[#1E293B] space-y-3">
                      <div className="text-xs font-mono-tech uppercase text-emerald-400">
                        EXPECTED ARCHITECTURAL OUTCOMES
                      </div>
                      <ul className="space-y-2">
                        {sol.expectedOutcomes.map((out) => (
                          <li
                            key={out}
                            className="text-xs text-[#E2E8F0] flex items-start gap-2"
                          >
                            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                            <span>{out}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Right 6 Cols: Multi-Layer Blueprint & Linked Modules */}
                  <div className="lg:col-span-6 space-y-6">
                    <div className="p-5 rounded-xl bg-[#071426] border border-[#1E293B] space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-mono-tech uppercase text-[#06B6D4] inline-flex items-center gap-1.5">
                          <Layers className="w-4 h-4" />
                          <span>SYSTEM ARCHITECTURE STACK</span>
                        </span>
                        <DynamicIcon
                          name={sol.iconName}
                          className="w-5 h-5 text-[#06B6D4]"
                        />
                      </div>

                      <div className="space-y-3">
                        {sol.architectureComponents.map((layer) => (
                          <div
                            key={layer.layer}
                            className="p-4 rounded-lg bg-[#050B14] border border-[#1E293B] space-y-1"
                          >
                            <div className="text-[10px] font-mono-tech uppercase text-[#06B6D4]">
                              {layer.layer}
                            </div>
                            <div className="text-sm font-display font-bold text-white">
                              {layer.component}
                            </div>
                            <div className="text-xs text-[#94A3B8]">
                              {layer.detail}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Linked Services & Products */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="p-4 rounded-xl bg-[#071426] border border-[#1E293B] space-y-2">
                        <div className="text-[10px] font-mono-tech uppercase text-[#94A3B8]">
                          INCLUDED SERVICE PRACTICES
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {linkedServices.map((srv) => (
                            <a href={`/services/${srv.slug}`}
                              key={srv.id}
                              className="px-2.5 py-1 rounded bg-[#050B14] hover:bg-[#2563EB] border border-[#1E293B] text-[11px] text-white transition-colors cursor-pointer"
                            >
                              {srv.shortTitle}
                            </a>
                          ))}
                        </div>
                      </div>

                      <div className="p-4 rounded-xl bg-[#071426] border border-[#1E293B] space-y-2">
                        <div className="text-[10px] font-mono-tech uppercase text-[#94A3B8]">
                          CONNECTED SAAS MODULES
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {linkedProducts.map((prd) => (
                            <a href={`/products/${prd.slug}`}
                              key={prd.id}
                              className="px-2.5 py-1 rounded bg-[#050B14] hover:bg-[#2563EB] border border-[#1E293B] text-[11px] font-mono-tech text-[#06B6D4] hover:text-white transition-colors cursor-pointer"
                            >
                              {prd.name}
                            </a>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}

          {/* Custom Blueprint Banner */}
          <div className="p-8 rounded-2xl bg-[#050B14] border border-[#2563EB]/40 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-start gap-4">
              <ShieldCheck className="w-8 h-8 text-[#06B6D4] shrink-0 mt-1" />
              <div className="space-y-1">
                <h3 className="text-xl font-display font-bold text-white">
                  Need a Custom Multi-System Integration Blueprint?
                </h3>
                <p className="text-xs sm:text-sm text-[#94A3B8]">
                  Our systems analysts can audit your current operations and design a tailored architecture combining custom software, networking, and security.
                </p>
              </div>
            </div>
            <a href={'/contact?tab=quote'}
              className="px-6 py-3.5 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-sm font-display font-semibold shrink-0 cursor-pointer"
            >
              Request Custom Proposal
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
