/** Local editorial assets. Stock images illustrate capabilities, not client work. */
export interface SiteImage {
  src: string;
  small: string;
  alt: string;
  position?: string;
}

const asset = (name: string, alt: string, position = 'center'): SiteImage => ({
  src: `${import.meta.env.BASE_URL}images/${name}.webp`,
  small: `${import.meta.env.BASE_URL}images/${name}-small.webp`,
  alt,
  position,
});

export const imagery = {
  digital: asset('digital-architecture', 'Conceptual digital infrastructure with illuminated cyan connections', '65% center'),
  software: asset('software', 'Source code displayed on a development screen'),
  infrastructure: asset('infrastructure', 'Server racks and network equipment'),
  security: asset('security', 'Digital computing infrastructure illuminated in blue'),
  surveillance: asset('surveillance', 'A mounted surveillance camera'),
  team: asset('team', 'Professionals collaborating around a table'),
  workspace: asset('workspace', 'An open contemporary office workspace'),
  education: asset('education', 'Graduates celebrating their education'),
  healthcare: asset('healthcare', 'A hospital care environment'),
  retail: asset('retail', 'The interior of a retail shop'),
  agriculture: asset('agriculture', 'Agricultural land and cultivated fields'),
  architecture: asset('architecture', 'Modern commercial buildings viewed from below'),
  logistics: asset('logistics', 'Warehouse shelves and logistics operations'),
  hospitality: asset('hospitality', 'A hotel and hospitality environment'),
  sports: asset('sports', 'Athletes competing on a running track'),
  construction: asset('construction', 'Construction professionals working on site'),
  energy: asset('energy', 'Electrical transmission infrastructure'),
  analytics: asset('analytics', 'Business charts and analytics on a screen'),
  creative: asset('creative', 'Visual design and creative communication materials'),
};

const serviceImages: Record<string, SiteImage> = {
  'software-engineering-development': imagery.software,
  'website-design-development': imagery.creative,
  'business-management-systems': imagery.analytics,
  'it-infrastructure-networking': imagery.infrastructure,
  cybersecurity: imagery.security,
  'cctv-surveillance': imagery.surveillance,
  'access-control': imagery.surveillance,
  'managed-it-services': imagery.workspace,
  'cloud-computing-hosting': imagery.infrastructure,
  'artificial-intelligence-automation': imagery.digital,
  'data-analytics-business-intelligence': imagery.analytics,
  'it-consulting': imagery.team,
  'digital-creative-services': imagery.creative,
};

const industryImages: Record<string, SiteImage> = {
  education: imagery.education,
  'real-estate': imagery.architecture,
  'retail-wholesale': imagery.retail,
  'fuel-energy': imagery.energy,
  healthcare: imagery.healthcare,
  'financial-services': imagery.analytics,
  hospitality: imagery.hospitality,
  agriculture: imagery.agriculture,
  logistics: imagery.logistics,
  government: imagery.architecture,
  ngos: imagery.team,
  sports: imagery.sports,
  construction: imagery.construction,
  smes: imagery.retail,
};

const topicImages: Record<string, SiteImage> = {
  'Software development': imagery.software,
  'Artificial intelligence': imagery.digital,
  Cybersecurity: imagery.security,
  Networking: imagery.infrastructure,
  'Cloud computing': imagery.infrastructure,
  'Business automation': imagery.analytics,
  'Digital transformation': imagery.workspace,
  'Technology insights': imagery.digital,
  'Company announcements': imagery.team,
  Websites: imagery.creative,
  'Web applications': imagery.software,
  'Enterprise systems': imagery.analytics,
  'SaaS products': imagery.digital,
  CCTV: imagery.surveillance,
  'Access control': imagery.surveillance,
  'Digital branding': imagery.creative,
  'Cloud solutions': imagery.infrastructure,
};

export const serviceImage = (slug: string) => serviceImages[slug] ?? imagery.digital;
export const industryImage = (slug: string) => industryImages[slug] ?? imagery.workspace;
export const topicImage = (category: string) => topicImages[category] ?? imagery.digital;
