import React, { useState } from 'react';
import { X, Sliders, CheckCircle2, Globe, Mail, Terminal, RotateCcw } from 'lucide-react';
import { SiteConfigType, defaultSiteConfig, type FormEndpointsConfig } from '../../config/siteConfig';
import { AccessibleModal } from '../ui/AccessibleModal';

interface ConfigInspectorModalProps {
  isOpen: boolean;
  onClose: () => void;
  siteConfig: SiteConfigType;
  onUpdateConfig: (next: SiteConfigType) => void;
}

export const ConfigInspectorModal: React.FC<ConfigInspectorModalProps> = ({
  isOpen,
  onClose,
  siteConfig,
  onUpdateConfig,
}) => {
  const [activeTab, setActiveTab] = useState<'forms' | 'contact' | 'subdomains'>('forms');
  const [savedNotice, setSavedNotice] = useState(false);

  if (!isOpen) return null;

  const triggerSaved = () => {
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2500);
  };

  const handleToggleContactConfigured = () => {
    const nextConfigured = !siteConfig.contact.isConfigured;
    onUpdateConfig({
      ...siteConfig,
      contact: {
        ...siteConfig.contact,
        isConfigured: nextConfigured,
      },
    });
    triggerSaved();
  };

  const handleResetDefaults = () => {
    onUpdateConfig(defaultSiteConfig);
    triggerSaved();
  };

  return (
    <AccessibleModal isOpen={isOpen} onClose={onClose} labelledBy="config-modal-title">
      <div className="w-full max-w-3xl bg-[#071426] border border-[#1E293B] rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="px-6 py-4 bg-[#050B14] border-b border-[#1E293B] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <Sliders className="w-5 h-5 text-[#06B6D4]" />
            <div>
              <h2
                id="config-modal-title"
                className="text-base font-display font-bold text-white"
              >
                RAM TECH — Centralized Site Configuration Inspector
              </h2>
              <p className="text-xs text-[#94A3B8] font-mono-tech">
                src/config/siteConfig.ts • Zero-Backend Static Architecture
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close configuration inspector"
            className="p-1.5 rounded-lg text-[#94A3B8] hover:text-white hover:bg-[#0B1B32] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tabs */}
        <div className="px-6 pt-3 bg-[#050B14] border-b border-[#1E293B] flex items-center gap-2 overflow-x-auto">
          <button
            type="button"
            onClick={() => setActiveTab('forms')}
            className={`px-4 py-2.5 text-xs font-mono-tech uppercase border-b-2 transition-colors cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'forms'
                ? 'border-[#06B6D4] text-white'
                : 'border-transparent text-[#94A3B8] hover:text-white'
            }`}
          >
            <Terminal className="w-3.5 h-3.5" />
            <span>Form Endpoints</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('contact')}
            className={`px-4 py-2.5 text-xs font-mono-tech uppercase border-b-2 transition-colors cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'contact'
                ? 'border-[#06B6D4] text-white'
                : 'border-transparent text-[#94A3B8] hover:text-white'
            }`}
          >
            <Mail className="w-3.5 h-3.5" />
            <span>Contact & WhatsApp Channels</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('subdomains')}
            className={`px-4 py-2.5 text-xs font-mono-tech uppercase border-b-2 transition-colors cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'subdomains'
                ? 'border-[#06B6D4] text-white'
                : 'border-transparent text-[#94A3B8] hover:text-white'
            }`}
          >
            <Globe className="w-3.5 h-3.5" />
            <span>Domain & Subdomain Links</span>
          </button>
        </div>

        {/* Body */}
        <div className="p-6 overflow-y-auto space-y-6 text-sm">
          {savedNotice && (
            <div className="p-3 rounded-lg bg-emerald-950/60 border border-emerald-500/40 text-emerald-200 text-xs flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>Runtime configuration updated. Changes are immediately reflected across the website.</span>
            </div>
          )}

          {activeTab === 'forms' && (
            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-[#050B14] border border-[#1E293B] space-y-2">
                <div className="text-xs font-mono-tech text-[#06B6D4] uppercase">
                  EXTERNAL FORM INTEGRATION ARCHITECTURE
                </div>
                <p className="text-xs text-[#CBD5E1] leading-relaxed">
                  {siteConfig.formEndpoints.provider === 'web3forms'
                    ? 'Add the public Web3Forms access key issued for your receiving email. The same key delivers general inquiries, quotes, consultations, and product demo requests. No Google sign-in is required for this website integration.'
                    : siteConfig.formEndpoints.provider === 'forminit'
                    ? 'Use one Forminit form in Public mode for contact inquiries. Email notifications must be enabled in the form’s published workflow. No private API key is needed.'
                    : 'Configure the selected provider’s submission endpoints below. Requests are sent directly from the browser.'}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 rounded-xl border border-[#334155] p-4">
                <div>
                  <label htmlFor="form-provider" className="block text-sm text-[#CBD5E1] mb-2">Form provider</label>
                  <select id="form-provider" value={siteConfig.formEndpoints.provider} onChange={(event) => {
                    onUpdateConfig({ ...siteConfig, formEndpoints: { ...siteConfig.formEndpoints, provider: event.target.value as FormEndpointsConfig['provider'] } });
                    triggerSaved();
                  }} className="w-full px-3 py-3 rounded-lg bg-[#050B14] border border-[#334155] text-white text-sm">
                    <option value="web3forms">Web3Forms (shared access key)</option><option value="forminit">Forminit (one shared form)</option><option value="formspree">Formspree</option><option value="custom">Custom provider</option>
                  </select>
                </div>
                {siteConfig.formEndpoints.provider === 'web3forms' && <div>
                  <label htmlFor="web3forms-access-key" className="block text-sm text-[#CBD5E1] mb-2">Public Web3Forms access key</label>
                  <input id="web3forms-access-key" type="text" autoComplete="off" spellCheck={false} value={siteConfig.formEndpoints.web3FormsAccessKey ?? ''} onChange={(event) => {
                    onUpdateConfig({ ...siteConfig, formEndpoints: { ...siteConfig.formEndpoints, web3FormsAccessKey: event.target.value } });
                    triggerSaved();
                  }} placeholder="Access key from your email" className="w-full px-3 py-3 rounded-lg bg-[#050B14] border border-[#334155] text-white text-sm" />
                  <p className="mt-2 text-xs text-[#94A3B8]">Leave the four contact endpoint fields empty to use https://api.web3forms.com/submit automatically. Changes here apply to this preview session.</p>
                </div>}
                {siteConfig.formEndpoints.provider === 'forminit' && <div>
                  <label htmlFor="forminit-form-id" className="block text-sm text-[#CBD5E1] mb-2">Public Forminit Form ID or endpoint</label>
                  <input id="forminit-form-id" type="text" value={siteConfig.formEndpoints.forminitFormId ?? ''} onChange={(event) => {
                    onUpdateConfig({ ...siteConfig, formEndpoints: { ...siteConfig.formEndpoints, forminitFormId: event.target.value } });
                    triggerSaved();
                  }} placeholder="Your public Form ID" className="w-full px-3 py-3 rounded-lg bg-[#050B14] border border-[#334155] text-white text-sm" />
                  <p className="mt-2 text-xs text-[#94A3B8]">One endpoint serves all four contact journeys. Individual endpoints below are optional overrides.</p>
                </div>}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono-tech text-[#94A3B8] mb-1">
                    General Contact Endpoint
                  </label>
                  <input
                    type="url"
                    value={siteConfig.formEndpoints.generalContactEndpoint}
                    onChange={(e) => {
                      onUpdateConfig({
                        ...siteConfig,
                        formEndpoints: {
                          ...siteConfig.formEndpoints,
                          generalContactEndpoint: e.target.value,
                        },
                      });
                      triggerSaved();
                    }}
                    placeholder="https://formspree.io/f/your_id"
                    className="w-full px-3 py-2 rounded-lg bg-[#050B14] border border-[#1E293B] text-white text-xs font-mono-tech"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono-tech text-[#94A3B8] mb-1">
                    Quotation Request Endpoint
                  </label>
                  <input
                    type="url"
                    value={siteConfig.formEndpoints.quotationEndpoint}
                    onChange={(e) => {
                      onUpdateConfig({
                        ...siteConfig,
                        formEndpoints: {
                          ...siteConfig.formEndpoints,
                          quotationEndpoint: e.target.value,
                        },
                      });
                      triggerSaved();
                    }}
                    placeholder="https://formspree.io/f/your_quote_id"
                    className="w-full px-3 py-2 rounded-lg bg-[#050B14] border border-[#1E293B] text-white text-xs font-mono-tech"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono-tech text-[#94A3B8] mb-1">
                    Consultation Request Endpoint
                  </label>
                  <input
                    type="url"
                    value={siteConfig.formEndpoints.consultationEndpoint}
                    onChange={(e) => {
                      onUpdateConfig({
                        ...siteConfig,
                        formEndpoints: {
                          ...siteConfig.formEndpoints,
                          consultationEndpoint: e.target.value,
                        },
                      });
                      triggerSaved();
                    }}
                    placeholder="https://formspree.io/f/your_consult_id"
                    className="w-full px-3 py-2 rounded-lg bg-[#050B14] border border-[#1E293B] text-white text-xs font-mono-tech"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono-tech text-[#94A3B8] mb-1">
                    Product Demo Request Endpoint
                  </label>
                  <input
                    type="url"
                    value={siteConfig.formEndpoints.productDemoEndpoint}
                    onChange={(e) => {
                      onUpdateConfig({
                        ...siteConfig,
                        formEndpoints: {
                          ...siteConfig.formEndpoints,
                          productDemoEndpoint: e.target.value,
                        },
                      });
                      triggerSaved();
                    }}
                    placeholder="https://formspree.io/f/your_demo_id"
                    className="w-full px-3 py-2 rounded-lg bg-[#050B14] border border-[#1E293B] text-white text-xs font-mono-tech"
                  />
                </div>
              </div>
            </div>
          )}

          {activeTab === 'contact' && (
            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-[#050B14] border border-[#1E293B] flex items-center justify-between gap-4">
                <div>
                  <div className="text-xs font-mono-tech text-[#06B6D4] uppercase">
                    CONTACT CHANNEL VISIBILITY POLICY
                  </div>
                  <p className="text-xs text-[#94A3B8] mt-1">
                    Unverified contact channels (phone, email, address, floating WhatsApp) are hidden by default so no invented details are published. Toggle below to preview configured contact channels.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleToggleContactConfigured}
                  className={`px-4 py-2 rounded-lg text-xs font-mono-tech uppercase shrink-0 cursor-pointer transition-colors ${
                    siteConfig.contact.isConfigured
                      ? 'bg-emerald-600 text-white'
                      : 'bg-[#2563EB] text-white'
                  }`}
                >
                  {siteConfig.contact.isConfigured ? 'Status: Configured' : 'Enable Preview'}
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono-tech text-[#94A3B8] mb-1">
                    Official Business Email
                  </label>
                  <input
                    type="email"
                    value={siteConfig.contact.email}
                    onChange={(e) =>
                      onUpdateConfig({
                        ...siteConfig,
                        contact: { ...siteConfig.contact, email: e.target.value },
                      })
                    }
                    placeholder="Not yet configured"
                    className="w-full px-3 py-2 rounded-lg bg-[#050B14] border border-[#1E293B] text-white text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono-tech text-[#94A3B8] mb-1">
                    Telephone Number
                  </label>
                  <input
                    type="text"
                    value={siteConfig.contact.phone}
                    onChange={(e) =>
                      onUpdateConfig({
                        ...siteConfig,
                        contact: { ...siteConfig.contact, phone: e.target.value },
                      })
                    }
                    placeholder="Not yet configured"
                    className="w-full px-3 py-2 rounded-lg bg-[#050B14] border border-[#1E293B] text-white text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono-tech text-[#94A3B8] mb-1">
                    WhatsApp Number (E.164 digits, e.g. 2567...)
                  </label>
                  <input
                    type="text"
                    value={siteConfig.contact.whatsappNumber}
                    onChange={(e) =>
                      onUpdateConfig({
                        ...siteConfig,
                        contact: { ...siteConfig.contact, whatsappNumber: e.target.value },
                      })
                    }
                    placeholder="Not yet configured"
                    className="w-full px-3 py-2 rounded-lg bg-[#050B14] border border-[#1E293B] text-white text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono-tech text-[#94A3B8] mb-1">
                    Office Address
                  </label>
                  <input
                    type="text"
                    value={siteConfig.contact.officeAddress}
                    onChange={(e) =>
                      onUpdateConfig({
                        ...siteConfig,
                        contact: { ...siteConfig.contact, officeAddress: e.target.value },
                      })
                    }
                    placeholder="Not yet configured"
                    className="w-full px-3 py-2 rounded-lg bg-[#050B14] border border-[#1E293B] text-white text-xs"
                  />
                </div>
              </div>
            </div>
          )}

          {activeTab === 'subdomains' && (
            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-[#050B14] border border-[#1E293B] space-y-2">
                <div className="text-xs font-mono-tech text-[#06B6D4] uppercase">
                  DOMAIN & SUBDOMAIN PRODUCT ROUTING
                </div>
                <p className="text-xs text-[#94A3B8]">
                  Supports configurable links for <code className="text-white">crm.[domain]</code>,{' '}
                  <code className="text-white">property.[domain]</code>,{' '}
                  <code className="text-white">fuel.[domain]</code>,{' '}
                  <code className="text-white">school.[domain]</code>,{' '}
                  <code className="text-white">sms.[domain]</code>,{' '}
                  <code className="text-white">demo.[domain]</code>, and{' '}
                  <code className="text-white">support.[domain]</code>. Product &ldquo;Launch Application&rdquo; buttons only render when an actual URL is populated.
                </p>
              </div>

              <div>
                <label className="block text-xs font-mono-tech text-[#94A3B8] mb-1">
                  Primary Corporate Domain
                </label>
                <input
                  type="text"
                  value={siteConfig.domain.primaryDomain}
                  onChange={(e) =>
                    onUpdateConfig({
                      ...siteConfig,
                      domain: { ...siteConfig.domain, primaryDomain: e.target.value },
                    })
                  }
                  className="w-full px-3 py-2 rounded-lg bg-[#050B14] border border-[#1E293B] text-white text-xs font-mono-tech"
                />
              </div>

              <div className="space-y-2.5">
                {siteConfig.domain.subdomains.map((sub, idx) => (
                  <div
                    key={sub.key}
                    className="p-3 rounded-lg bg-[#050B14] border border-[#1E293B] flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div>
                      <div className="text-xs font-mono-tech text-white">
                        {sub.subdomainPrefix}.{siteConfig.domain.primaryDomain}
                      </div>
                      <div className="text-[11px] text-[#94A3B8]">{sub.label}</div>
                    </div>
                    <input
                      type="url"
                      value={sub.url}
                      onChange={(e) => {
                        const updated = [...siteConfig.domain.subdomains];
                        updated[idx] = {
                          ...sub,
                          url: e.target.value,
                          isLive: e.target.value.trim().length > 0,
                        };
                        onUpdateConfig({
                          ...siteConfig,
                          domain: { ...siteConfig.domain, subdomains: updated },
                        });
                        triggerSaved();
                      }}
                      placeholder={`Leave blank until https://${sub.subdomainPrefix}.${siteConfig.domain.primaryDomain} is live`}
                      className="sm:w-80 px-3 py-1.5 rounded bg-[#071426] border border-[#1E293B] text-white text-xs font-mono-tech"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-[#050B14] border-t border-[#1E293B] flex items-center justify-between">
          <button
            type="button"
            onClick={handleResetDefaults}
            className="inline-flex items-center gap-1.5 text-xs font-mono-tech text-[#94A3B8] hover:text-white cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset to Strict Defaults</span>
          </button>
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-xs font-medium cursor-pointer"
          >
            Done
          </button>
        </div>
      </div>
    </AccessibleModal>
  );
};
