import React from 'react';
import { ShieldAlert, CheckCircle2, FileText } from 'lucide-react';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';

export type LegalDocType = 'privacy' | 'terms' | 'cookies' | 'accessibility';

interface LegalPageProps {
  docType: LegalDocType;
  onNavigate: (path: string) => void;
}

const legalDocs: Record<
  LegalDocType,
  {
    title: string;
    code: string;
    lastUpdated: string;
    summary: string;
    sections: { heading: string; content: string[] }[];
  }
> = {
  privacy: {
    title: 'Privacy Policy',
    code: 'LEGAL-01 // PRIVACY',
    lastUpdated: 'February 2025 (Draft Template)',
    summary:
      'Describes how RAM TECH collects, processes, and safeguards information submitted through our static corporate website and configured external form providers.',
    sections: [
      {
        heading: '1. Scope & Zero-Database Static Website Architecture',
        content: [
          'The RAM TECH corporate website is architected as a static frontend application without an internal user database, customer login portal, or payment card collection system.',
          'We only receive personal or corporate contact data when you voluntarily submit an inquiry through one of our designated forms (General Contact, Request a Quotation, Technical Consultation Request, Product Demo Request, Careers Expression of Interest, or Newsletter Subscription).',
        ],
      },
      {
        heading: '2. Categories of Information Collected via Forms',
        content: [
          'Depending on the specific form you submit, we collect: Full Name, Company/Institution Name, Email Address, Telephone Number, Selected Service or Software Product, Estimated Project Budget Bracket (in UGX/USD), Preferred Timeline or Consultation Date, and your Project Description.',
          'We explicitly instruct visitors and career applicants not to submit passwords, financial payment card details, or sensitive national identity documents through website forms.',
        ],
      },
      {
        heading: '3. External Form Providers & Data Transmission',
        content: [
          'Because this website operates without a custom backend server, online form submissions are transmitted over HTTPS to the configured form provider (such as Forminit, Formspree, or Web3Forms). The provider processes submissions and can notify authorized RAM TECH personnel. When no provider is connected, the Contact page prepares a draft that you can choose to send through your email app or WhatsApp.',
          'Data is processed strictly for responding to your inquiry, preparing requested project quotations, scheduling consultations, or delivering subscribed technology insights.',
        ],
      },
      {
        heading: '4. Data Protection & Your Rights (Uganda Data Protection & Privacy Principles)',
        content: [
          'In alignment with the Data Protection and Privacy Act of Uganda and international best practices, you have the right to request access to, correction of, or deletion of personal contact records you have submitted to RAM TECH.',
        ],
      },
    ],
  },
  terms: {
    title: 'Terms of Use',
    code: 'LEGAL-02 // TERMS',
    lastUpdated: 'February 2025 (Draft Template)',
    summary:
      'Governs access to the RAM TECH corporate website, intellectual property rights, quotation disclaimers, and external product subdomain links.',
    sections: [
      {
        heading: '1. Website Purpose & Informational Scope',
        content: [
          'The materials, architectural blueprints, and product descriptions published on the RAM TECH website are provided for informational and scoping purposes.',
          'Submitting an online quotation request or consultation request initiates a scoping discussion and does not constitute a binding service contract or confirmed appointment until a formal written agreement or confirmation is executed by both parties.',
        ],
      },
      {
        heading: '2. Intellectual Property',
        content: [
          'All original text, design systems, architectural diagrams, software wireframes, and RAM TECH brand marks displayed on this website are the intellectual property of RAM TECH unless otherwise noted.',
        ],
      },
      {
        heading: '3. Independent Product Subdomains',
        content: [
          'Links to external software applications or subdomains (such as crm.[domain], property.[domain], school.[domain], or sms.[domain]) are governed by the respective Software-as-a-Service (SaaS) subscription agreements and terms applicable to those platforms.',
        ],
      },
    ],
  },
  cookies: {
    title: 'Cookie Policy',
    code: 'LEGAL-03 // COOKIES',
    lastUpdated: 'February 2025 (Draft Template)',
    summary:
      'Explains how the RAM TECH static website minimizes browser storage and avoids invasive third-party advertising trackers.',
    sections: [
      {
        heading: '1. Minimalist Approach to Browser Storage',
        content: [
          'By default, the RAM TECH static website does not deploy third-party behavioral advertising cookies or cross-site tracking pixels.',
          'Essential UI state (such as dismissing the announcement bar or testing configuration parameters within your current browser session) is managed in memory or local session storage strictly to support user interface functionality.',
        ],
      },
      {
        heading: '2. Security & CDN Edge Cookies',
        content: [
          'When deployed behind an enterprise Content Delivery Network or Web Application Firewall (such as Cloudflare), strictly necessary security tokens may be used by the edge network to distinguish legitimate human traffic from automated bot attacks.',
        ],
      },
    ],
  },
  accessibility: {
    title: 'Accessibility Statement',
    code: 'LEGAL-04 // WCAG 2.2 AA',
    lastUpdated: 'February 2025',
    summary:
      'Details RAM TECH’s engineering commitment to digital inclusion, WCAG 2.2 AA standards, keyboard navigation, and reduced-motion support.',
    sections: [
      {
        heading: '1. Conformance Target (WCAG 2.2 Level AA)',
        content: [
          'RAM TECH is committed to ensuring our digital platforms are accessible to all users, including individuals using screen readers, keyboard-only navigation, or assistive technologies. We engineer this website toward Web Content Accessibility Guidelines (WCAG) 2.2 Level AA conformance.',
        ],
      },
      {
        heading: '2. Implemented Accessibility Engineering Features',
        content: [
          'Semantic HTML5 landmarks (<header>, <nav>, <main>, <article>, <footer>) and logical heading hierarchy (H1 through H4).',
          'High-contrast color tokens pairing Pure White (#FFFFFF) and Slate (#CBD5E1) against Deep Obsidian (#050B14) and Dark Slate (#0F172A) against Light Architectural Slate (#F8FAFC).',
          'Visible keyboard focus rings (:focus-visible) in Technology Cyan (#06B6D4) across all interactive buttons, links, and form controls.',
          'Explicit <label> associations, aria-expanded states on accordions and menus, and automatic respect for prefers-reduced-motion operating system preferences.',
        ],
      },
    ],
  },
};

