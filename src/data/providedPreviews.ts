import type { PortfolioCategory } from './portfolioData';

export interface ProvidedPreview {
  id: string;
  title: string;
  file: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
  category: PortfolioCategory;
  description: string;
  productSlug?: string;
}

/** Supplied screenshots retain their original names, currencies, and visible data. */
export const providedPreviews: ProvidedPreview[] = [
  {
    id: 'crm-dashboard', title: 'RAM CRM',
    file: 'ram-crm-dashboard.png', width: 1517, height: 1037,
    alt: 'RAM CRM interface showing leads, deal stages, a sales pipeline, and follow-up alerts.',
    caption: 'CRM interface preview. Illustrative data shown.',
    category: 'Enterprise systems',
    description: 'A sales workspace for tracking leads, customer accounts, pipeline stages, and follow-up tasks.',
    productSlug: 'ram-crm',
  },
  {
    id: 'property-dashboard', title: 'RAM Property',
    file: 'ram-property-dashboard.png', width: 1516, height: 1038,
    alt: 'RAM Property interface showing properties, tenants, rent collection, maintenance, and occupancy.',
    caption: 'Property management interface preview. Illustrative data shown.',
    category: 'Enterprise systems',
    description: 'A property management workspace for tenants, leases, rent collection, occupancy, and maintenance.',
    productSlug: 'ram-property',
  },
  {
    id: 'school-dashboard', title: 'RAM School',
    file: 'ram-school-dashboard.png', width: 1536, height: 1024,
    alt: 'RAM School student results interface with subject scores, class performance, and pass rates.',
    caption: 'Student results interface preview. Illustrative data shown.',
    category: 'Enterprise systems',
    description: 'A school reporting workspace presenting student results, subject scores, and class performance.',
    productSlug: 'ram-school',
  },
  {
    id: 'pos-dashboard', title: 'RAM POS',
    file: 'ram-pos-dashboard.png', width: 1448, height: 1086,
    alt: 'RAM POS restaurant interface showing menu categories, food items, table orders, and payment options.',
    caption: 'Restaurant POS interface preview. Illustrative menu and prices shown.',
    category: 'Enterprise systems',
    description: 'A restaurant point-of-sale interface for browsing menus, building table orders, and preparing checkout.',
    productSlug: 'ram-pos',
  },
  {
    id: 'sms-dashboard', title: 'RAM SMS',
    file: 'ram-sms-dashboard.png', width: 1672, height: 941,
    alt: 'RAM bulk SMS interface showing message totals, contacts, campaigns, delivery status, and SMS balance.',
    caption: 'Bulk SMS interface preview. Illustrative data shown.',
    category: 'Web applications',
    description: 'A messaging workspace bringing contacts, campaigns, delivery reports, and message balance into one view.',
    productSlug: 'ram-sms',
  },
  {
    id: 'hr-dashboard', title: 'RAM HR',
    file: 'ram-hr-dashboard.png', width: 1536, height: 1024,
    alt: 'RAM HR analytics interface showing employee counts, recruitment, departmental trends, and workforce reports.',
    caption: 'HR analytics interface preview. Illustrative data shown.',
    category: 'Enterprise systems',
    description: 'An HR reporting workspace presenting employee records, hiring trends, and workforce insights.',
    productSlug: 'ram-hr',
  },
  {
    id: 'erp-dashboard', title: 'RAM ERP',
    file: 'ram-erp-dashboard.png', width: 1672, height: 941,
    alt: 'RAM ERP interface with sales, purchasing, inventory, finance, HR, and revenue reports.',
    caption: 'ERP interface concept. Illustrative data shown.',
    category: 'Enterprise systems',
    description: 'An integrated business interface concept connecting sales, purchasing, stock, finance, and HR.',
    productSlug: 'ram-erp',
  },
  {
    id: 'analytics-dashboard', title: 'RAM Analytics',
    file: 'ram-analytics-dashboard.png', width: 1448, height: 1086,
    alt: 'RAM Analytics interface showing revenue trends, traffic, orders, conversion metrics, and recent activity.',
    caption: 'Business analytics interface concept. Illustrative data shown.',
    category: 'Web applications',
    description: 'A reporting interface concept bringing sales trends, traffic, orders, and business metrics together.',
    productSlug: 'ram-analytics',
  },
  {
    id: 'automation-dashboard', title: 'RAM Automation',
    file: 'ram-automation-dashboard.png', width: 1536, height: 1024,
    alt: 'RAM Automation workflow interface with signup triggers, email checks, onboarding steps, and node configuration.',
    caption: 'Workflow automation interface concept. Illustrative configuration shown.',
    category: 'Web applications',
    description: 'A workflow builder concept connecting triggers, validation, customer onboarding, and automated tasks.',
    productSlug: 'ram-automation',
  },
  {
    id: 'inventory-workspace',
    title: 'RAM TECH Inventory Workspace',
    file: 'ram-inventory-dashboard.jpg', width: 1440, height: 1000,
    alt: 'RAM TECH inventory workspace showing products, stock, sales, recent movements, and quick actions.',
    caption: 'Inventory workspace preview. Demo store and KES figures shown.',
    category: 'Enterprise systems',
    description: 'An inventory dashboard bringing product counts, stock movements, daily sales, and common tasks into one view.',
    productSlug: 'ram-inventory',
  },
  {
    id: 'guestflow-bookings',
    title: 'GuestFlow',
    file: 'guestflow-booking-dashboard.png', width: 1885, height: 877,
    alt: 'GuestFlow dashboard showing booking totals, an activity calendar, and a revenue chart in UGX.',
    caption: 'GuestFlow booking dashboard preview.',
    category: 'Web applications',
    description: 'A booking dashboard with daily and monthly totals, room activity, and a revenue chart.',
  },
  {
    id: 'petro-fuel',
    title: 'Petro — Fuel Operations',
    file: 'petro-fuel-dashboard.png', width: 1867, height: 853,
    alt: 'Petro fuel dashboard showing litres sold, cash collected, shift counts, low-stock alerts, and tank reading actions.',
    caption: 'Petro fuel operations dashboard preview.',
    category: 'Web applications',
    description: 'A fuel station dashboard showing shift activity, sales, cash variance, stock alerts, and quick actions.',
    productSlug: 'ram-fuel',
  },
  {
    id: 'thunders-hc',
    title: 'Thunders HC Website',
    file: 'thunders-hc-website.png', width: 1906, height: 895,
    alt: 'Thunders HC website with a red and yellow hero, team navigation, fixtures, and club membership links.',
    caption: 'Thunders HC website · Sports website preview for RAM Sports.',
    category: 'Websites',
    description: 'A hockey club website presenting the team identity, fixtures, news, and membership options.',
    productSlug: 'ram-sports',
  },
];

export const productScreenshot = (slug: string) => providedPreviews.find((preview) => preview.productSlug === slug);
