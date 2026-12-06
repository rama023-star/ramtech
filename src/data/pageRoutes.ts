import { servicesData } from './servicesData';
import { productsData } from './productsData';
import { portfolioData } from './portfolioData';
import { insightsData } from './insightsData';
import { productPresentation } from './productPresentation';
import { serviceDescriptions } from './serviceDescriptions';
import { productScreenshot } from './providedPreviews';
import type { SEOConfig } from '../utils/seoManager';

// Keep search titles concise while the full editorial headings remain on the page.
const searchTitles: Record<string, string> = {
  'ram-crm': 'RAM CRM: Customer & sales management',
  'ram-property': 'RAM Property: Property & rent management',
  'ram-school': 'RAM School: Student records, results & fees',
  'ram-pos': 'RAM POS: Point of sale & stock management',
  'ram-sms': 'RAM SMS: Bulk messaging & customer alerts',
  'ram-fuel': 'RAM Fuel: Fuel station management preview',
  'ram-inventory': 'RAM Inventory: Stock & warehouse management',
  'ram-hr': 'RAM HR: Staff, attendance & payroll preview',
  'ram-erp': 'RAM ERP: Business management in development',
  'ram-analytics': 'RAM Analytics: Business reporting in development',
  'ram-automation': 'RAM Automation: Workflow tools in development',
  'ram-sports': 'RAM Sports: Planned club & league management',
  'multi-tenant-property-arcade-suite': 'Property & estate billing architecture',
  'school-competency-bursar-portal': 'School grading & fee management design',
  'fuel-station-wet-stock-telemetry': 'Fuel station shift & tank reconciliation design',
  'enterprise-corporate-portal-architecture': 'Corporate website platform blueprint',
  'multi-floor-campus-vlan-network-blueprint': 'Office & campus network blueprint',
  'perimeter-hd-ip-surveillance-architecture': 'IP CCTV & perimeter surveillance blueprint',
  'biometric-door-turnstile-access-blueprint': 'Biometric access & attendance blueprint',
  'automated-invoice-ocr-lead-workflow': 'Invoice OCR & lead automation design',
  'enterprise-visual-identity-design-system': 'Technology brand identity & design system',
  'docker-cloud-devops-321-backup-architecture': 'Cloud hosting & encrypted backup blueprint',
  'architecting-offline-resilient-business-systems-east-africa': 'Offline-resilient business systems in Uganda',
  '3-2-1-backup-cybersecurity-baseline-uganda-smes': '3-2-1 backups & ransomware protection',
  'vlan-segmentation-dual-isp-failover-enterprise-networks': 'Office networks: Cabling, VLANs & ISP failover',
  'practical-ai-workflow-automation-without-hype': 'Practical AI & workflow automation',
  'cloud-migration-corporate-email-authentication-spf-dkim-dmarc': 'Business email security: SPF, DKIM & DMARC',
  'automating-property-fuel-retail-reconciliation': 'Revenue reconciliation for property, retail & fuel',
  'digital-transformation-roadmap-paper-to-erp': 'Digital transformation: From paper to ERP',
  'intelligent-ip-cctv-storage-retention-biometric-access': 'CCTV storage & biometric access explained',
  'ram-tech-multidisciplinary-enterprise-architecture-vision': 'Connecting software, business systems & infrastructure',
};

