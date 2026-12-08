import { useClientReady } from '../../utils/useClientReady';
import React, { useEffect, useRef, useState } from 'react';
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  CheckCircle2,
  AlertCircle,
  Sliders,
  Download,
  Shield,
} from 'lucide-react';
import { RamTechLogo } from '../ui/RamTechLogo';
import { SiteConfigType } from '../../config/siteConfig';
import { productsData } from '../../data/productsData';
import { resolveFormEndpoint, formSubmissionPayload, formSubmissionAccepted } from '../../utils/formSubmission';

interface FooterProps {
  onNavigate: (path: string) => void;
  siteConfig: SiteConfigType;
  onOpenConfigModal?: () => void;
  onDownloadProfile: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  siteConfig,
  onOpenConfigModal,
  onDownloadProfile,
}) => {
  const clientReady = useClientReady();
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterConsent, setNewsletterConsent] = useState(false);
  const [newsletterStatus, setNewsletterStatus] = useState<
    'idle' | 'submitting' | 'success' | 'unconfigured' | 'error'
  >('idle');
  const [newsletterMessage, setNewsletterMessage] = useState('');
  const [newsletterWebsite, setNewsletterWebsite] = useState('');
  const newsletterRequest = useRef<AbortController | null>(null);
  useEffect(() => () => newsletterRequest.current?.abort(), []);

  const currentYear = new Date().getFullYear();

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterRequest.current) return;
    if (newsletterWebsite) {
      setNewsletterStatus('error');
      setNewsletterMessage('We could not process this request. Please contact us directly.');
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(newsletterEmail.trim())) {
      setNewsletterStatus('error');
      setNewsletterMessage('Please enter a valid corporate or personal email address.');
      return;
    }
    if (!newsletterConsent) {
      setNewsletterStatus('error');
      setNewsletterMessage('Please confirm privacy consent to subscribe.');
      return;
    }

    const endpoint = resolveFormEndpoint(siteConfig.formEndpoints, 'newsletterEndpoint');
    if (!endpoint) {
      setNewsletterStatus('unconfigured');
      setNewsletterMessage(
        'Newsletter sign-up is not available yet. Please email us if you would like to request updates.'
      );
      return;
    }

    const controller = new AbortController();
    newsletterRequest.current = controller;
    const timeout = window.setTimeout(() => controller.abort(), 15000);
    try {
      setNewsletterStatus('submitting');
      setNewsletterMessage('');
      const res = await fetch(endpoint, {
        method: 'POST',
        signal: controller.signal,
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(formSubmissionPayload(siteConfig.formEndpoints, {
          formType: 'RAM TECH Newsletter Subscription',
          email: newsletterEmail.trim(),
          consent: newsletterConsent,
          timestamp: new Date().toISOString(),
        })),
      });
      if (formSubmissionAccepted(siteConfig.formEndpoints.provider, res.ok, await res.text())) {
        setNewsletterStatus('success');
        setNewsletterMessage('Thank you. Your request for RAM TECH updates has been received.');
        setNewsletterEmail('');
        setNewsletterConsent(false);
      } else {
        setNewsletterStatus('error');
        setNewsletterMessage('Your request was not accepted. Please try again later or contact us by email.');
      }
    } catch {
      setNewsletterStatus('error');
      setNewsletterMessage('We could not confirm your request was received. Please try again later or email us directly.');
    } finally {
      window.clearTimeout(timeout);
      if (newsletterRequest.current === controller) newsletterRequest.current = null;
    }
  };

  const hasSocialLinks = Object.values(siteConfig.socialLinks).some((val) => val.trim() !== '');

  return (
    <footer className="bg-[#050B14] border-t border-[#1E293B] text-[#94A3B8]">
      {/* Newsletter & Executive Action Strip */}
      <div className="border-b border-[#1E293B] bg-[#071426]/70">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-2">
              <div className="inline-flex items-center gap-2 text-xs font-mono-tech uppercase tracking-widest text-[#06B6D4]">
                <span>NEWS & UPDATES</span>
              </div>
              <h3 className="text-2xl font-display font-bold text-white">
                Stay up to date with RAM TECH
              </h3>
              <p className="text-base text-[#94A3B8] max-w-xl leading-relaxed">
                Request technology insights, company news, and product updates in your inbox.
              </p>
            </div>

            <div className="lg:col-span-6">
              <form onSubmit={handleNewsletterSubmit} className="space-y-3" noValidate aria-label="Subscribe to RAM TECH updates" aria-busy={newsletterStatus === 'submitting'}>
                <div className="flex flex-col sm:flex-row gap-3">
                  <div className="flex-1">
                    <label htmlFor="footer-newsletter-email" className="sr-only">
                      Email address
                    </label>
                    <input
                      id="footer-newsletter-email"
                      type="email"
                      name="email"
                      autoComplete="email"
                      maxLength={254}
                      disabled={newsletterStatus === 'submitting'}
                      aria-describedby="footer-newsletter-feedback"
                      required
                      value={newsletterEmail}
                      onChange={(e) => {
                        setNewsletterEmail(e.target.value);
                        if (newsletterStatus !== 'idle') setNewsletterStatus('idle');
                      }}
                      placeholder="Enter your email address"
                      className="w-full px-4 py-3 rounded-xl bg-[#050B14] border border-[#334155] text-white placeholder-[#94A3B8] text-base focus:border-[#06B6D4] disabled:opacity-60"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={!clientReady || newsletterStatus === 'submitting'}
                    className="inline-flex items-center justify-center px-6 py-3 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-semibold text-base transition-colors cursor-pointer shrink-0 disabled:opacity-60 disabled:cursor-wait"
                  >
                    <span>
                      {newsletterStatus === 'submitting' ? 'Subscribing…' : 'Subscribe'}
                    </span>
                  </button>
                </div>

                <div className="hidden" aria-hidden="true"><label htmlFor="footer-newsletter-website">Leave this field empty</label><input id="footer-newsletter-website" name="website" tabIndex={-1} autoComplete="off" value={newsletterWebsite} onChange={(event) => setNewsletterWebsite(event.target.value)} /></div>
                <div className="flex items-start gap-2.5">
                  <input
                    id="footer-newsletter-consent"
                    type="checkbox"
                    required
                    disabled={newsletterStatus === 'submitting'}
                    checked={newsletterConsent}
                    onChange={(e) => { setNewsletterConsent(e.target.checked); if (newsletterStatus !== 'idle') { setNewsletterStatus('idle'); setNewsletterMessage(''); } }}
                    className="mt-1 rounded border-[#334155] bg-[#050B14] text-[#2563EB] focus:ring-[#06B6D4]"
                  />
                  <label htmlFor="footer-newsletter-consent" className="text-sm text-[#94A3B8] leading-relaxed">
                    I consent to receive technology insights and company announcements from RAM TECH in accordance with the{' '}
                    <a href={'/legal/privacy'}
                      className="text-[#06B6D4] hover:underline cursor-pointer"
                    >
                      Privacy Policy
                    </a>
                    .
                  </label>
                </div>

                <div id="footer-newsletter-feedback" role="status" aria-live="polite" aria-atomic="true">
                {newsletterStatus !== 'idle' && newsletterMessage && (
                  <div
                    className={`p-3 rounded-lg border text-xs flex items-start gap-2 ${
                      newsletterStatus === 'success'
                        ? 'bg-emerald-950/50 border-emerald-500/40 text-emerald-200'
                        : newsletterStatus === 'unconfigured'
                        ? 'bg-amber-950/50 border-amber-500/40 text-amber-200'
                        : 'bg-red-950/50 border-red-500/40 text-red-200'
                    }`}
                  >
                    {newsletterStatus === 'success' ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    ) : (
                      <AlertCircle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                    )}
                    <div className="space-y-1">
                      <p>{newsletterMessage}</p>
                    </div>
                  </div>
                )}
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* Main Multi-Column Footer */}
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand Column (4 Cols) */}
          <div className="lg:col-span-4 space-y-5">
            <a href={'/'}
              className="text-left cursor-pointer"
            >
              <RamTechLogo variant="light" showTagline />
            </a>
            <p className="text-sm text-[#94A3B8] leading-relaxed">
              {siteConfig.company.shortDescription}
            </p>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-[#0B1B32] border border-[#1E293B] text-xs font-mono-tech text-[#CBD5E1]">
              <Shield className="w-3.5 h-3.5 text-[#06B6D4]" />
              <span>Uganda • Africa • International Markets</span>
            </div>

            {/* Configured Contact Details (Only rendered when genuine contact details are configured) */}
            {siteConfig.contact.isConfigured ? (
              <div className="pt-2 space-y-2 text-xs text-[#CBD5E1] border-t border-[#1E293B]">
                {siteConfig.contact.email && (
                  <div className="flex items-center gap-2">
                    <Mail className="w-3.5 h-3.5 text-[#06B6D4]" />
                    <a
                      href={`mailto:${siteConfig.contact.email}`}
                      className="hover:text-white transition-colors"
                    >
                      {siteConfig.contact.email}
                    </a>
                  </div>
                )}
                {siteConfig.contact.phone && (
                  <div className="flex items-center gap-2">
                    <Phone className="w-3.5 h-3.5 text-[#06B6D4]" />
                    <a
                      href={`tel:${siteConfig.contact.phone.replace(/[^+\d]/g, '')}`}
                      className="hover:text-white transition-colors"
                    >
                      {siteConfig.contact.phone}
                    </a>
                  </div>
                )}
                {siteConfig.contact.officeAddress && (
                  <div className="flex items-start gap-2">
                    <MapPin className="w-3.5 h-3.5 text-[#06B6D4] shrink-0 mt-0.5" />
                    <span>
                      {siteConfig.contact.officeAddress}, {siteConfig.contact.city},{' '}
                      {siteConfig.contact.country}
                    </span>
                  </div>
                )}
                {siteConfig.contact.businessHours && (
                  <div className="flex items-center gap-2">
                    <Clock className="w-3.5 h-3.5 text-[#06B6D4]" />
                    <span>{siteConfig.contact.businessHours}</span>
                  </div>
                )}
              </div>
            ) : (
              <div className="p-3.5 rounded-lg bg-[#071426] border border-[#1E293B] text-xs space-y-1.5">
                <div className="font-mono-tech text-[#06B6D4] flex items-center justify-between">
                  <span>DIRECT INQUIRY PORTAL</span>
                  {onOpenConfigModal && <button
                    type="button"
                    onClick={onOpenConfigModal}
                    className="inline-flex items-center gap-1 text-[10px] text-[#94A3B8] hover:text-white cursor-pointer"
                  >
                    <Sliders className="w-3 h-3" />
                    <span>Configure</span>
                  </button>}
                </div>
                <p className="text-[#94A3B8]">
                  Headquartered in {siteConfig.company.country}. Use our online consultation and quotation forms to connect with our engineering desk.
                </p>
              </div>
            )}

            {/* Social Media Links (Only when configured) */}
            {hasSocialLinks && (
              <div className="flex items-center gap-3 pt-2">
                {Object.entries(siteConfig.socialLinks).map(([platform, url]) =>
                  url ? (
                    <a
                      key={platform}
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-2.5 py-1.5 rounded bg-[#0B1B32] border border-[#1E293B] text-xs font-mono-tech uppercase text-[#CBD5E1] hover:text-white hover:border-[#06B6D4] transition-colors"
                    >
                      {platform}
                    </a>
                  ) : null
                )}
              </div>
            )}
          </div>

          {/* Column 1: Company */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-mono-tech uppercase tracking-widest text-white font-semibold">
              Company
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href={'/about'}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  About Us
                </a>
              </li>
              <li>
                <a href={'/solutions'}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Enterprise Solutions
                </a>
              </li>
              <li>
                <a href={'/industries'}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Industries Served
                </a>
              </li>
              <li>
                <a href={'/portfolio'}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Portfolio & Blueprints
                </a>
              </li>
              <li>
                <a href={'/careers'}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Careers
                </a>
              </li>
              <li>
                <a href={'/contact'}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Column 2: Services */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-mono-tech uppercase tracking-widest text-white font-semibold">
              Services
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href={'/services/software-engineering-development'}
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  Software Development
                </a>
              </li>
              <li>
                <a href={'/services/business-management-systems'}
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  Business Systems
                </a>
              </li>
              <li>
                <a href={'/services/it-infrastructure-networking'}
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  IT Infrastructure
                </a>
              </li>
              <li>
                <a href={'/services/cybersecurity'}
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  Cybersecurity
                </a>
              </li>
              <li>
                <a href={'/services/cctv-surveillance'}
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  CCTV & Surveillance
                </a>
              </li>
              <li>
                <a href={'/services/cloud-computing-hosting'}
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  Cloud Solutions
                </a>
              </li>
              <li>
                <a href={'/services/it-consulting'}
                  className="hover:text-white transition-colors cursor-pointer text-left"
                >
                  IT Consulting
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Products */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-mono-tech uppercase tracking-widest text-white font-semibold">
              Products
            </h4>
            <ul className="space-y-2.5 text-sm">
              {productsData.slice(0, 7).map((prd) => (
                <li key={prd.id}>
                  <a href={`/products/${prd.slug}`}
                    className="hover:text-white transition-colors cursor-pointer inline-flex items-center gap-1.5 text-left"
                  >
                    <span>{prd.name}</span>
                    <span className="text-[10px] font-mono-tech text-[#06B6D4]">
                      [{prd.status === 'Available' ? 'LIVE' : prd.status.toUpperCase()}]
                    </span>
                  </a>
                </li>
              ))}
              <li>
                <a href={'/products'}
                  className="text-xs font-mono-tech text-[#06B6D4] hover:text-white cursor-pointer"
                >
                  View All 12 Products →
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Resources & Legal */}
          <div className="lg:col-span-2 space-y-6">
            <div className="space-y-3">
              <h4 className="text-xs font-mono-tech uppercase tracking-widest text-white font-semibold">
                Resources
              </h4>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <a href={'/insights'}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    Insights & Articles
                  </a>
                </li>
                <li>
                  <a href={'/contact#faqs'}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    FAQs
                  </a>
                </li>
                {siteConfig.company.companyProfileDocumentAvailable && (
                  <li>
                    <button
                      type="button"
                      onClick={onDownloadProfile}
                      className="hover:text-white text-[#06B6D4] transition-colors cursor-pointer inline-flex items-center gap-1.5 text-left"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Company Profile</span>
                    </button>
                  </li>
                )}
                <li>
                  <a href={'/contact?tab=consultation'}
                    className="hover:text-white transition-colors cursor-pointer text-left"
                  >
                    Request Consultation
                  </a>
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <h4 className="text-xs font-mono-tech uppercase tracking-widest text-white font-semibold">
                Legal
              </h4>
              <ul className="space-y-2 text-xs">
                <li>
                  <a href={'/legal/privacy'}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a href={'/legal/terms'}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    Terms of Use
                  </a>
                </li>
                <li>
                  <a href={'/legal/cookies'}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    Cookie Policy
                  </a>
                </li>
                <li>
                  <a href={'/legal/accessibility'}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    Accessibility Statement
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Domain Architecture Bar */}
        <div className="mt-14 pt-8 border-t border-[#1E293B] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#64748B]">
          <div>
            © {currentYear} {siteConfig.company.name}. All rights reserved.{' '}
            <span className="text-[#94A3B8]">{siteConfig.company.tagline}</span>
          </div>
          <div className="flex items-center gap-4 font-mono-tech">
           /* <span>DOMAIN: {siteConfig.domain.primaryDomain}</span>*/
            {onOpenConfigModal && <><span>•</span>
            <button
              type="button"
              onClick={onOpenConfigModal}
              className="text-[#06B6D4] hover:underline cursor-pointer"
            >
              System Config & Endpoints
            </button></>}
          </div>
        </div>
      </div>
    </footer>
  );
};
