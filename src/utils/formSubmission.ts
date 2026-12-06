import type { FormEndpointsConfig } from '../config/siteConfig';

type EndpointKey = 'generalContactEndpoint' | 'quotationEndpoint' | 'consultationEndpoint' |
  'productDemoEndpoint' | 'careersExpressionEndpoint' | 'newsletterEndpoint';

/** Accept only public identifiers and official submission URLs, never API keys. */
export function forminitEndpoint(formIdOrUrl: string): string {
  const raw = formIdOrUrl.trim();
  if (!raw) return '';
  let id = raw;
  if (raw.includes('://')) {
    try {
      const url = new URL(raw);
      if (url.protocol !== 'https:' || url.hostname !== 'forminit.com' || url.username || url.password || url.port || url.search || url.hash) return '';
      const match = url.pathname.match(/^\/f\/([A-Za-z0-9_-]+)\/?$/);
      if (!match) return '';
      id = match[1];
    } catch { return ''; }
  }
  if (!/^[A-Za-z0-9_-]+$/.test(id) || /^sk_/i.test(id) || /YOUR[_-](FORM[_-])?ID/i.test(id)) return '';
  return `https://forminit.com/f/${id}`;
}

export function resolveFormEndpoint(config: FormEndpointsConfig, key: EndpointKey): string {
  if (config.provider === 'web3forms') {
    if (!web3FormsAccessKey(config.web3FormsAccessKey ?? '')) return '';
    const override = config[key].trim();
    if (!override && (key === 'careersExpressionEndpoint' || key === 'newsletterEndpoint')) return '';
    // Never send the access key to an endpoint left over from another provider.
    if (override && override !== 'https://api.web3forms.com/submit') return '';
    return 'https://api.web3forms.com/submit';
  }
  if (config.provider !== 'forminit') return config[key].trim();
  const override = config[key].trim();
  if (override) return forminitEndpoint(override);
  // One free-tier form handles the four contact journeys. Additional signup forms remain opt-in.
  if (key === 'careersExpressionEndpoint' || key === 'newsletterEndpoint') return '';
  return forminitEndpoint(config.forminitFormId ?? '');
}

export function web3FormsAccessKey(value: string): string {
  const key = value.trim();
  return /^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/i.test(key) ? key : '';
}

interface SenderBlock { type: 'sender'; properties: Record<string, string> }
interface ValueBlock { type: 'text' | 'date' | 'checkbox'; name: string; value: string }

const blockNames: Record<string, string> = {
  formType: 'inquiry_type', phone: 'contact_phone', requiredService: 'service',
  selectedProduct: 'product', estimatedBudgetUGX: 'budget', preferredTimeline: 'timeline',
  preferredConsultationDate: 'preferred_date', privacyConsent: 'privacy_consent',
  submittedAt: 'submitted_at',
};

/** Forminit stores typed blocks rather than the flat JSON used by other providers. */
export function toForminitPayload(payload: Record<string, unknown>): { blocks: (SenderBlock | ValueBlock)[] } {
  const properties: Record<string, string> = {};
  const senderKeys = { email: 'email', fullName: 'fullName', firstName: 'firstName', lastName: 'lastName', companyName: 'company' };
  for (const [key, property] of Object.entries(senderKeys)) {
    if (typeof payload[key] === 'string' && payload[key].trim()) properties[property] = payload[key].trim();
  }
  // Retain any local or international phone as text; only send E.164 values to the validated sender field.
  const phone = typeof payload.phone === 'string' ? payload.phone.replace(/[\s().-]/g, '') : '';
  if (/^\+[1-9]\d{6,14}$/.test(phone)) properties.phone = phone;
  const blocks: (SenderBlock | ValueBlock)[] = Object.keys(properties).length ? [{ type: 'sender', properties }] : [];
  const skipped = new Set([...Object.keys(senderKeys), 'access_key']);
  for (const [key, value] of Object.entries(payload)) {
    if (skipped.has(key) || value === null || value === undefined || !['string', 'number', 'boolean'].includes(typeof value)) continue;
    const text = String(value).trim();
    if (!text) continue;
    const type = key === 'privacyConsent' ? 'checkbox' : key === 'preferredConsultationDate' || key === 'submittedAt' ? 'date' : 'text';
    blocks.push({ type, name: blockNames[key] ?? key.replace(/[^A-Za-z0-9_-]/g, '_'), value: text });
  }
  return { blocks };
}

export function formSubmissionPayload(config: FormEndpointsConfig, payload: Record<string, unknown>): Record<string, unknown> {
  if (config.provider === 'forminit') return toForminitPayload(payload);
  if (config.provider === 'web3forms') {
    const subject = typeof payload.subject === 'string' && payload.subject.trim() ? payload.subject.trim()
      : typeof payload.formType === 'string' ? payload.formType : 'RAM TECH Website Inquiry';
    return { ...payload, subject, from_name: 'RAM TECH Website', botcheck: payload.botcheck === true,
      access_key: web3FormsAccessKey(config.web3FormsAccessKey ?? '') };
  }
  return payload;
}

export function formSubmissionAccepted(provider: FormEndpointsConfig['provider'], ok: boolean, text: string): boolean {
  if (!ok) return false;
  let data: Record<string, unknown>;
  try {
    const parsed: unknown = JSON.parse(text);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return provider !== 'forminit' && provider !== 'web3forms';
    data = parsed as Record<string, unknown>;
  } catch { return provider !== 'forminit' && provider !== 'web3forms'; }
  if (data.success === false || data.ok === false || data.error) return false;
  if (provider === 'web3forms') return data.success === true;
  if (provider !== 'forminit') return true;
  const submission = data.submission;
  return data.success === true && Boolean(submission && typeof submission === 'object' &&
    'hashId' in submission && typeof submission.hashId === 'string' && submission.hashId);
}

export function formSubmissionErrorMessage(status: number): string {
  if (status === 429) return 'Too many requests were received. Please try again later, or contact us by email or WhatsApp below.';
  if (status === 403) return 'Online submissions are currently unavailable. Your request has not been accepted. Please use email or WhatsApp below.';
  if (status === 400) return 'Your request was not accepted. Please check the details you entered, or use email or WhatsApp below.';
  return 'We could not confirm that your request was received. Your details are still here. You can use the draft below to contact us by email or WhatsApp.';
}