const topPages = [
  ['/', 'Software & IT solutions in Uganda', 'RAM TECH builds software and business systems, installs networks and security systems, and provides IT support for organizations in Uganda and beyond.'],
  ['/about', 'About RAM TECH', 'Get to know RAM TECH, our approach to software and infrastructure, and how we work with businesses in Uganda and beyond.'],
  ['/services', 'Software, networking & IT services', 'Explore custom software, business systems, networking, cybersecurity, CCTV, cloud hosting, and IT support services in Uganda.'],
  ['/solutions', 'Business technology solutions', 'Explore ways to combine business software, secure networks, cloud systems, and physical security around your organization’s needs.'],
  ['/products', 'Business software & product previews', 'Explore RAM TECH software for sales, property, schools, stock, HR, fuel stations, messaging, analytics, automation, and sports.'],
  ['/industries', 'Technology for your industry', 'Explore software, network, and security solutions for education, property, retail, fuel stations, healthcare, and other industries.'],
  ['/portfolio', 'Product previews & project examples', 'View RAM TECH interface previews and clearly classified software, website, network, and security reference designs.'],
  ['/insights', 'Technology insights & practical guides', 'Read RAM TECH articles about software, cybersecurity, networking, cloud systems, and business technology in Uganda and East Africa.'],
  ['/careers', 'Careers & opportunities', 'Find approved career opportunities and information about contacting RAM TECH with career or internship questions.'],
  ['/contact', 'Contact us, request a quote or demo', 'Contact RAM TECH in Uganda to discuss software, request an IT quotation, explore a product, or ask about a consultation.'],
] as const;

export const pageRoutes: SEOConfig[] = [
  ...topPages.map(([path, title, description]) => ({ path, title, description,
    ...(path === '/' ? { schemaType: 'Organization' as const } : { breadcrumbs: [{ name: title, path }] }) })),
  ...servicesData.filter((s) => s.isPublished).map((s) => ({
    path: `/services/${s.slug}`, title: `${s.title} in Uganda`, description: serviceDescriptions[s.slug] ?? s.summary,
    breadcrumbs: [{ name: 'Services', path: '/services' }, { name: s.title, path: `/services/${s.slug}` }],
    schemaType: 'Service' as const, serviceSchemaData: { name: s.title, description: s.introduction, serviceType: s.categoryGroup },
  })),
  ...productsData.map((p) => {
    const preview = productScreenshot(p.slug);
    return { path: `/products/${p.slug}`, title: searchTitles[p.slug] ?? p.name,
      description: `${p.name}: ${productPresentation[p.slug]?.description ?? p.description}`,
      breadcrumbs: [{ name: 'Products', path: '/products' }, { name: p.name, path: `/products/${p.slug}` }],
      ...(preview ? { image: { path: `/previews/${preview.file}`, width: preview.width, height: preview.height, alt: preview.alt } } : {}),
    };
  }),
  ...portfolioData.map((p) => ({ path: `/portfolio/${p.slug}`, title: searchTitles[p.slug] ?? p.title, description: p.shortSummary,
    breadcrumbs: [{ name: 'Portfolio', path: '/portfolio' }, { name: p.title, path: `/portfolio/${p.slug}` }] })),
  ...insightsData.map((a) => ({ path: `/insights/${a.slug}`, title: searchTitles[a.slug] ?? a.title, description: a.description,
    breadcrumbs: [{ name: 'Insights', path: '/insights' }, { name: a.title, path: `/insights/${a.slug}` }],
    schemaType: 'Article' as const, articleSchemaData: { headline: a.title, description: a.description, author: a.author, datePublished: a.publishedDate },
  })),
  ...(['privacy', 'terms', 'cookies', 'accessibility'] as const).map((key) => {
    const title = { privacy: 'Privacy policy', terms: 'Terms of use', cookies: 'Cookie policy', accessibility: 'Accessibility statement' }[key];
    return { path: `/legal/${key}`, title, description: `RAM TECH ${title.toLowerCase()}. Draft information awaiting review before commercial publication.`,
      noindex: true, breadcrumbs: [{ name: title, path: `/legal/${key}` }] };
  }),
];

export const findPage = (pathname: string) => pageRoutes.find((page) => page.path === pathname);

export function getPageSEO(pathname: string): SEOConfig {
  return findPage(pathname) ?? { path: pathname, title: '404 — Page not found',
    description: 'This page could not be found. Explore RAM TECH services, products, or contact us for help.', noindex: true };
}
