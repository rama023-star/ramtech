import React from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  Layers,
  ShieldCheck,
  AlertTriangle,
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { ImageBackdrop } from '../components/ui/EditorialImage';
import { topicImage } from '../config/imagery';

interface PortfolioDetailPageProps {
  slug: string;
  onNavigate: (path: string) => void;
}

export const PortfolioDetailPage: React.FC<PortfolioDetailPageProps> = ({
  slug,
  onNavigate,
}) => {
  const project = portfolioData.find((p) => p.slug === slug);

  if (!project) {
    return (
      <div className="max-w-[1380px] mx-auto px-4 py-24 text-center space-y-4">
        <h1 className="text-2xl font-display font-bold text-white">
          Project Blueprint Not Found
        </h1>
        <a href={'/portfolio'}
          className="px-5 py-2.5 rounded-lg bg-[#2563EB] text-white text-sm cursor-pointer"
        >
          Return to Portfolio
        </a>
      </div>
    );
  }

  return (
    <div className="w-full">
      <Breadcrumbs
        items={[
          { name: 'Portfolio', path: '/portfolio' },
          { name: project.title, path: `/portfolio/${project.slug}` },
        ]}
        onNavigate={onNavigate}
      />

      {/* Project Hero */}
      <section className="image-hero bg-[#050B14] border-b border-[#1E293B] py-16 lg:py-20">
        <ImageBackdrop image={topicImage(project.category)} />
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <a href={'/portfolio'}
            className="inline-flex items-center gap-1.5 text-xs font-mono-tech text-[#94A3B8] hover:text-white cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5 text-[#06B6D4]" />
            <span>BACK TO PORTFOLIO GALLERY</span>
          </a>

          <div className="flex flex-wrap items-center gap-2.5">
            <span className="px-3 py-1 rounded bg-[#2563EB]/20 border border-[#2563EB]/40 text-xs font-mono-tech text-[#06B6D4]">
              {project.code} • {project.category.toUpperCase()}
            </span>
            <span className="px-3 py-1 rounded bg-amber-500/15 border border-amber-500/30 text-xs font-mono-tech text-amber-300">
              [{project.projectTypeClassification}]
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-display font-bold text-white max-w-4xl leading-tight">
            {project.title}
          </h1>

          <p className="text-base sm:text-lg text-[#CBD5E1] max-w-3xl leading-relaxed">
            {project.description}
          </p>

          <div className="flex flex-wrap items-center gap-3.5 pt-2">
            <a href={`/contact?tab=quote&service=${encodeURIComponent(
                    `Similar Architecture: ${project.title}`
                  )}`}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-sm font-display font-semibold cursor-pointer"
            >
              <span>Request a Similar Solution</span>
              <ArrowRight className="w-4 h-4 text-[#06B6D4]" />
            </a>

            {project.liveDemoUrl && project.liveDemoUrl.trim().length > 0 && (
              <a
                href={project.liveDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-display font-semibold"
              >
                <span>Open Live Demo</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            )}
          </div>
        </div>
      </section>

      {/* Architectural Schematic Visual Preview */}
      <section className="bg-[#071426] border-b border-[#1E293B] py-14">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="p-6 sm:p-8 rounded-2xl bg-[#050B14] border border-[#1E293B] space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#1E293B]">
              <div className="flex items-center gap-2.5">
                <Layers className="w-5 h-5 text-[#06B6D4]" />
                <span className="text-sm font-mono-tech font-bold text-white">
                  {project.schematicPreview.architectureTitle}
                </span>
              </div>
              <div className="flex flex-wrap gap-3">
                {project.schematicPreview.metrics.map((m) => (
                  <div
                    key={m.label}
                    className="px-3 py-1 rounded bg-[#071426] border border-[#1E293B] text-xs font-mono-tech"
                  >
                    <span className="text-[#94A3B8]">{m.label}: </span>
                    <span className="text-[#06B6D4] font-semibold">{m.value}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {project.schematicPreview.nodes.map((node, i) => (
                <div
                  key={node.label}
                  className="p-5 rounded-xl bg-[#071426] border border-[#1E293B] space-y-2"
                >
                  <div className="flex items-center justify-between text-[10px] font-mono-tech text-[#94A3B8]">
                    <span>STAGE 0{i + 1}</span>
                    <span className="text-emerald-400 flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3" />
                      {node.status}
                    </span>
                  </div>
                  <div className="text-base font-display font-bold text-white">
                    {node.label}
                  </div>
                  <div className="text-xs font-mono-tech text-[#06B6D4]">
                    {node.sublabel}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Challenge, Proposed Solution, Features & Implementation */}
      <section className="bg-[#F8FAFC] text-[#0F172A] py-16 lg:py-24 bg-arch-grid-light">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="p-8 rounded-2xl bg-white border border-[#E2E8F0] shadow-sm space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-mono-tech uppercase text-amber-700 bg-amber-500/10 px-3 py-1 rounded font-semibold">
                <AlertTriangle className="w-4 h-4" />
                <span>BUSINESS CHALLENGE</span>
              </div>
              <h2 className="text-2xl font-display font-bold text-[#0F172A]">
                Operational Problem Addressed
              </h2>
              <p className="text-sm sm:text-base text-[#334155] leading-relaxed">
                {project.businessChallenge}
              </p>
            </div>

            <div className="p-8 rounded-2xl bg-[#071426] text-white border border-[#1E293B] shadow-sm space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-mono-tech uppercase text-[#06B6D4] bg-[#2563EB]/20 px-3 py-1 rounded font-semibold">
                <ShieldCheck className="w-4 h-4" />
                <span>PROPOSED ARCHITECTURAL SOLUTION</span>
              </div>
              <h2 className="text-2xl font-display font-bold text-white">
                How RAM TECH Engineered the Solution
              </h2>
              <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                {project.proposedSolution}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Project Features */}
            <div className="p-6 rounded-2xl bg-white border border-[#E2E8F0] space-y-4">
              <div className="text-xs font-mono-tech uppercase text-[#2563EB] font-semibold">
                KEY SYSTEM FEATURES
              </div>
              <ul className="space-y-3">
                {project.features.map((f) => (
                  <li
                    key={f}
                    className="text-xs sm:text-sm text-[#334155] flex items-start gap-2.5"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Implementation Approach */}
            <div className="p-6 rounded-2xl bg-white border border-[#E2E8F0] space-y-4">
              <div className="text-xs font-mono-tech uppercase text-[#2563EB] font-semibold">
                IMPLEMENTATION APPROACH
              </div>
              <ul className="space-y-3">
                {project.implementationApproach.map((imp, idx) => (
                  <li
                    key={imp}
                    className="text-xs sm:text-sm text-[#334155] flex items-start gap-2.5"
                  >
                    <span className="px-2 py-0.5 rounded bg-[#F1F5F9] text-xs font-mono-tech font-bold text-[#2563EB] shrink-0">
                      0{idx + 1}
                    </span>
                    <span>{imp}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Target Benchmarks & Tech Stack */}
            <div className="p-6 rounded-2xl bg-white border border-[#E2E8F0] space-y-6">
              <div className="space-y-3">
                <div className="text-xs font-mono-tech uppercase text-[#2563EB] font-semibold">
                  ARCHITECTURAL TARGET BENCHMARKS
                </div>
                <ul className="space-y-2.5">
                  {project.engineeringBenchmarks.map((b) => (
                    <li
                      key={b}
                      className="text-xs sm:text-sm text-[#334155] flex items-start gap-2.5"
                    >
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-[#E2E8F0] space-y-2">
                <div className="text-xs font-mono-tech uppercase text-[#475569]">
                  TECHNOLOGIES USED
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded bg-[#071426] text-white text-xs font-mono-tech"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
