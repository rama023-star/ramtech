import type { ProductStatus } from './productsData';

export const productPresentation: Record<string, { audience: string; description: string }> = {
  'ram-crm': { audience: 'Sales teams & service businesses', description: 'Keep customer details, sales opportunities, quotations, and follow-ups together.' },
  'ram-property': { audience: 'Property managers & landlords', description: 'Manage tenants, rent, utility bills, and payment reminders across your properties.' },
  'ram-school': { audience: 'Schools & colleges', description: 'Connect student records, grading, school fees, and parent communication.' },
  'ram-pos': { audience: 'Shops, pharmacies & hospitality', description: 'Handle checkout, monitor stock, and keep a clearer view of everyday sales.' },
  'ram-sms': { audience: 'Organizations sending customer updates', description: 'Send bulk messages, transaction alerts, and reminders through a messaging console or integration.' },
  'ram-fuel': { audience: 'Fuel stations & fleet depots', description: 'Bring shift records, fuel sales, cash reconciliation, and tank stock into one workflow.' },
  'ram-inventory': { audience: 'Stores, distributors & warehouses', description: 'Track products, incoming stock, sales movements, and replenishment needs.' },
  'ram-hr': { audience: 'HR teams & employers', description: 'Connect staff records, attendance, leave requests, and payroll preparation.' },
  'ram-erp': { audience: 'Organizations with several departments', description: 'A developing platform for bringing finance, purchasing, stock, and approvals together.' },
  'ram-analytics': { audience: 'Managers & reporting teams', description: 'A developing dashboard suite for tracking business performance and preparing reports.' },
  'ram-automation': { audience: 'Teams with repetitive workflows', description: 'A developing platform for connecting tasks, processing documents, and coordinating AI-assisted work.' },
  'ram-sports': { audience: 'Clubs, leagues & sports facilities', description: 'A planned platform for player records, memberships, fixtures, and facility bookings.' },
};

export const productStatusDescriptions: Record<ProductStatus, string> = {
  Available: 'Available to discuss for setup and onboarding.',
  Beta: 'Pilot release. Scope and support are agreed before use.',
  'In Development': 'Being developed. Ask about progress or a suitable custom solution.',
  'Coming Soon': 'Planned product. Register interest to discuss your requirements.',
};

export const productDemoLabel = (status: ProductStatus) =>
  status === 'Available' || status === 'Beta' ? 'Book a Demo' : 'Register Interest';
