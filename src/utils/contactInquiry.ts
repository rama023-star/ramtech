export interface InquiryDraft {
  subject: string;
  body: string;
  emailUrl: string;
  whatsappUrl: string;
}

const fieldLabels: Record<string, string> = {
  fullName: 'Name', email: 'Email', phone: 'Phone', companyName: 'Organization',
  subject: 'Subject', requiredService: 'Service or project', selectedProduct: 'Product',
  estimatedBudgetUGX: 'Budget range', preferredTimeline: 'Preferred timeline',
  preferredConsultationDate: 'Preferred consultation date', message: 'Message',
};

export function prepareInquiryDraft(
  recipient: string,
  whatsappNumber: string,
  title: string,
  fields: Record<string, string>,
): InquiryDraft {
  const subject = `RAM TECH — ${title}`;
  const body = [title, '', ...Object.entries(fields)
    .filter(([, value]) => value.trim())
    .map(([key, value]) => `${fieldLabels[key] ?? key}: ${value.trim()}`),
  ].join('\n');
  return {
    subject,
    body,
    emailUrl: recipient.trim()
      ? `mailto:${recipient.trim()}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}` : '',
    whatsappUrl: whatsappNumber.replace(/\D/g, '')
      ? `https://wa.me/${whatsappNumber.replace(/\D/g, '')}?text=${encodeURIComponent(body)}` : '',
  };
}

/** A provider may return HTTP 200 with an explicit JSON failure. */
export function providerReportsFailure(text: string): boolean {
  try {
    const result: unknown = JSON.parse(text);
    if (!result || typeof result !== 'object') return false;
    const data = result as Record<string, unknown>;
    return data.success === false || data.ok === false || Boolean(data.error);
  } catch {
    return false;
  }
}
