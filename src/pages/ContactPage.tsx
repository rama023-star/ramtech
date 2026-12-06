import { useClientReady } from '../utils/useClientReady';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Mail, Phone, MessageCircle, ChevronDown, CheckCircle2, AlertCircle, Copy } from 'lucide-react';
import type { SiteConfigType } from '../config/siteConfig';
import { imagery } from '../config/imagery';
import { servicesData } from '../data/servicesData';
import { productsData } from '../data/productsData';
import { productStatusDescriptions } from '../data/productPresentation';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { ImageBackdrop } from '../components/ui/EditorialImage';
import { prepareInquiryDraft, type InquiryDraft } from '../utils/contactInquiry';
import { resolveFormEndpoint, formSubmissionPayload, formSubmissionAccepted, formSubmissionErrorMessage } from '../utils/formSubmission';

export type ContactFormTab = 'general' | 'quote' | 'consultation' | 'demo';

interface ContactPageProps {
  initialTab?: ContactFormTab;
  initialService?: string;
  initialProduct?: string;
  onNavigate: (path: string) => void;
  siteConfig: SiteConfigType;
}

const tabs: { key: ContactFormTab; label: string; title: string; help: string }[] = [
  { key: 'general', label: 'General Inquiry', title: 'How can we help?', help: 'Ask a question or tell us what you have in mind.' },
  { key: 'quote', label: 'Request a Quote', title: 'Tell us about your project.', help: 'Describe what you need. Budget and timing details are optional.' },
  { key: 'demo', label: 'Product Demo', title: 'Explore a product with us.', help: 'Choose a product and tell us what you would like to see.' },
  { key: 'consultation', label: 'Consultation', title: 'Let’s discuss your options.', help: 'Share the problem you want to solve. We will confirm a suitable time with you.' },
];
const budgets = ['Not sure yet', 'Under UGX 2,500,000', 'UGX 2,500,000–7,500,000', 'UGX 7,500,000–20,000,000', 'UGX 20,000,000–50,000,000', 'Above UGX 50,000,000', 'Discuss an international budget'];
const timelines = ['Not sure yet', 'As soon as possible', 'Within 1–2 months', 'Within 3–6 months', 'Planning for later'];
const container = 'max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8';
const inputClass = 'w-full rounded-xl border border-[#334155] bg-[#050B14] px-4 py-3 text-base text-white placeholder-[#94A3B8] focus:border-[#06B6D4]';
const labelClass = 'block mb-2 text-sm font-semibold text-[#CBD5E1]';
const linkClass = 'inline-flex justify-center items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold border border-[#334155] bg-[#050B14] text-white hover:border-[#06B6D4] transition-colors';

