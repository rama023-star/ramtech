import React from 'react';
import { X, Printer, Download, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { SiteConfigType } from '../../config/siteConfig';
import { servicesData } from '../../data/servicesData';
import { productsData } from '../../data/productsData';
import { RamTechLogo } from '../ui/RamTechLogo';
import { AccessibleModal } from '../ui/AccessibleModal';

interface CompanyProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  siteConfig: SiteConfigType;
}

export const CompanyProfileModal: React.FC<CompanyProfileModalProps> = ({
  isOpen,
  onClose,
  siteConfig,
}) => {
  if (!isOpen) return null;

  const handlePrintOrSavePdf = () => {
    window.print();
  };

  const handleDownloadTextBrief = () => {
    const content = [
      '====================================================================',
      `  ${siteConfig.company.name} — CORPORATE CAPABILITY STATEMENT`,
      `  ${siteConfig.company.tagline}`,
      '====================================================================',
      '',
      `Industry: ${siteConfig.company.industry}`,
      `Base Country: ${siteConfig.company.country}`,
      `Market Scope: ${siteConfig.company.marketScope}`,
      '',
      '1. EXECUTIVE OVERVIEW',
      siteConfig.company.shortDescription,
      '',
      '2. MISSION',
      siteConfig.company.mission,
      '',
      '3. VISION',
      siteConfig.company.vision,
      '',
      '4. CORE VALUES',
      ...siteConfig.coreValues.map((v) => `- ${v.title}: ${v.description}`),
      '',
      '5. MULTIDISCIPLINARY SERVICE ECOSYSTEM (13 DOMAINS)',
      ...servicesData.map((s, idx) => `${idx + 1}. ${s.title} — ${s.summary}`),
      '',
      '6. SOFTWARE PRODUCT ECOSYSTEM',
      ...productsData.map((p) => `- ${p.name} [${p.status}]: ${p.tagline}`),
      '',
      '====================================================================',
      `Generated from ${siteConfig.domain.primaryDomain}`,
    ].join('\n');

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'RAM_TECH_Corporate_Capability_Profile.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <AccessibleModal isOpen={isOpen} onClose={onClose} labelledBy="profile-modal-title">
      <div className="w-full max-w-4xl bg-[#071426] border border-[#1E293B] rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="px-6 py-4 bg-[#050B14] border-b border-[#1E293B] flex flex-wrap gap-4 items-center justify-between">
          <div className="flex items-center gap-3">
            <RamTechLogo variant="light" />
            <div className="hidden sm:block pl-3 border-l border-[#1E293B]">
              <h2
                id="profile-modal-title"
                className="text-sm font-display font-bold text-white"
              >
                Executive Corporate Capability Profile
              </h2>
              <p className="text-[11px] font-mono-tech text-[#06B6D4]">
                DOC-REF // RAMTECH-CAPABILITY-BRIEF
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleDownloadTextBrief}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-medium cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download Brief</span>
            </button>
            <button
              type="button"
              onClick={handlePrintOrSavePdf}
              aria-label="Print or save company profile as PDF"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0B1B32] border border-[#1E293B] hover:border-[#06B6D4] text-white text-xs font-medium cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Print / Save PDF</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close company profile"
              className="p-1.5 rounded-lg text-[#94A3B8] hover:text-white cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-8 text-sm">
          <div className="p-6 rounded-xl bg-[#050B14] border border-[#1E293B] space-y-3">
            <div className="text-xs font-mono-tech text-[#06B6D4] uppercase">
              CORPORATE IDENTITY & MANDATE
            </div>
            <h3 className="text-2xl font-display font-bold text-white">
              {siteConfig.company.name} — {siteConfig.company.tagline}
            </h3>
            <p className="text-[#CBD5E1] leading-relaxed">
              {siteConfig.company.overviewDescription}
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-3">
              <div className="p-4 rounded-lg bg-[#071426] border border-[#1E293B]">
                <div className="text-xs font-mono-tech text-[#06B6D4] uppercase mb-1">
                  OUR MISSION
                </div>
                <p className="text-xs text-[#E2E8F0] leading-relaxed">
                  {siteConfig.company.mission}
                </p>
              </div>
              <div className="p-4 rounded-lg bg-[#071426] border border-[#1E293B]">
                <div className="text-xs font-mono-tech text-[#06B6D4] uppercase mb-1">
                  OUR VISION
                </div>
                <p className="text-xs text-[#E2E8F0] leading-relaxed">
                  {siteConfig.company.vision}
                </p>
              </div>
            </div>
          </div>

          {/* 13 Service Domains */}
          <div>
            <h4 className="text-xs font-mono-tech uppercase tracking-widest text-[#06B6D4] mb-3">
              MULTIDISCIPLINARY SERVICE DOMAINS (13 PRACTICE AREAS)
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {servicesData.map((srv) => (
                <div
                  key={srv.id}
                  className="p-3.5 rounded-lg bg-[#050B14] border border-[#1E293B] flex items-start gap-2.5"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#06B6D4] shrink-0 mt-0.5" />
                  <div>
                    <div className="text-xs font-semibold text-white">{srv.title}</div>
                    <p className="text-[11px] text-[#94A3B8] mt-0.5">{srv.summary}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* SaaS Ecosystem */}
          <div>
            <h4 className="text-xs font-mono-tech uppercase tracking-widest text-[#06B6D4] mb-3">
              CONFIGURABLE SOFTWARE PRODUCT ECOSYSTEM
            </h4>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {productsData.map((prd) => (
                <div
                  key={prd.id}
                  className="p-3 rounded-lg bg-[#050B14] border border-[#1E293B]"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-white">{prd.name}</span>
                    <span className="text-[10px] font-mono-tech text-[#06B6D4]">
                      {prd.status}
                    </span>
                  </div>
                  <p className="text-[11px] text-[#94A3B8] mt-1">{prd.tagline}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="p-4 rounded-lg bg-[#050B14] border border-[#1E293B] flex items-center gap-3 text-xs text-[#94A3B8]">
            <ShieldCheck className="w-5 h-5 text-[#06B6D4] shrink-0" />
            <span>
              This corporate profile reflects verified capabilities and engineering blueprints. No unverified third-party claims or fabricated client statistics are included.
            </span>
          </div>
        </div>
      </div>
    </AccessibleModal>
  );
};