export const LegalPage: React.FC<LegalPageProps> = ({ docType, onNavigate }) => {
  const doc = legalDocs[docType] || legalDocs.privacy;

  return (
    <div className="w-full">
      <Breadcrumbs
        items={[
          { name: 'Legal & Compliance', path: `/legal/${docType}` },
          { name: doc.title, path: `/legal/${docType}` },
        ]}
        onNavigate={onNavigate}
      />

      <section className="bg-[#050B14] border-b border-[#1E293B] py-16 bg-arch-grid-dark">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          {/* Legal Review Notice */}
          <div className="p-4 rounded-xl bg-amber-950/50 border border-amber-500/40 flex items-start gap-3">
            <ShieldAlert className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
            <div className="text-xs text-amber-200 space-y-1">
              <div className="font-mono-tech uppercase font-bold">
                [LEGAL DRAFT — REQUIRES REVIEW BEFORE PUBLICATION]
              </div>
              <p>
                This editable legal page accurately reflects the technical architecture of the RAM TECH website (static frontend, external form integrations, zero database). It should be reviewed and approved by RAM TECH’s legal counsel prior to commercial publication.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 text-xs font-mono-tech text-[#06B6D4]">
            <FileText className="w-4 h-4" />
            <span>{doc.code}</span>
            <span>•</span>
            <span>{doc.lastUpdated}</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-display font-bold text-white">
            {doc.title}
          </h1>

          <p className="text-base text-[#CBD5E1]">{doc.summary}</p>

          {/* Switcher between the 4 legal documents */}
          <div className="pt-2 flex flex-wrap gap-2">
            {(['privacy', 'terms', 'cookies', 'accessibility'] as LegalDocType[]).map(
              (key) => (
                <a href={`/legal/${key}`}
                  key={key}
                  className={`px-3.5 py-2 rounded-lg text-xs font-mono-tech uppercase cursor-pointer border transition-colors ${
                    docType === key
                      ? 'bg-[#2563EB] text-white border-[#3B82F6]'
                      : 'bg-[#071426] text-[#94A3B8] border-[#1E293B] hover:text-white'
                  }`}
                >
                  {legalDocs[key].title}
                </a>
              )
            )}
          </div>
        </div>
      </section>

      <section className="bg-[#F8FAFC] text-[#0F172A] py-16 bg-arch-grid-light">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          {doc.sections.map((sec) => (
            <div
              key={sec.heading}
              className="p-6 sm:p-8 rounded-2xl bg-white border border-[#E2E8F0] shadow-sm space-y-3"
            >
              <h2 className="text-xl font-display font-bold text-[#0F172A] flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-[#2563EB] shrink-0" />
                <span>{sec.heading}</span>
              </h2>
              {sec.content.map((para, i) => (
                <p
                  key={i}
                  className="text-sm sm:text-base text-[#334155] leading-relaxed"
                >
                  {para}
                </p>
              ))}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
