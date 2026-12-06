import React, { useState } from 'react';
import {
  ArrowUpRight,
  ShieldAlert,
  CheckCircle2,
  Layers,
} from 'lucide-react';
import {
  portfolioData,
  portfolioCategories,
  PortfolioCategory,
} from '../data/portfolioData';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { ImageBackdrop, CardImage } from '../components/ui/EditorialImage';
import { imagery, topicImage } from '../config/imagery';
import { providedPreviews } from '../data/providedPreviews';
import { ScreenshotPreview } from '../components/ui/ScreenshotPreview';
import { MarketingAction } from '../components/ui/MarketingAction';

interface PortfolioOverviewPageProps {
  onNavigate: (path: string) => void;
}

export const PortfolioOverviewPage: React.FC<PortfolioOverviewPageProps> = ({
  onNavigate,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<
    'All Categories' | PortfolioCategory
  >('All Categories');

  const filteredProjects = portfolioData.filter(
    (prj) =>
      selectedCategory === 'All Categories' || prj.category === selectedCategory
  );
  const filteredPreviews = providedPreviews.filter((preview) =>
    selectedCategory === 'All Categories' || preview.category === selectedCategory
  );

  return (
    <div className="w-full">
      <Breadcrumbs
        items={[{ name: 'Portfolio', path: '/portfolio' }]}
        onNavigate={onNavigate}
      />

      {/* Hero Header */}
      <section className="image-hero bg-[#050B14] border-b border-[#1E293B] py-16 lg:py-24">
        <ImageBackdrop image={imagery.software} />
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#071426] border border-[#1E293B] text-xs font-mono-tech text-[#06B6D4]">
            <span>PRODUCT PREVIEWS & PROJECT EXAMPLES</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-display font-bold text-white max-w-4xl leading-tight">
            See the interfaces behind the ideas.
          </h1>
          <p className="text-base sm:text-lg text-[#CBD5E1] max-w-3xl leading-relaxed">
            Explore product and website screenshots, then browse reference designs across software, business systems, networking, and security.
          </p>

          {/* Honest Labeling Disclosure */}
          <div className="p-4 rounded-xl bg-[#071426] border border-[#1E293B] flex items-start gap-3 max-w-3xl">
            <ShieldAlert className="w-5 h-5 text-[#06B6D4] shrink-0 mt-0.5" />
            <p className="text-xs text-[#CBD5E1] leading-relaxed">
              Explore screenshot previews first. The reference gallery below identifies internal builds, demonstration architectures, and reference blueprints separately.
            </p>
          </div>

          {/* 10 Category Filter Buttons */}
          <div className="pt-2 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setSelectedCategory('All Categories')}
              className={`px-4 py-2 rounded-lg text-xs font-mono-tech uppercase cursor-pointer border transition-all ${
                selectedCategory === 'All Categories'
                  ? 'bg-[#2563EB] text-white border-[#3B82F6]'
                  : 'bg-[#071426] text-[#94A3B8] border-[#1E293B] hover:text-white'
              }`}
            >
              All Categories ({portfolioData.length + providedPreviews.length})
            </button>
            {portfolioCategories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-2 rounded-lg text-xs font-mono-tech uppercase cursor-pointer border transition-all ${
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
      </section>

      {filteredPreviews.length > 0 && <section className="bg-[#050B14] py-16 lg:py-20 border-b border-[#1E293B]" aria-labelledby="provided-preview-heading">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="space-y-3 max-w-2xl"><p className="text-sm uppercase tracking-[0.14em] text-[#06B6D4] font-semibold">Interface previews</p><h2 id="provided-preview-heading" className="text-3xl sm:text-4xl font-display font-bold">A closer look at the work.</h2><p className="text-base text-[#94A3B8] leading-relaxed">Open each screenshot to view the complete interface at its original size.</p></div>
          <div className="grid md:grid-cols-2 gap-6">
            {filteredPreviews.map((preview) => <article key={preview.id} className="rounded-2xl border border-[#334155] bg-[#071426] p-5 sm:p-6 flex flex-col gap-5">
              <ScreenshotPreview preview={preview} compact />
              <div className="space-y-3"><p className="text-sm text-[#38BDF8]">{preview.category} · Screenshot preview</p><h3 className="text-2xl font-display font-semibold">{preview.title}</h3><p className="text-base text-[#CBD5E1] leading-relaxed">{preview.description}</p></div>
              <div className="mt-auto pt-4 border-t border-[#334155] flex flex-wrap gap-4 items-center justify-between">
                {preview.productSlug && <a href={`/products/${preview.productSlug}`} className="text-sm font-semibold text-[#38BDF8] hover:text-white hover:underline">Explore Related Product</a>}
                <MarketingAction to={`/contact?tab=consultation&service=${encodeURIComponent(preview.title)}`} onNavigate={onNavigate} secondary>Discuss a Similar Project</MarketingAction>
              </div>
            </article>)}
          </div>
        </div>
      </section>}

      {/* Filterable Project Gallery */}
      <section className="bg-[#071426] py-16 lg:py-24">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="space-y-3"><h2 className="text-3xl font-display font-bold">Reference Designs &amp; System Examples</h2><p className="text-base text-[#94A3B8]">Each example below includes its classification and proposed implementation approach.</p></div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {filteredProjects.map((project) => (
              <div
                key={project.id}
                onClick={() => onNavigate(`/portfolio/${project.slug}`)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onNavigate(`/portfolio/${project.slug}`);
                  }
                }}
                className="rounded-2xl bg-[#050B14] border border-[#1E293B] hover:border-[#06B6D4] transition-all overflow-hidden flex flex-col justify-between group cursor-pointer"
              >
                <div>
                  {/* Architectural Schematic Header */}
                  <CardImage image={topicImage(project.category)} className="card-image--flush" />
                  <div className="p-6 bg-[#071426]/60 border-b border-[#1E293B] space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="px-2.5 py-1 rounded bg-[#2563EB]/20 border border-[#2563EB]/40 text-xs font-mono-tech text-[#06B6D4]">
                        {project.category.toUpperCase()}
                      </span>
                      <span className="px-2.5 py-1 rounded bg-amber-500/15 border border-amber-500/30 text-[10px] font-mono-tech text-amber-300">
                        [{project.projectTypeClassification}]
                      </span>
                    </div>

                    {/* Interactive Schematic Preview Box */}
                    <div className="p-4 rounded-xl bg-[#050B14] border border-[#1E293B] space-y-3">
                      <div className="flex items-center justify-between text-[10px] font-mono-tech text-[#94A3B8]">
                        <span className="inline-flex items-center gap-1.5">
                          <Layers className="w-3.5 h-3.5 text-[#06B6D4]" />
                          {project.schematicPreview.architectureTitle}
                        </span>
                        <span className="text-[#06B6D4]">{project.code}</span>
                      </div>

                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                        {project.schematicPreview.nodes.map((node) => (
                          <div
                            key={node.label}
                            className="p-2.5 rounded-lg bg-[#071426] border border-[#1E293B]"
                          >
                            <div className="text-[11px] font-semibold text-white truncate">
                              {node.label}
                            </div>
                            <div className="text-[10px] text-[#94A3B8] truncate">
                              {node.sublabel}
                            </div>
                            <div className="text-[10px] font-mono-tech text-emerald-400 mt-1 flex items-center gap-1">
                              <CheckCircle2 className="w-2.5 h-2.5" />
                              {node.status}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Project Description & Tech Stack */}
                  <div className="p-6 space-y-4">
                    <h2 className="text-xl font-display font-bold text-white group-hover:text-[#06B6D4] transition-colors">
                      {project.title}
                    </h2>
                    <p className="text-xs sm:text-sm text-[#CBD5E1] leading-relaxed">
                      {project.shortSummary}
                    </p>

                    <div className="flex flex-wrap gap-1.5 pt-2">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 rounded bg-[#071426] border border-[#1E293B] text-[11px] font-mono-tech text-[#CBD5E1]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="px-6 py-4 bg-[#071426]/40 border-t border-[#1E293B] flex items-center justify-between text-xs font-mono-tech text-[#06B6D4]">
                  <span>INSPECT CHALLENGE, SOLUTION & IMPLEMENTATION</span>
                  <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
