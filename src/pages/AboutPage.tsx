import React from 'react';
import {
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  Download,
  Compass,
  Cpu,
  Layers,
  Users,
  Award,
  Globe2,
} from 'lucide-react';
import { SiteConfigType } from '../config/siteConfig';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { ImageBackdrop } from '../components/ui/EditorialImage';
import { imagery } from '../config/imagery';

interface AboutPageProps {
  onNavigate: (path: string) => void;
  siteConfig: SiteConfigType;
  onDownloadProfile: () => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({
  onNavigate,
  siteConfig,
  onDownloadProfile,
}) => {
  return (
    <div className="w-full">
      <Breadcrumbs
        items={[{ name: 'About Us', path: '/about' }]}
        onNavigate={onNavigate}
      />

      {/* Hero Header */}
      <section className="image-hero bg-[#050B14] border-b border-[#1E293B] py-16 lg:py-24">
        <ImageBackdrop image={imagery.team} />
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-8 space-y-5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#071426] border border-[#1E293B] text-xs font-mono-tech text-[#06B6D4]">
                <span>CORPORATE PROFILE // MULTIDISCIPLINARY TECHNOLOGY PARTNER</span>
              </div>
              <h1 className="text-4xl sm:text-5xl font-display font-bold text-white leading-tight">
                Architecting Digital & Infrastructure Resilience for Modern Organizations
              </h1>
              <p className="text-base sm:text-lg text-[#CBD5E1] leading-relaxed">
                {siteConfig.company.overviewDescription}
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                {siteConfig.company.companyProfileDocumentAvailable && (
                  <button
                    type="button"
                    onClick={onDownloadProfile}
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-sm font-display font-semibold cursor-pointer transition-colors"
                  >
                    <Download className="w-4 h-4 text-[#06B6D4]" />
                    <span>View / Download Company Profile</span>
                  </button>
                )}
                <a href={'/contact?tab=consultation'}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#071426] hover:bg-[#0B1B32] text-white text-sm font-display font-semibold border border-[#1E293B] hover:border-[#06B6D4] cursor-pointer transition-colors"
                >
                  <span>Partner With RAM TECH</span>
                  <ArrowRight className="w-4 h-4 text-[#06B6D4]" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-4">
              <div className="p-6 rounded-2xl bg-[#071426] border border-[#1E293B] space-y-4">
                <div className="text-xs font-mono-tech uppercase text-[#06B6D4]">
                  CORPORATE IDENTITY SPECIFICATION
                </div>
                <div className="space-y-3 text-xs font-mono-tech">
                  <div className="flex justify-between py-2 border-b border-[#1E293B]">
                    <span className="text-[#94A3B8]">ENTITY NAME</span>
                    <span className="text-white font-semibold">{siteConfig.company.name}</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-[#1E293B]">
                    <span className="text-[#94A3B8]">HEADQUARTERS</span>
                    <span className="text-white">{siteConfig.company.country}</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-[#1E293B]">
                    <span className="text-[#94A3B8]">SERVICE REACH</span>
                    <span className="text-[#06B6D4]">Uganda • Africa • Global</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-[#1E293B]">
                    <span className="text-[#94A3B8]">PRACTICE AREAS</span>
                    <span className="text-white">13 Engineering Domains</span>
                  </div>
                  <div className="flex justify-between py-2">
                    <span className="text-[#94A3B8]">PRODUCT SUITE</span>
                    <span className="text-white">12 SaaS Systems</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission, Vision & Multidisciplinary Positioning */}
      <section className="bg-[#F8FAFC] text-[#0F172A] border-b border-[#E2E8F0] py-20 bg-arch-grid-light">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="p-8 rounded-2xl bg-white border border-[#E2E8F0] shadow-sm space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-[#2563EB]/10 text-[#2563EB] text-xs font-mono-tech font-semibold uppercase">
                <Compass className="w-4 h-4" />
                <span>OUR MISSION</span>
              </div>
              <h2 className="text-2xl font-display font-bold text-[#0F172A]">
                Empowering Organizations Through Reliable, Scalable Technology
              </h2>
              <p className="text-base text-[#475569] leading-relaxed">
                {siteConfig.company.mission}
              </p>
            </div>

            <div className="p-8 rounded-2xl bg-white border border-[#E2E8F0] shadow-sm space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-[#06B6D4]/15 text-[#0891B2] text-xs font-mono-tech font-semibold uppercase">
                <Globe2 className="w-4 h-4" />
                <span>OUR VISION</span>
              </div>
              <h2 className="text-2xl font-display font-bold text-[#0F172A]">
                Leading Technical Excellence Across Uganda & Africa
              </h2>
              <p className="text-base text-[#475569] leading-relaxed">
                {siteConfig.company.vision}
              </p>
            </div>
          </div>

          {/* Philosophy, Tech Approach, Innovation, Customer Success, QA */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl bg-white border border-[#E2E8F0] space-y-3">
              <div className="w-10 h-10 rounded-xl bg-[#071426] text-[#06B6D4] flex items-center justify-center">
                <Layers className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-display font-bold text-[#0F172A]">
                Business Philosophy
              </h3>
              <p className="text-sm text-[#475569] leading-relaxed">
                {siteConfig.company.businessPhilosophy}
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-[#E2E8F0] space-y-3">
              <div className="w-10 h-10 rounded-xl bg-[#071426] text-[#06B6D4] flex items-center justify-center">
                <Cpu className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-display font-bold text-[#0F172A]">
                Technology Approach
              </h3>
              <p className="text-sm text-[#475569] leading-relaxed">
                {siteConfig.company.technologyApproach}
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-[#E2E8F0] space-y-3">
              <div className="w-10 h-10 rounded-xl bg-[#071426] text-[#06B6D4] flex items-center justify-center">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-display font-bold text-[#0F172A]">
                Quality Assurance Approach
              </h3>
              <p className="text-sm text-[#475569] leading-relaxed">
                {siteConfig.company.qualityAssuranceApproach}
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-[#E2E8F0] space-y-3 md:col-span-1 lg:col-span-1">
              <div className="w-10 h-10 rounded-xl bg-[#071426] text-[#06B6D4] flex items-center justify-center">
                <Award className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-display font-bold text-[#0F172A]">
                Commitment to Innovation
              </h3>
              <p className="text-sm text-[#475569] leading-relaxed">
                {siteConfig.company.commitmentToInnovation}
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-[#E2E8F0] space-y-3 md:col-span-1 lg:col-span-2">
              <div className="w-10 h-10 rounded-xl bg-[#071426] text-[#06B6D4] flex items-center justify-center">
                <Users className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-display font-bold text-[#0F172A]">
                Commitment to Customer Success & Lifecycle Support
              </h3>
              <p className="text-sm text-[#475569] leading-relaxed">
                {siteConfig.company.commitmentToCustomerSuccess}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 8 Core Values */}
      <section className="bg-[#050B14] border-b border-[#1E293B] py-20 bg-arch-grid-dark">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-2xl space-y-2">
            <div className="text-xs font-mono-tech uppercase tracking-widest text-[#06B6D4]">
              ETHICS & ENGINEERING CULTURE
            </div>
            <h2 className="text-3xl font-display font-bold text-white">
              Our 8 Core Values
            </h2>
            <p className="text-sm text-[#94A3B8]">
              Every client engagement, software release, and physical hardware installation is governed by eight non-negotiable standards.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {siteConfig.coreValues.map((value) => (
              <div
                key={value.code}
                className="p-6 rounded-2xl bg-[#071426] border border-[#1E293B] space-y-3"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono-tech text-[#06B6D4]">
                    {value.code}
                  </span>
                  <CheckCircle2 className="w-4 h-4 text-[#2563EB]" />
                </div>
                <h3 className="text-lg font-display font-bold text-white">
                  {value.title}
                </h3>
                <p className="text-xs text-[#94A3B8] leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Target Customers Matrix */}
      <section className="bg-[#071426] border-b border-[#1E293B] py-20">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-2xl space-y-2">
            <div className="text-xs font-mono-tech uppercase tracking-widest text-[#06B6D4]">
              STAKEHOLDER ECOSYSTEM
            </div>
            <h2 className="text-3xl font-display font-bold text-white">
              Organizations & Clients We Empower
            </h2>
            <p className="text-sm text-[#94A3B8]">
              Our solutions scale from individual professionals and growing SMEs to multi-branch corporations, schools, hospitals, NGOs, and government institutions.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {siteConfig.targetCustomers.map((cust) => (
              <div
                key={cust.name}
                className="p-5 rounded-xl bg-[#050B14] border border-[#1E293B] space-y-2"
              >
                <h3 className="text-sm font-display font-bold text-white">
                  {cust.name}
                </h3>
                <p className="text-xs text-[#94A3B8] leading-relaxed">
                  {cust.focus}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Organizational Practice Structure (Honest representation without inventing individual personnel) */}
      <section className="bg-[#050B14] border-b border-[#1E293B] py-20">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-2xl space-y-2">
            <div className="text-xs font-mono-tech uppercase tracking-widest text-[#06B6D4]">
              ORGANIZATIONAL STRUCTURE & GOVERNANCE
            </div>
            <h2 className="text-3xl font-display font-bold text-white">
              Multidisciplinary Engineering Divisions
            </h2>
            <p className="text-sm text-[#94A3B8]">
              RAM TECH organizes technical delivery around four specialized engineering divisions working in concert on client projects.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-6 rounded-2xl bg-[#071426] border border-[#1E293B] space-y-3">
              <span className="text-xs font-mono-tech text-[#06B6D4]">DIVISION 01</span>
              <h3 className="text-lg font-display font-bold text-white">
                Software & SaaS Engineering
              </h3>
              <p className="text-xs text-[#94A3B8] leading-relaxed">
                Responsible for custom web, mobile, and desktop applications, API ecosystems, database engineering, and the 12 RAM TECH SaaS management products.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#071426] border border-[#1E293B] space-y-3">
              <span className="text-xs font-mono-tech text-[#06B6D4]">DIVISION 02</span>
              <h3 className="text-lg font-display font-bold text-white">
                Network, CCTV & Access Hardware
              </h3>
              <p className="text-xs text-[#94A3B8] leading-relaxed">
                Responsible for structured Cat6/Fiber cabling, enterprise Wi-Fi, server rooms, IP/Analog CCTV surveillance, and biometric door/turnstile installations.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#071426] border border-[#1E293B] space-y-3">
              <span className="text-xs font-mono-tech text-[#06B6D4]">DIVISION 03</span>
              <h3 className="text-lg font-display font-bold text-white">
                Cybersecurity, Cloud & DevOps
              </h3>
              <p className="text-xs text-[#94A3B8] leading-relaxed">
                Responsible for authorized security assessments, firewall hardening, 3-2-1 backup resilience, corporate domain/email authentication, and Docker cloud hosting.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#071426] border border-[#1E293B] space-y-3">
              <span className="text-xs font-mono-tech text-[#06B6D4]">DIVISION 04</span>
              <h3 className="text-lg font-display font-bold text-white">
                Advisory, BI & Managed Support
              </h3>
              <p className="text-xs text-[#94A3B8] leading-relaxed">
                Responsible for IT strategy consulting, business intelligence dashboards, corporate branding, and ongoing remote/on-site Managed IT SLAs.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
