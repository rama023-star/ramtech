import { useClientReady } from '../utils/useClientReady';
import React, { useState } from 'react';
import {
  CheckCircle2,
  AlertCircle,
  ShieldCheck,
  GraduationCap,
  Code2,
  Users,
  Award,
} from 'lucide-react';
import { SiteConfigType } from '../config/siteConfig';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { ImageBackdrop } from '../components/ui/EditorialImage';
import { imagery } from '../config/imagery';
import { resolveFormEndpoint, formSubmissionPayload, formSubmissionAccepted } from '../utils/formSubmission';

interface CareersPageProps {
  onNavigate: (path: string) => void;
  siteConfig: SiteConfigType;
}

export const CareersPage: React.FC<CareersPageProps> = ({
  onNavigate,
  siteConfig,
}) => {
  const clientReady = useClientReady();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [interestArea, setInterestArea] = useState(
    'Software Engineering (Frontend / Backend)'
  );
  const [engagementType, setEngagementType] = useState('Full-Time Opportunity');
  const [portfolioLink, setPortfolioLink] = useState('');
  const [summary, setSummary] = useState('');
  const [consent, setConsent] = useState(false);

  const [submitStatus, setSubmitStatus] = useState<
    'idle' | 'loading' | 'success' | 'unconfigured' | 'error'
  >('idle');
  const [message, setMessage] = useState('');
  const careersEndpoint = resolveFormEndpoint(siteConfig.formEndpoints, 'careersExpressionEndpoint');
  const careersEmail = siteConfig.contact.isConfigured ? siteConfig.contact.email.trim() : '';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim() || !phone.trim() || !summary.trim()) {
      setSubmitStatus('error');
      setMessage('Please complete all required expression-of-interest fields.');
      return;
    }
    if (!consent) {
      setSubmitStatus('error');
      setMessage('Please confirm the privacy consent checkbox before submitting.');
      return;
    }

    const endpoint = resolveFormEndpoint(siteConfig.formEndpoints, 'careersExpressionEndpoint');
    if (!endpoint) {
      setSubmitStatus('unconfigured');
      setMessage(
        'Online applications are currently unavailable. Please contact RAM TECH if you have a question about career opportunities.'
      );
      return;
    }

    try {
      setSubmitStatus('loading');
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(formSubmissionPayload(siteConfig.formEndpoints, {
          formType: 'RAM TECH — General Expression of Interest (Careers)',
          fullName: fullName.trim(),
          email: email.trim(),
          phone: phone.trim(),
          interestArea,
          engagementType,
          portfolioOrGithubUrl: portfolioLink.trim(),
          professionalSummary: summary.trim(),
          privacyConsent: consent,
          submittedAt: new Date().toISOString(),
        })),
      });
      if (formSubmissionAccepted(siteConfig.formEndpoints.provider, res.ok, await res.text())) {
        setSubmitStatus('success');
        setMessage(
          'Your expression of interest has been recorded. We will reach out when approved roles matching your discipline open.'
        );
      } else {
        setSubmitStatus('error');
        setMessage('Submission failed at the configured endpoint.');
      }
    } catch {
      setSubmitStatus('error');
      setMessage('Network error while connecting to the form provider.');
    }
  };

  return (
    <div className="w-full">
      <Breadcrumbs
        items={[{ name: 'Careers', path: '/careers' }]}
        onNavigate={onNavigate}
      />

      {/* Hero Header */}
      <section className="image-hero bg-[#050B14] border-b border-[#1E293B] py-16 lg:py-24">
        <ImageBackdrop image={imagery.team} />
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#071426] border border-[#1E293B] text-xs font-mono-tech text-[#06B6D4]">
            <span>ENGINEERING TALENT & PROFESSIONAL GROWTH</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-display font-bold text-white max-w-4xl leading-tight">
            Build the Future of Enterprise Technology at RAM TECH
          </h1>
          <p className="text-base sm:text-lg text-[#CBD5E1] max-w-3xl leading-relaxed">
            We value curiosity, disciplined craftsmanship, security consciousness, and ownership. Discover our engineering culture, internship pathways, and how to submit an expression of interest.
          </p>
        </div>
      </section>

      {/* Culture, Internships & Professional Development */}
      <section className="bg-[#F8FAFC] text-[#0F172A] border-b border-[#E2E8F0] py-16 lg:py-20 bg-arch-grid-light">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-6 rounded-2xl bg-white border border-[#E2E8F0] shadow-sm space-y-3">
              <div className="w-10 h-10 rounded-xl bg-[#071426] text-[#06B6D4] flex items-center justify-center">
                <Users className="w-5 h-5" />
              </div>
              <h2 className="text-lg font-display font-bold text-[#0F172A]">
                Company Culture
              </h2>
              <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                A collaborative, engineering-first environment where software developers, network technicians, and systems analysts solve real operational challenges with integrity.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-[#E2E8F0] shadow-sm space-y-3">
              <div className="w-10 h-10 rounded-xl bg-[#071426] text-[#06B6D4] flex items-center justify-center">
                <GraduationCap className="w-5 h-5" />
              </div>
              <h2 className="text-lg font-display font-bold text-[#0F172A]">
                Internship Opportunities
              </h2>
              <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                Structured practical training tracks for university and technical institute students in software development, structured cabling, CCTV, and IT support.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-[#E2E8F0] shadow-sm space-y-3">
              <div className="w-10 h-10 rounded-xl bg-[#071426] text-[#06B6D4] flex items-center justify-center">
                <Code2 className="w-5 h-5" />
              </div>
              <h2 className="text-lg font-display font-bold text-[#0F172A]">
                Career Opportunities
              </h2>
              <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                Roles across full-stack software engineering, enterprise network architecture, physical security installation, cloud DevOps, and client advisory.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-[#E2E8F0] shadow-sm space-y-3">
              <div className="w-10 h-10 rounded-xl bg-[#071426] text-[#06B6D4] flex items-center justify-center">
                <Award className="w-5 h-5" />
              </div>
              <h2 className="text-lg font-display font-bold text-[#0F172A]">
                Professional Development
              </h2>
              <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                Continuous peer code reviews, architecture workshops, security training, and hands-on exposure to modern cloud and hardware standards.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Approved Vacancies & Expression of Interest */}
      <section className="bg-[#071426] py-16 lg:py-24">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left 5 Cols: Approved Vacancies List */}
            <div className="lg:col-span-5 space-y-6">
              <div>
                <span className="text-xs font-mono-tech uppercase text-[#06B6D4]">
                  OPEN ROLES & VACANCIES
                </span>
                <h2 className="text-2xl font-display font-bold text-white mt-1">
                  Approved Career Vacancies
                </h2>
              </div>

              {siteConfig.approvedVacancies.length > 0 ? (
                <div className="space-y-4">
                  {siteConfig.approvedVacancies.map((vac) => (
                    <div
                      key={vac.id}
                      className="p-6 rounded-2xl bg-[#050B14] border border-[#1E293B] space-y-3"
                    >
                      <div className="flex items-center justify-between text-xs font-mono-tech text-[#06B6D4]">
                        <span>{vac.department}</span>
                        <span>{vac.type}</span>
                      </div>
                      <h3 className="text-lg font-display font-bold text-white">
                        {vac.title}
                      </h3>
                      <p className="text-xs text-[#CBD5E1]">{vac.summary}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="p-6 rounded-2xl bg-[#050B14] border border-[#1E293B] space-y-3">
                  <div className="inline-flex items-center gap-2 text-xs font-mono-tech text-[#06B6D4]">
                    <ShieldCheck className="w-4 h-4" />
                    <span>VERIFIED VACANCY POLICY</span>
                  </div>
                  <h3 className="text-base font-display font-bold text-white">
                    No Specific Open Vacancies Posted at This Moment
                  </h3>
                  <p className="text-xs text-[#94A3B8] leading-relaxed">
                    RAM TECH only publishes specific job openings when a vacancy has been formally approved for recruitment. {careersEndpoint ? 'You can use the expression-of-interest form to introduce your skills and interests.' : 'You can contact us with a question about future career or internship opportunities.'}
                  </p>
                </div>
              )}

              {/* Applicant Security Notice */}
              <div className="p-5 rounded-xl bg-[#050B14] border border-[#1E293B] space-y-2">
                <div className="text-xs font-mono-tech uppercase text-amber-300">
                  APPLICANT DATA PROTECTION NOTICE
                </div>
                <p className="text-xs text-[#94A3B8] leading-relaxed">
                  To protect applicant privacy across static web infrastructure, we <strong className="text-white">never request sensitive identity documents</strong> (such as National ID scans, passports, academic transcripts, or bank details) through online web forms. Share only your professional summary and public portfolio/GitHub link.
                </p>
              </div>
            </div>

            {/* Right 7 Cols: General Expression of Interest Form */}
            <div className="lg:col-span-7 p-6 sm:p-8 rounded-2xl bg-[#050B14] border border-[#1E293B] space-y-6">
              {!careersEndpoint ? (
                <div className="space-y-5" aria-labelledby="careers-intake-heading">
                  <p className="text-sm font-semibold uppercase tracking-wider text-[#06B6D4]">Career inquiries</p>
                  <h2 id="careers-intake-heading" className="text-2xl font-display font-bold">Online applications are currently unavailable.</h2>
                  <p className="text-base text-[#CBD5E1] leading-relaxed">You can contact RAM TECH about career or internship opportunities. Send a brief introduction and any questions; please do not include identity documents or bank details.</p>
                  {careersEmail ? <a href={`mailto:${careersEmail}?subject=${encodeURIComponent('RAM TECH — Careers question')}`} className="inline-flex px-5 py-3 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-base font-semibold">Email a careers question</a> : <a href="/contact" className="inline-flex px-5 py-3 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-base font-semibold">Contact RAM TECH</a>}
                </div>
              ) : <>
              <div className="border-b border-[#1E293B] pb-4">
                <span className="text-xs font-mono-tech uppercase text-[#06B6D4]">
                  TALENT NETWORK REGISTRATION
                </span>
                <h2 className="text-xl font-display font-bold text-white mt-1">
                  General Expression-of-Interest Form
                </h2>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="car-name"
                      className="block text-xs font-mono-tech text-[#CBD5E1] mb-1.5"
                    >
                      FULL NAME *
                    </label>
                    <input
                      id="car-name"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Your full name"
                      className="w-full px-4 py-3 rounded-lg bg-[#071426] border border-[#1E293B] text-white text-sm"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="car-email"
                      className="block text-xs font-mono-tech text-[#CBD5E1] mb-1.5"
                    >
                      EMAIL ADDRESS *
                    </label>
                    <input
                      id="car-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@example.com"
                      className="w-full px-4 py-3 rounded-lg bg-[#071426] border border-[#1E293B] text-white text-sm"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="car-phone"
                      className="block text-xs font-mono-tech text-[#CBD5E1] mb-1.5"
                    >
                      PHONE NUMBER *
                    </label>
                    <input
                      id="car-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+256 7..."
                      className="w-full px-4 py-3 rounded-lg bg-[#071426] border border-[#1E293B] text-white text-sm"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="car-type"
                      className="block text-xs font-mono-tech text-[#CBD5E1] mb-1.5"
                    >
                      OPPORTUNITY TYPE *
                    </label>
                    <select
                      id="car-type"
                      value={engagementType}
                      onChange={(e) => setEngagementType(e.target.value)}
                      className="w-full px-4 py-3 rounded-lg bg-[#071426] border border-[#1E293B] text-white text-sm"
                    >
                      <option value="Full-Time Opportunity">
                        Full-Time Opportunity
                      </option>
                      <option value="University / Technical Internship">
                        University / Technical Internship
                      </option>
                      <option value="Specialist Contract / Project">
                        Specialist Contract / Project Collaboration
                      </option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="car-area"
                      className="block text-xs font-mono-tech text-[#CBD5E1] mb-1.5"
                    >
                      PRIMARY DISCIPLINE *
                    </label>
                    <select
                      id="car-area"
                      value={interestArea}
                      onChange={(e) => setInterestArea(e.target.value)}
                      className="w-full px-4 py-3 rounded-lg bg-[#071426] border border-[#1E293B] text-white text-sm"
                    >
                      <option value="Software Engineering (Frontend / Backend)">
                        Software Engineering (Frontend / Backend)
                      </option>
                      <option value="IT Infrastructure, Networking & Cabling">
                        IT Infrastructure, Networking & Cabling
                      </option>
                      <option value="CCTV Surveillance & Access Control">
                        CCTV Surveillance & Access Control
                      </option>
                      <option value="Cybersecurity & Cloud DevOps">
                        Cybersecurity & Cloud DevOps
                      </option>
                      <option value="UI/UX Design & Digital Branding">
                        UI/UX Design & Digital Branding
                      </option>
                      <option value="Business Systems Analysis & Support">
                        Business Systems Analysis & Support
                      </option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="car-link"
                      className="block text-xs font-mono-tech text-[#CBD5E1] mb-1.5"
                    >
                      GITHUB / LINKEDIN / PORTFOLIO URL
                    </label>
                    <input
                      id="car-link"
                      type="url"
                      value={portfolioLink}
                      onChange={(e) => setPortfolioLink(e.target.value)}
                      placeholder="https://github.com/..."
                      className="w-full px-4 py-3 rounded-lg bg-[#071426] border border-[#1E293B] text-white text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="car-summary"
                    className="block text-xs font-mono-tech text-[#CBD5E1] mb-1.5"
                  >
                    TECHNICAL SKILLS & EXPERIENCE SUMMARY *
                  </label>
                  <textarea
                    id="car-summary"
                    rows={4}
                    required
                    value={summary}
                    onChange={(e) => setSummary(e.target.value)}
                    placeholder="Briefly describe your core technologies, projects built, or academic focus (do not paste sensitive identity numbers)..."
                    className="w-full px-4 py-3 rounded-lg bg-[#071426] border border-[#1E293B] text-white text-sm"
                  />
                </div>

                <div className="flex items-start gap-2.5">
                  <input
                    id="car-consent"
                    type="checkbox"
                    checked={consent}
                    onChange={(e) => setConsent(e.target.checked)}
                    className="mt-1 rounded border-[#334155] bg-[#071426] text-[#2563EB]"
                  />
                  <label htmlFor="car-consent" className="text-xs text-[#94A3B8]">
                    I consent to RAM TECH reviewing my expression of interest in accordance with the{' '}
                    <a href={'/legal/privacy'}
                      className="text-[#06B6D4] underline cursor-pointer"
                    >
                      Privacy Policy
                    </a>
                    . *
                  </label>
                </div>

                <button
                  type="submit"
                  disabled={!clientReady || submitStatus === 'loading'}
                  className="px-6 py-3.5 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-display font-semibold text-sm cursor-pointer"
                >
                  {submitStatus === 'loading'
                    ? 'Submitting...'
                    : 'Submit Expression of Interest'}
                </button>

                {submitStatus !== 'idle' && message && (
                  <div
                    role="status"
                    className={`p-4 rounded-xl border text-xs flex items-start gap-2.5 ${
                      submitStatus === 'success'
                        ? 'bg-emerald-950/50 border-emerald-500/40 text-emerald-200'
                        : 'bg-amber-950/60 border-amber-500/40 text-amber-200'
                    }`}
                  >
                    {submitStatus === 'success' ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    ) : (
                      <AlertCircle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                    )}
                    <div className="space-y-1">
                      <p>{message}</p>
                    </div>
                  </div>
                )}
              </form>
              </>}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