export const ContactPage = ({ initialTab = 'general', initialService = '', initialProduct = '', onNavigate, siteConfig }: ContactPageProps) => {
  const clientReady = useClientReady();
  const [activeTab, setActiveTab] = useState(initialTab);
  const [fields, setFields] = useState({ fullName: '', email: '', phone: '', company: '', subject: '', service: initialService, product: initialProduct, budget: budgets[0], timeline: timelines[0], date: '', message: '', consent: false, website: '' });
  const [status, setStatus] = useState<'idle' | 'sending' | 'prepared' | 'sent' | 'error'>('idle');
  const [statusMessage, setStatusMessage] = useState('');
  const [draft, setDraft] = useState<InquiryDraft | null>(null);
  const [copyMessage, setCopyMessage] = useState('');
  const feedbackRef = useRef<HTMLDivElement>(null);
  const requestRef = useRef<AbortController | null>(null);
  const submissionRef = useRef(0);
  const contact = siteConfig.contact;
  const email = contact.isConfigured ? contact.email.trim() : '';
  const phone = contact.isConfigured ? contact.phone.trim() : '';
  const whatsapp = contact.isConfigured ? contact.whatsappNumber.replace(/\D/g, '') : '';
  const tab = tabs.find((item) => item.key === activeTab) ?? tabs[0];
  const selectedProduct = productsData.find((product) => product.name === fields.product);
  const registeringInterest = activeTab === 'demo' && (selectedProduct?.status === 'In Development' || selectedProduct?.status === 'Coming Soon');
  const formTitle = registeringInterest ? `Register interest in ${selectedProduct.name}.` : tab.title;
  const endpointKeys = { general: 'generalContactEndpoint', quote: 'quotationEndpoint', consultation: 'consultationEndpoint', demo: 'productDemoEndpoint' } as const;
  const endpoint = resolveFormEndpoint(siteConfig.formEndpoints, endpointKeys[activeTab]);
  const serviceOptions = servicesData.filter((service) => service.isPublished).map((service) => service.title);
  const productOptions = productsData.map((product) => product.name);
  const [today, setToday] = useState('');
  useEffect(() => setToday(new Intl.DateTimeFormat('en-CA', { timeZone: 'Africa/Kampala', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date())), []);

  useEffect(() => {
    submissionRef.current += 1;
    requestRef.current?.abort();
    setActiveTab(initialTab);
    setFields((previous) => ({ ...previous, ...(initialService ? { service: initialService } : {}), ...(initialProduct ? { product: initialProduct } : {}) }));
    setStatus('idle'); setDraft(null); setStatusMessage(''); setCopyMessage('');
  }, [initialTab, initialService, initialProduct]);

  useEffect(() => () => { submissionRef.current += 1; requestRef.current?.abort(); }, []);
  useEffect(() => {
    if (status === 'prepared' || status === 'sent' || status === 'error') feedbackRef.current?.focus();
  }, [status]);

  const update = <K extends keyof typeof fields>(key: K, value: (typeof fields)[K]) => {
    setFields((previous) => ({ ...previous, [key]: value }));
    setStatus('idle'); setDraft(null); setStatusMessage(''); setCopyMessage('');
  };

  const switchTab = (next: ContactFormTab) => {
    setActiveTab(next); setStatus('idle'); setDraft(null); setCopyMessage('');
    const parameters = new URLSearchParams({ tab: next });
    if (fields.service) parameters.set('service', fields.service);
    if (fields.product) parameters.set('product', fields.product);
    onNavigate(`/contact?${parameters.toString()}`);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setCopyMessage('');
    if (!fields.fullName.trim() || !fields.message.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email.trim()) || !fields.consent) {
      setStatus('error'); setStatusMessage('Please add your name, a valid email, and a message, then confirm the privacy checkbox.'); return;
    }
    if (fields.website) { setStatus('error'); setStatusMessage('We could not prepare this request. Please contact us by email or phone.'); return; }
    if (activeTab === 'consultation' && fields.date && fields.date < today) {
      setStatus('error'); setStatusMessage('Please choose today or a future date, or leave the preferred date empty.'); return;
    }

    const title = registeringInterest ? `Product Interest — ${fields.product}` : tab.label;
    const inquiry: Record<string, string> = {
      fullName: fields.fullName.trim(), email: fields.email.trim(), phone: fields.phone.trim(),
      ...(activeTab !== 'general' ? { companyName: fields.company.trim() } : { subject: fields.subject.trim() }),
      ...(activeTab === 'quote' || activeTab === 'consultation' ? { requiredService: fields.service } : {}),
      ...(activeTab === 'quote' ? { estimatedBudgetUGX: fields.budget, preferredTimeline: fields.timeline } : {}),
      ...(activeTab === 'consultation' ? { preferredConsultationDate: fields.date } : {}),
      ...(activeTab === 'demo' ? { selectedProduct: fields.product } : {}),
      message: fields.message.trim(),
    };
    const prepared = prepareInquiryDraft(email, whatsapp, title, inquiry);
    setDraft(prepared);

    if (!endpoint) {
      setStatus('prepared');
      setStatusMessage('Your request is ready. It has not been sent. Review it below, then open your email app or WhatsApp and send it there.');
      return;
    }

    setStatus('sending');
    const submission = ++submissionRef.current;
    const controller = new AbortController();
    requestRef.current = controller;
    const timeout = window.setTimeout(() => controller.abort(), 15000);
    let deliveryError = formSubmissionErrorMessage(0);
    try {
      const payload = formSubmissionPayload(siteConfig.formEndpoints, { formType: `RAM TECH — ${title}`, ...inquiry, privacyConsent: true, submittedAt: new Date().toISOString() });
      const response = await fetch(endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(payload), signal: controller.signal });
      const responseText = await response.text();
      if (submission !== submissionRef.current) return;
      if (!formSubmissionAccepted(siteConfig.formEndpoints.provider, response.ok, responseText)) {
        deliveryError = formSubmissionErrorMessage(response.status);
        throw new Error('Submission not accepted');
      }
      setStatus('sent');
      setStatusMessage(activeTab === 'consultation' || activeTab === 'demo' ? 'Your request was accepted. We will review it and contact you to confirm the next step. An appointment is not booked yet.' : 'Your request was accepted. We will review it and reply using your contact details.');
      setDraft(null);
    } catch {
      if (submission !== submissionRef.current) return;
      setStatus('error');
      setStatusMessage(deliveryError);
    } finally {
      window.clearTimeout(timeout);
      if (requestRef.current === controller) requestRef.current = null;
    }
  };

  const copyDraft = async () => {
    if (!draft) return;
    try { await navigator.clipboard.writeText(draft.body); setCopyMessage('Request copied. Paste it into your email or message.'); }
    catch { setCopyMessage('Select the request text below and copy it manually.'); }
  };

  return (
    <div>
      <Breadcrumbs items={[{ name: 'Contact', path: '/contact' }]} onNavigate={onNavigate} />
      <section className="image-hero bg-[#050B14] border-b border-[#1E293B]">
        <ImageBackdrop image={imagery.workspace} />
        <div className={`${container} py-16 lg:py-20 space-y-6`}>
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-[#06B6D4]">Talk to RAM TECH</p>
          <h1 className="text-4xl sm:text-5xl xl:text-6xl font-display font-bold leading-[1.1] max-w-3xl">Let’s talk about what you need.</h1>
          <p className="text-base sm:text-lg text-[#CBD5E1] max-w-2xl leading-relaxed">Ask a question, request a quotation, or explore a product. Tell us what you want to improve and we will discuss a suitable next step.</p>
          <div className="flex flex-col sm:flex-row flex-wrap gap-3">
            {email && <a href={`mailto:${email}`} className={linkClass}><Mail className="w-5 h-5 text-[#06B6D4]" aria-hidden="true" />Email Us</a>}
            {phone && <a href={`tel:${phone.replace(/[^+\d]/g, '')}`} className={linkClass}><Phone className="w-5 h-5 text-[#06B6D4]" aria-hidden="true" />Call RAM TECH</a>}
            {whatsapp && <a href={`https://wa.me/${whatsapp}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#047857] hover:bg-[#065F46] px-5 py-3 text-sm font-semibold text-white"><MessageCircle className="w-5 h-5" aria-hidden="true" />Chat on WhatsApp</a>}
          </div>
        </div>
      </section>

      <section className="bg-[#071426] py-16 lg:py-20 border-b border-[#1E293B]">
        <div className={`${container} grid lg:grid-cols-12 gap-8 lg:gap-10 items-start`}>
          <div className="lg:col-span-8 space-y-6">
            <div className="flex flex-wrap gap-2" role="group" aria-label="Choose your inquiry type">
              {tabs.map((item) => <button key={item.key} type="button" disabled={status === 'sending'} aria-pressed={activeTab === item.key} aria-controls="contact-request-form" onClick={() => switchTab(item.key)} className={`px-4 py-3 rounded-xl border text-sm font-semibold cursor-pointer disabled:opacity-60 ${activeTab === item.key ? 'bg-[#2563EB] border-[#3B82F6] text-white' : 'bg-[#050B14] border-[#334155] text-[#CBD5E1] hover:border-[#06B6D4]'}`}>{item.label}</button>)}
            </div>
            <div className="rounded-2xl bg-[#050B14] border border-[#1E293B] p-5 sm:p-8 space-y-7">
              <div className="space-y-3"><h2 id="contact-form-heading" className="text-2xl sm:text-3xl font-display font-bold">{formTitle}</h2><p className="text-base text-[#94A3B8] leading-relaxed">{tab.help}</p></div>
              {!endpoint && <p className="rounded-xl border border-[#334155] bg-[#071426] p-4 text-base text-[#CBD5E1] leading-relaxed">This form prepares a request for your email app or WhatsApp. You review and send the message there.</p>}
              <form id="contact-request-form" aria-labelledby="contact-form-heading" onSubmit={handleSubmit}>
                <fieldset disabled={!clientReady || status === 'sending'} className="space-y-5 disabled:opacity-70">
                  <legend className="sr-only">Your contact details and request</legend>
                  <p className="text-sm text-[#94A3B8]">Fields marked * are required.</p>
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div><label htmlFor="inquiry-name" className={labelClass}>Your name *</label><input id="inquiry-name" name="fullName" autoComplete="name" maxLength={120} required value={fields.fullName} onChange={(event) => update('fullName', event.target.value)} className={inputClass} /></div>
                    <div><label htmlFor="inquiry-email" className={labelClass}>Your email *</label><input id="inquiry-email" name="email" type="email" autoComplete="email" maxLength={254} required value={fields.email} onChange={(event) => update('email', event.target.value)} className={inputClass} /></div>
                    <div><label htmlFor="inquiry-phone" className={labelClass}>Phone or WhatsApp <span className="font-normal text-[#94A3B8]">(optional)</span></label><input id="inquiry-phone" name="phone" type="tel" autoComplete="tel" maxLength={40} value={fields.phone} onChange={(event) => update('phone', event.target.value)} className={inputClass} /></div>
                    {activeTab !== 'general' && <div><label htmlFor="inquiry-company" className={labelClass}>Organization <span className="font-normal text-[#94A3B8]">(optional)</span></label><input id="inquiry-company" name="companyName" autoComplete="organization" maxLength={160} value={fields.company} onChange={(event) => update('company', event.target.value)} className={inputClass} /></div>}
                  </div>
                  {activeTab === 'general' && <div><label htmlFor="inquiry-subject" className={labelClass}>What is this about? <span className="font-normal text-[#94A3B8]">(optional)</span></label><input id="inquiry-subject" name="subject" maxLength={160} value={fields.subject} onChange={(event) => update('subject', event.target.value)} className={inputClass} /></div>}
                  {(activeTab === 'quote' || activeTab === 'consultation') && <div><label htmlFor="inquiry-service" className={labelClass}>Service or project</label><div className="relative"><select id="inquiry-service" name="requiredService" value={fields.service} onChange={(event) => update('service', event.target.value)} className={`${inputClass} appearance-none pr-11`}><option value="">Help me choose</option>{fields.service && !serviceOptions.includes(fields.service) && <option value={fields.service}>{fields.service}</option>}{serviceOptions.map((service) => <option key={service} value={service}>{service}</option>)}</select><ChevronDown className="w-5 h-5 text-[#06B6D4] absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none" aria-hidden="true" /></div></div>}
                  {activeTab === 'demo' && <div className="space-y-3"><div><label htmlFor="inquiry-product" className={labelClass}>Product of interest</label><div className="relative"><select id="inquiry-product" name="selectedProduct" value={fields.product} onChange={(event) => update('product', event.target.value)} className={`${inputClass} appearance-none pr-11`}><option value="">Help me choose</option>{fields.product && !productOptions.includes(fields.product) && <option value={fields.product}>{fields.product}</option>}{productsData.map((product) => <option key={product.slug} value={product.name}>{product.name} — {product.status}</option>)}</select><ChevronDown className="w-5 h-5 text-[#06B6D4] absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none" aria-hidden="true" /></div></div>{selectedProduct && <p className="text-sm text-[#94A3B8] leading-relaxed">{selectedProduct.status}: {productStatusDescriptions[selectedProduct.status]}</p>}</div>}
                  {activeTab === 'quote' && <div className="grid sm:grid-cols-2 gap-5"><div><label htmlFor="inquiry-budget" className={labelClass}>Budget range <span className="font-normal text-[#94A3B8]">(optional)</span></label><div className="relative"><select id="inquiry-budget" name="budget" value={fields.budget} onChange={(event) => update('budget', event.target.value)} className={`${inputClass} appearance-none pr-11`}>{budgets.map((budget) => <option key={budget}>{budget}</option>)}</select><ChevronDown className="w-5 h-5 text-[#06B6D4] absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none" aria-hidden="true" /></div></div><div><label htmlFor="inquiry-timeline" className={labelClass}>Timeline <span className="font-normal text-[#94A3B8]">(optional)</span></label><div className="relative"><select id="inquiry-timeline" name="timeline" value={fields.timeline} onChange={(event) => update('timeline', event.target.value)} className={`${inputClass} appearance-none pr-11`}>{timelines.map((timeline) => <option key={timeline}>{timeline}</option>)}</select><ChevronDown className="w-5 h-5 text-[#06B6D4] absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none" aria-hidden="true" /></div></div></div>}
                  {activeTab === 'consultation' && <div><label htmlFor="inquiry-date" className={labelClass}>Preferred date <span className="font-normal text-[#94A3B8]">(optional)</span></label><input id="inquiry-date" name="preferredDate" type="date" min={today} value={fields.date} onChange={(event) => update('date', event.target.value)} className={`${inputClass} [color-scheme:dark]`} /><p className="mt-2 text-sm text-[#94A3B8]">A preferred date is a request. We will confirm availability with you.</p></div>}
                  <div><label htmlFor="inquiry-message" className={labelClass}>{activeTab === 'quote' ? 'Project details' : activeTab === 'demo' ? 'What would you like to see or discuss?' : 'Your message'} *</label><textarea id="inquiry-message" name="message" rows={5} required maxLength={4000} value={fields.message} onChange={(event) => update('message', event.target.value)} className={`${inputClass} resize-y`} placeholder="Tell us about your current setup, what you need, and any questions." /></div>
                  <div className="hidden" aria-hidden="true"><label htmlFor="inquiry-website">Leave this field empty</label><input id="inquiry-website" name="website" tabIndex={-1} autoComplete="off" value={fields.website} onChange={(event) => update('website', event.target.value)} /></div>
                  <label className="flex items-start gap-3 text-sm text-[#CBD5E1] leading-relaxed"><input type="checkbox" name="privacyConsent" required checked={fields.consent} onChange={(event) => update('consent', event.target.checked)} className="mt-1 h-4 w-4 shrink-0 accent-[#2563EB]" /><span>I agree that RAM TECH may use these details to respond to my request, as described in the <a href="/legal/privacy" className="text-[#38BDF8] hover:text-white underline underline-offset-4">Privacy Policy</a>. *</span></label>
                  <button type="submit" className="w-full sm:w-auto rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] px-6 py-3.5 text-sm font-semibold cursor-pointer disabled:cursor-wait disabled:opacity-60">{status === 'sending' ? 'Sending Request…' : endpoint ? registeringInterest ? 'Send Interest Request' : 'Send Request' : 'Prepare Request'}</button>
                </fieldset>
              </form>
              {(status === 'sent' || status === 'prepared' || status === 'error') && <div ref={feedbackRef} tabIndex={-1} role={status === 'error' ? 'alert' : 'status'} className={`rounded-xl border p-5 space-y-4 ${status === 'sent' ? 'border-emerald-500/40 bg-emerald-950/30' : status === 'error' ? 'border-amber-500/40 bg-amber-950/20' : 'border-[#334155] bg-[#071426]'}`}>
                <div className="flex gap-3 items-start">{status === 'sent' ? <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-1" aria-hidden="true" /> : <AlertCircle className="w-5 h-5 text-[#38BDF8] shrink-0 mt-1" aria-hidden="true" />}<div className="space-y-2"><h3 className="text-lg font-display font-semibold">{status === 'sent' ? 'Request received' : status === 'prepared' ? 'Review and send your request' : 'Please check your request'}</h3><p className="text-base text-[#CBD5E1] leading-relaxed">{statusMessage}</p></div></div>
                {draft && <div className="space-y-4"><div><label htmlFor="inquiry-draft" className={labelClass}>Your request draft</label><textarea id="inquiry-draft" readOnly rows={10} value={draft.body} className={`${inputClass} resize-y text-sm`} /></div><div className="flex flex-col sm:flex-row flex-wrap gap-3">{draft.emailUrl && <a href={draft.emailUrl} className={linkClass}><Mail className="w-4 h-4" aria-hidden="true" />Open Email App</a>}{draft.whatsappUrl && <a href={draft.whatsappUrl} target="_blank" rel="noopener noreferrer" className={linkClass}><MessageCircle className="w-4 h-4" aria-hidden="true" />Open WhatsApp</a>}<button type="button" onClick={copyDraft} className={`${linkClass} cursor-pointer`}><Copy className="w-4 h-4" aria-hidden="true" />Copy Request</button></div><p className="text-sm text-[#94A3B8]">Opening your email app or WhatsApp does not send the message. Review it and press Send there.</p><p role="status" className="text-sm text-[#38BDF8]">{copyMessage}</p></div>}
              </div>}
            </div>
          </div>

          <aside className="lg:col-span-4 space-y-6">
            <div className="rounded-2xl bg-[#050B14] border border-[#1E293B] p-6 space-y-5"><h2 className="text-xl font-display font-bold">Contact RAM TECH directly</h2><p className="text-base text-[#94A3B8] leading-relaxed">Prefer a quick conversation? Use the channel that suits you.</p>{email && <div className="space-y-2"><p className="text-sm text-[#94A3B8]">Email</p><a href={`mailto:${email}`} className="block text-base text-[#38BDF8] hover:text-white break-all">{email}</a></div>}{phone && <div className="space-y-2"><p className="text-sm text-[#94A3B8]">Phone</p><a href={`tel:${phone.replace(/[^+\d]/g, '')}`} className="text-base text-[#38BDF8] hover:text-white">{phone}</a></div>}{whatsapp && <a href={`https://wa.me/${whatsapp}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-base text-emerald-300 hover:text-white"><MessageCircle className="w-5 h-5" aria-hidden="true" />Message us on WhatsApp</a>}{contact.isConfigured && contact.businessHours && <div><h3 className="text-sm text-[#94A3B8]">Business hours</h3><p className="mt-2 text-base text-[#CBD5E1] leading-relaxed">{contact.businessHours}</p></div>}{contact.isConfigured && contact.officeAddress && <div><h3 className="text-sm text-[#94A3B8]">Office address</h3><p className="mt-2 text-base text-[#CBD5E1] leading-relaxed">{contact.officeAddress}{contact.city ? `, ${contact.city}` : ''}{contact.country ? `, ${contact.country}` : ''}</p></div>}</div>
            <div className="rounded-2xl bg-[#050B14] border border-[#1E293B] p-6 space-y-4"><h2 className="text-xl font-display font-bold">What happens next?</h2><ul className="space-y-4 text-base text-[#94A3B8] leading-relaxed"><li>We review what you need and ask for any missing details.</li><li>We discuss a suitable product, service, or approach.</li><li>For a project, we agree on the scope, quotation, and next steps.</li></ul></div>
          </aside>
        </div>
      </section>

      <section id="faqs" className="bg-[#050B14] py-16 lg:py-20"><div className={`${container} max-w-4xl space-y-8`}><h2 className="text-3xl font-display font-bold">A few helpful answers</h2>{[
        { question: 'Do I need a detailed technical specification?', answer: 'No. Start with your goals, current setup, and the problem you want to solve. We can help define the requirements.' },
        { question: 'Does requesting a demo or consultation book an appointment?', answer: 'No. It starts a discussion. We confirm a suitable date and time with you after reviewing the request.' },
        { question: 'Can I ask about more than one service?', answer: 'Yes. Choose the closest option or Help me choose, then describe the services you need in your message.' },
      ].map((faq) => <details key={faq.question} className="marketing-details rounded-xl border border-[#1E293B] bg-[#071426]"><summary className="p-5 flex items-center justify-between gap-4 cursor-pointer text-base font-semibold">{faq.question}<ChevronDown className="w-5 h-5 shrink-0 text-[#06B6D4]" aria-hidden="true" /></summary><p className="px-5 pb-5 text-base text-[#CBD5E1] leading-relaxed">{faq.answer}</p></details>)}</div></section>
    </div>
  );
};
