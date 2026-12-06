export type ProductStatus = 'Available' | 'Beta' | 'In Development' | 'Coming Soon';

export interface ProductDashboardMetric {
  label: string;
  value: string;
  delta: string;
  trend: 'up' | 'neutral' | 'secure';
}

export interface ProductItem {
  id: string;
  slug: string;
  code: string;
  name: string;
  tagline: string;
  category: 'Operations & ERP' | 'Industry Vertical' | 'Communication & Growth' | 'Intelligence & AI';
  iconName: string;
  status: ProductStatus;
  statusNote: string;
  subdomainKey?: string; // Maps to defaultSiteConfig.domain.subdomains
  customLaunchUrl?: string; // Optional direct URL override; if empty and subdomain not live, Launch button stays hidden
  description: string;
  targetAudience: string[];
  features: string[];
  businessBenefits: string[];
  dashboardPreview: {
    moduleTitle: string;
    systemVersion: string;
    metrics: ProductDashboardMetric[];
    tableHeaders: string[];
    tableRows: string[][];
    activeProcesses: string[];
  };
}

export const productsData: ProductItem[] = [
  {
    id: 'prd-crm',
    slug: 'ram-crm',
    code: 'PRD-01 // CRM',
    name: 'RAM CRM',
    tagline: 'Customer Relationship & Revenue Pipeline Management',
    category: 'Communication & Growth',
    iconName: 'Users',
    status: 'Available',
    statusNote: 'Ready for tailored enterprise deployment & onboarding',
    subdomainKey: 'crm',
    customLaunchUrl: '',
    description:
      'A structured B2B and B2C customer relationship platform built to centralize lead capture, sales pipeline velocity, quotation tracking, automated SMS/email follow-ups, and account retention across commercial teams.',
    targetAudience: [
      'B2B Service Providers & Consultancies',
      'Real Estate & Commercial Agencies',
      'Distributors & Wholesale Suppliers',
      'Financial & Insurance Institutions',
    ],
    features: [
      'Visual multi-stage deal pipelines with UGX & USD value forecasting',
      '360-degree client interaction timeline (calls, meetings, quotations, tickets)',
      'Automated follow-up task reminders and SLA escalation rules',
      'Direct quotation-to-proforma invoice generation',
      'Role-based sales territory and team performance analytics',
      'Native integration with RAM SMS for automated client notifications',
    ],
    businessBenefits: [
      'Eliminate lost leads when sales personnel transition or work in the field',
      'Improve quotation conversion rates with timely, structured follow-ups',
      'Give sales directors real-time visibility into quarterly revenue pipelines',
    ],
    dashboardPreview: {
      moduleTitle: 'RAM CRM // REVENUE PIPELINE CONSOLE',
      systemVersion: 'v2.4 Enterprise',
      metrics: [
        { label: 'Active Pipeline (UGX)', value: '482.5M', delta: '+18.4% MoM', trend: 'up' },
        { label: 'Qualified Opportunities', value: '64 Deals', delta: '92% SLA Met', trend: 'secure' },
        { label: 'Quote Conversion Rate', value: '34.8%', delta: '+4.2% QTD', trend: 'up' },
      ],
      tableHeaders: ['Account Ref', 'Stage', 'Deal Value', 'Next Action'],
      tableRows: [
        ['ACC-804 // Logistics Fleet', 'Proposal Sent', 'UGX 45,000,000', 'Technical Review'],
        ['ACC-819 // Campus Network', 'Negotiation', 'UGX 78,500,000', 'Contract Sign-off'],
        ['ACC-824 // Retail Group POS', 'Discovery', 'UGX 22,000,000', 'Demo Scheduled'],
      ],
      activeProcesses: ['Lead Assignment Engine: Active', 'SMS Follow-Up Queue: Synced', 'Audit Log: Enforced'],
    },
  },
  {
    id: 'prd-property',
    slug: 'ram-property',
    code: 'PRD-02 // PROP',
    name: 'RAM Property',
    tagline: 'Rental, Commercial Arcade & Estate Management Suite',
    category: 'Industry Vertical',
    iconName: 'Building2',
    status: 'Available',
    statusNote: 'Ready for commercial arcades, residential estates & property managers',
    subdomainKey: 'property',
    customLaunchUrl: '',
    description:
      'Purpose-engineered for property management firms, commercial shopping arcades, office towers, and residential landlords across Uganda and East Africa. Automates lease agreements, rent invoicing, utility apportionment, arrears alerts, and landlord payout statements.',
    targetAudience: [
      'Property Management Companies',
      'Commercial Arcade & Mall Landlords',
      'Residential Apartment Estates',
      'Real Estate Investment Portfolios',
    ],
    features: [
      'Multi-property, block, floor, and individual unit occupancy tracking',
      'Automated recurring rent & service-charge invoicing (UGX / USD)',
      'Water, electricity sub-meter, and security fee billing reconciliation',
      'Automated SMS rent due reminders and digital receipting',
      'Maintenance ticket logging, contractor costing, and expense deduction',
      'Monthly landlord remittance statements with commission calculation',
    ],
    businessBenefits: [
      'Reduce rent arrears through automated pre-due and overdue SMS notifications',
      'Eliminate manual receipt book discrepancies and cash reconciliation disputes',
      'Generate transparent monthly landlord statements in seconds',
    ],
    dashboardPreview: {
      moduleTitle: 'RAM PROPERTY // ESTATE PORTFOLIO LEDGER',
      systemVersion: 'v3.1 Production',
      metrics: [
        { label: 'Portfolio Occupancy', value: '94.2%', delta: '312 / 331 Units', trend: 'up' },
        { label: 'Monthly Collection', value: 'UGX 214.8M', delta: '89.6% Collected', trend: 'up' },
        { label: 'Active Lease Contracts', value: '312 Leases', delta: '14 Renewals Due', trend: 'neutral' },
      ],
      tableHeaders: ['Unit Code', 'Tenant Status', 'Cycle Balance', 'Receipt Channel'],
      tableRows: [
        ['BLK-A // Suite 204', 'Occupied • Active', 'UGX 0 (Cleared)', 'Bank EFT Verified'],
        ['ARC-B // Shop G12', 'Occupied • Active', 'UGX 1,800,000 Due', 'SMS Reminder Sent'],
        ['BLK-C // Apt 401', 'Occupied • Active', 'UGX 0 (Cleared)', 'Mobile Money API'],
      ],
      activeProcesses: ['Auto-Invoice Cron: Enabled', 'Utility Meter Sync: Ready', 'Landlord Ledger: Balanced'],
    },
  },
  {
    id: 'prd-school',
    slug: 'ram-school',
    code: 'PRD-03 // EDU',
    name: 'RAM School',
    tagline: 'Integrated Academic, Bursar & Institutional Management Platform',
    category: 'Industry Vertical',
    iconName: 'GraduationCap',
    status: 'Available',
    statusNote: 'Available for primary, secondary, vocational & tertiary institutions',
    subdomainKey: 'school',
    customLaunchUrl: '',
    description:
      'A comprehensive educational management system uniting student admissions, competency/standard curriculum grading, bursar fee collection, bank/Mobile Money school pay reconciliation, library tracking, and instant parent SMS communication.',
    targetAudience: [
      'Primary & Secondary Schools (Day & Boarding)',
      'Vocational & Technical Institutes',
      'Colleges & Training Academies',
      'Multi-Campus Educational Groups',
    ],
    features: [
      'Digital student admissions, bio-data records, and dormitory/stream allocation',
      'Flexible grading engine supporting Uganda Lower Secondary Competency Curriculum & traditional exams',
      'Bursar fee structure management, bursaries, and real-time fee balance ledgers',
      'Automated parent SMS alerts for fee payments, gate check-in, and term circulars',
      'One-click batch generation of printable academic report cards and transcripts',
      'Inventory and sickbay/dispensary record modules',
    ],
    businessBenefits: [
      'Save teachers days of manual report card compilation at the end of every term',
      'Give school bursars and directors accurate, tamper-proof fee collection visibility',
      'Keep parents informed of fee balances and academic progress via automated SMS',
    ],
    dashboardPreview: {
      moduleTitle: 'RAM SCHOOL // ACADEMIC & BURSAR COMMAND',
      systemVersion: 'v2.8 Academic',
      metrics: [
        { label: 'Enrolled Students', value: '1,420', delta: 'Term II Active', trend: 'up' },
        { label: 'Fee Clearance Rate', value: '86.4%', delta: 'UGX 642M Cleared', trend: 'up' },
        { label: 'Assessment Grading', value: '98.0%', delta: 'Marks Verified', trend: 'secure' },
      ],
      tableHeaders: ['Stream / Class', 'Enrollment', 'Marks Submitted', 'Bursar Ledger'],
      tableRows: [
        ['Senior 4 — Stream A', '68 Students', '100% Complete', '94% Cleared'],
        ['Senior 2 — Competency', '112 Students', '100% Complete', '88% Cleared'],
        ['Senior 6 — Sciences', '54 Students', '96% In Review', '91% Cleared'],
      ],
      activeProcesses: ['Report Card Engine: Ready', 'Parent SMS Gateway: Connected', 'Bursar Audit: Locked'],
    },
  },
  {
    id: 'prd-pos',
    slug: 'ram-pos',
    code: 'PRD-04 // POS',
    name: 'RAM POS',
    tagline: 'High-Speed Retail, Supermarket & Hospitality Point-of-Sale',
    category: 'Operations & ERP',
    iconName: 'ShoppingBag',
    status: 'Available',
    statusNote: 'Available for retail stores, pharmacies, supermarkets & restaurants',
    customLaunchUrl: '',
    description:
      'Engineered for fast-moving checkout counters, pharmacies, hardware stores, supermarkets, and hospitality venues. Supports barcode scanning, thermal receipt printing, shift cash-up blind audits, split tender payments, and offline-resilient operation.',
    targetAudience: [
      'Supermarkets & Mini-Marts',
      'Pharmacies & Medical Outlets',
      'Hardware & Wholesale Depots',
      'Restaurants, Cafes & Lounges',
    ],
    features: [
      'Sub-second barcode scanning and keyboard-shortcut cashier interface',
      'Support for Cash, Mobile Money, Visa/POS Card, and approved customer credit',
      'Blind shift X/Z reading reconciliation to prevent cashier drawer discrepancies',
      'Batch and expiry-date tracking (critical for pharmacies and food retail)',
      'Multi-branch stock transfers and centralized price-list governance',
      'Offline local caching with automatic cloud synchronization when internet resumes',
    ],
    businessBenefits: [
      'Eliminate checkout queues with rapid barcode and receipt printer workflows',
      'Stop stock shrinkage and expired-item losses with real-time batch tracking',
      'Keep selling seamlessly even during temporary internet disruptions',
    ],
    dashboardPreview: {
      moduleTitle: 'RAM POS // MULTI-COUNTER TERMINAL MONITOR',
      systemVersion: 'v3.0 Retail',
      metrics: [
        { label: 'Today Counter Sales', value: 'UGX 18.4M', delta: '342 Receipts', trend: 'up' },
        { label: 'Active Cashier Shifts', value: '4 Terminals', delta: 'Zero Variance', trend: 'secure' },
        { label: 'Low Stock Alerts', value: '9 SKUs', delta: 'Auto-PO Drafted', trend: 'neutral' },
      ],
      tableHeaders: ['Terminal ID', 'Cashier Shift', 'Transactions', 'Sync Status'],
      tableRows: [
        ['POS-01 // Main Counter', 'Shift A (Open)', '148 Sales • UGX 7.9M', 'Online • Real-Time'],
        ['POS-02 // Express Lane', 'Shift A (Open)', '119 Sales • UGX 5.4M', 'Online • Real-Time'],
        ['POS-03 // Wholesale Desk', 'Shift A (Open)', '75 Sales • UGX 5.1M', 'Online • Real-Time'],
      ],
      activeProcesses: ['Thermal Printer Spooler: Ready', 'Offline Cache DB: Healthy', 'Barcode Listener: Active'],
    },
  },
  {
    id: 'prd-sms',
    slug: 'ram-sms',
    code: 'PRD-05 // SMS',
    name: 'RAM SMS',
    tagline: 'Enterprise Bulk Messaging & Transactional Notification Gateway',
    category: 'Communication & Growth',
    iconName: 'MessageSquare',
    status: 'Available',
    statusNote: 'Available via Web Console & Developer REST API',
    subdomainKey: 'sms',
    customLaunchUrl: '',
    description:
      'A high-throughput bulk SMS and transactional notification platform enabling schools, SACCOs, hospitals, property managers, and enterprises to broadcast branded alerts, OTPs, billing reminders, and announcements across Ugandan and international mobile networks.',
    targetAudience: [
      'Educational Institutions & Universities',
      'SACCOs, Microfinance & Financial Services',
      'Hospitals & Clinics (Appointment Reminders)',
      'Software Developers requiring OTP / Alert APIs',
    ],
    features: [
      'Custom Sender ID registration guidance and multi-network routing',
      'Contact group management with Excel/CSV import and duplicate removal',
      'Personalized merge tags (e.g., Dear {Name}, your balance of UGX {Amount} is due)',
      'Scheduled campaign dispatching and real-time delivery status logs',
      'Developer-friendly REST API with webhook delivery receipts',
      'Prepaid credit balance threshold alerts and departmental sub-accounts',
    ],
    businessBenefits: [
      'Reach 100% of customers instantly on any mobile phone—no smartphone or internet required by the recipient',
      'Automate payment reminders, OTP security codes, and emergency circulars',
      'Track exact message delivery counts and optimize communication costs',
    ],
    dashboardPreview: {
      moduleTitle: 'RAM SMS // TELECOM DISPATCH GATEWAY',
      systemVersion: 'v2.2 Gateway',
      metrics: [
        { label: 'Delivery Success Rate', value: '99.1%', delta: '< 3.2s Latency', trend: 'up' },
        { label: 'Dispatched (30 Days)', value: '142,850 SMS', delta: 'Multi-Telco Route', trend: 'up' },
        { label: 'API Webhook Health', value: '100% Uptime', delta: 'TLS 1.3 Active', trend: 'secure' },
      ],
      tableHeaders: ['Campaign / Batch', 'Recipients', 'Delivery Ratio', 'Channel'],
      tableRows: [
        ['BATCH-901 // Fee Circular', '1,380 Contacts', '99.4% Delivered', 'Web Broadcast'],
        ['API-OTP // Auth Service', '4,210 Requests', '99.8% Delivered', 'REST API v2'],
        ['BATCH-904 // Rent Alerts', '312 Tenants', '98.7% Delivered', 'RAM Property Sync'],
      ],
      activeProcesses: ['SMPP / HTTP Router: Optimal', 'DND Filter: Active', 'Rate Limiter: Normal'],
    },
  },
  {
    id: 'prd-fuel',
    slug: 'ram-fuel',
    code: 'PRD-06 // FUEL',
    name: 'RAM Fuel',
    tagline: 'Fuel Station Forecourt, Pump Shift & Underground Tank Reconciliation',
    category: 'Industry Vertical',
    iconName: 'Fuel',
    status: 'Beta',
    statusNote: 'Pilot Beta — Available for supervised station onboarding & customization',
    subdomainKey: 'fuel',
    customLaunchUrl: '',
    description:
      'Designed specifically for retail petrol stations and commercial fleet fuel depots. RAM Fuel tracks nozzle meter openings/closings per attendant shift, reconciles underground tank dip readings against deliveries, manages corporate fleet credit accounts, and monitors lubricants/LPG inventory.',
    targetAudience: [
      'Independent & Branded Fuel Stations',
      'Multi-Site Petroleum Retailers',
      'Commercial Fleet & Transport Fuel Depots',
    ],
    features: [
      'Pump nozzle opening and closing mechanical/digital meter reconciliation per shift',
      'Attendant cash, Mobile Money, POS card, and fuel voucher drop accounting',
      'Underground tank dip-chart calibration and wet-stock evaporation/variance alerts',
      'Corporate credit customer LPO (Local Purchase Order) vehicle plate tracking',
      'Lubricants, LPG gas cylinders, and service bay inventory management',
      'Daily station manager profit-and-loss and wet-stock audit sheets',
    ],
    businessBenefits: [
      'Detect underground tank leaks, short deliveries, or pump meter discrepancies immediately',
      'Eliminate attendant shift shortages and unauthorized corporate credit over-dispensing',
      'Give station owners daily remote visibility into litres sold per product (PMS / AGO / BIK)',
    ],
    dashboardPreview: {
      moduleTitle: 'RAM FUEL // FORECOURT & WET-STOCK TELEMETRY',
      systemVersion: 'v1.4 Beta',
      metrics: [
        { label: 'Daily Volume Sold', value: '14,820 Litres', delta: 'PMS: 8.4k | AGO: 6.4k', trend: 'up' },
        { label: 'Wet-Stock Variance', value: '-0.12%', delta: 'Within Tolerance', trend: 'secure' },
        { label: 'Fleet Credit Ledger', value: 'UGX 38.2M', delta: '24 Active LPOs', trend: 'neutral' },
      ],
      tableHeaders: ['Tank / Product', 'Book Stock (L)', 'Dip Reading (L)', 'Status'],
      tableRows: [
        ['TANK-01 // PMS (Petrol)', '22,450 L', '22,430 L (-20L)', 'Normal Variance'],
        ['TANK-02 // AGO (Diesel)', '31,120 L', '31,105 L (-15L)', 'Normal Variance'],
        ['TANK-03 // Kerosene (BIK)', '8,900 L', '8,900 L (0L)', 'Exact Match'],
      ],
      activeProcesses: ['Shift 02 Handover: Verified', 'Dip Calibration Table: Loaded', 'LPO Credit Cap: Enforced'],
    },
  },
  {
    id: 'prd-inventory',
    slug: 'ram-inventory',
    code: 'PRD-07 // INV',
    name: 'RAM Inventory',
    tagline: 'Multi-Warehouse Stock Control, Procurement & Supply Chain System',
    category: 'Operations & ERP',
    iconName: 'Boxes',
    status: 'Available',
    statusNote: 'Ready for warehouses, distributors & manufacturing stores',
    customLaunchUrl: '',
    description:
      'Centralized stock and warehouse management platform tracking goods from supplier requisition and Goods Received Notes (GRN) through multi-location bin storage, inter-branch dispatch, stock-take reconciliation, and minimum reorder automation.',
    targetAudience: [
      'Wholesale Distributors & Importers',
      'Manufacturing Raw-Material & Finished-Goods Stores',
      'Hospital & NGO Medical/Relief Supply Chains',
      'Construction & Engineering Equipment Yards',
    ],
    features: [
      'Multi-warehouse, aisle, rack, and bin location stock tracking',
      'Purchase Requisition -> Purchase Order -> Goods Received Note (GRN) 3-way matching',
      'FIFO / FEFO batch and expiry date enforcement',
      'Inter-warehouse stock transfer notes with in-transit accountability',
      'Cycle counting and digital stock-take variance approval workflows',
      'Automated minimum-stock reorder alerts via dashboard and SMS/Email',
    ],
    businessBenefits: [
      'Prevent costly stock-outs of fast-moving items and overstocking of slow-moving capital',
      'Maintain strict 3-way audit control between procurement orders, physical deliveries, and supplier invoices',
      'Track exact stock valuation across multiple branches in real time',
    ],
    dashboardPreview: {
      moduleTitle: 'RAM INVENTORY // WAREHOUSE & SUPPLY LEDGER',
      systemVersion: 'v2.5 Production',
      metrics: [
        { label: 'Total Stock Valuation', value: 'UGX 1.24B', delta: '3 Warehouses', trend: 'secure' },
        { label: 'Stock Accuracy Rate', value: '99.4%', delta: 'Last Audit: 4d ago', trend: 'up' },
        { label: 'Pending GRN Verifications', value: '5 Shipments', delta: '3-Way Match Active', trend: 'neutral' },
      ],
      tableHeaders: ['Warehouse Node', 'Active SKUs', 'In-Transit Transfers', 'Reorder Alerts'],
      tableRows: [
        ['WH-01 // Kampala Central Hub', '2,480 SKUs', '3 Outbound Dispatches', '4 SKUs Below Min'],
        ['WH-02 // Industrial Area Depot', '1,120 SKUs', '1 Inbound GRN', 'All Stock Optimal'],
        ['WH-03 // Upcountry Distribution', '890 SKUs', '2 Inbound Transfers', '2 SKUs Below Min'],
      ],
      activeProcesses: ['FIFO Batch Valuation: Active', 'GRN 3-Way Match: Enforced', 'Barcode Label Engine: Ready'],
    },
  },
  {
    id: 'prd-hr',
    slug: 'ram-hr',
    code: 'PRD-08 // HRM',
    name: 'RAM HR',
    tagline: 'Human Resource, Biometric Attendance & Statutory Payroll Suite',
    category: 'Operations & ERP',
    iconName: 'Briefcase',
    status: 'Beta',
    statusNote: 'Beta Release — Available for pilot HR & biometric payroll deployments',
    customLaunchUrl: '',
    description:
      'Streamlines employee lifecycle management from digital personnel files and biometric clock-in attendance to leave approvals, overtime calculation, Ugandan statutory payroll deductions (PAYE, NSSF, LST), and digital payslip distribution.',
    targetAudience: [
      'Medium & Large Corporate Employers',
      'Factories, Construction & Shift-Based Operations',
      'Schools, Hospitals & Hospitality Groups',
      'NGOs & Multi-Project Organizations',
    ],
    features: [
      'Centralized employee digital profiles, contracts, credentials, and asset custody logs',
      'Direct integration with biometric fingerprint and facial recognition attendance devices',
      'Self-service leave application and multi-tier supervisor approval workflows',
      'Automated payroll engine configured for Ugandan PAYE, NSSF (5%/10%), and Local Service Tax (LST)',
      'Salary advances, staff loan amortization schedules, and bank bulk-payment schedule exports',
      'Encrypted email/SMS payslip dispatch and monthly statutory remittance summaries',
    ],
    businessBenefits: [
      'Compress monthly payroll processing from several days into a verified 15-minute workflow',
      'Eliminate attendance disputes by linking shift clock-ins directly to payroll computation',
      'Ensure accurate, on-time statutory compliance calculations',
    ],
    dashboardPreview: {
      moduleTitle: 'RAM HR // WORKFORCE & PAYROLL ENGINE',
      systemVersion: 'v1.8 Beta',
      metrics: [
        { label: 'Active Workforce', value: '248 Staff', delta: '96.8% Present Today', trend: 'up' },
        { label: 'Payroll Cycle Status', value: 'Verified', delta: 'PAYE / NSSF Balanced', trend: 'secure' },
        { label: 'Biometric Sync Nodes', value: '6 Terminals', delta: 'Real-Time Push', trend: 'up' },
      ],
      tableHeaders: ['Department', 'Headcount', 'Attendance Rate', 'Payroll Readiness'],
      tableRows: [
        ['Engineering & Technical', '64 Staff', '98.4% On-Time', '100% Approved'],
        ['Operations & Field Logistics', '118 Staff', '95.8% On-Time', '100% Approved'],
        ['Finance & Administration', '66 Staff', '97.0% On-Time', '100% Approved'],
      ],
      activeProcesses: ['Biometric Listener: Connected', 'UGX Statutory Tables: Current', 'Bank EFT Export: Ready'],
    },
  },
  {
    id: 'prd-erp',
    slug: 'ram-erp',
    code: 'PRD-09 // ERP',
    name: 'RAM ERP',
    tagline: 'Unified Enterprise Resource Planning & Financial Governance',
    category: 'Operations & ERP',
    iconName: 'Database',
    status: 'In Development',
    statusNote: 'In Active Engineering — Modular custom ERP deployments available today',
    description:
      'An integrated enterprise backbone uniting General Ledger accounting, accounts payable/receivable, multi-branch inventory, procurement governance, fixed asset depreciation, and executive financial consolidation under strict role-based audit controls.',
    targetAudience: [
      'Multi-Branch Commercial Enterprises',
      'Manufacturing & Processing Companies',
      'Large Distribution & Trading Groups',
      'Institutional & Corporate Organizations',
    ],
    features: [
      'Double-entry General Ledger, Chart of Accounts, Trial Balance, P&L, and Balance Sheet',
      'Multi-currency transaction handling (UGX, USD, EUR, KES) with exchange gain/loss tracking',
      'Departmental cost-center budgeting and real-time expenditure commitment controls',
      'Integrated Procurement, Inventory, Sales Order, and Fixed Asset modules',
      'Multi-tier approval matrices with immutable cryptographic audit trails',
      'API connectors for banking reconciliation and tax compliance workflows',
    ],
    businessBenefits: [
      'Unify finance, procurement, and operations on a single database instead of disconnected silos',
      'Enforce strict budget expenditure approvals before purchase orders are issued',
      'Accelerate month-end and year-end external audit preparation',
    ],
    dashboardPreview: {
      moduleTitle: 'RAM ERP // ENTERPRISE FINANCIAL CORE',
      systemVersion: 'v0.9 Architecture Preview',
      metrics: [
        { label: 'Consolidated Ledger', value: 'Balanced', delta: 'Double-Entry Verified', trend: 'secure' },
        { label: 'Budget Utilization', value: '74.2% QTD', delta: 'Within Cap Limits', trend: 'up' },
        { label: 'Pending PO Approvals', value: '8 Requisitions', delta: 'Multi-Tier Workflow', trend: 'neutral' },
      ],
      tableHeaders: ['Ledger Module', 'Reconciliation', 'Audit Status', 'Branch Scope'],
      tableRows: [
        ['General Ledger & Treasury', 'Auto-Matched', 'Immutable Log Active', 'All 5 Branches'],
        ['Procurement & Payables', '3-Way Verified', 'Tier-2 Signoff', 'HQ & Depots'],
        ['Fixed Asset Register', 'Depreciation Run', 'Verified Q3', 'Enterprise-Wide'],
      ],
      activeProcesses: ['Double-Entry Guard: Enforced', 'Cost-Center Rules: Active', 'API Bus: Ready'],
    },
  },
  {
    id: 'prd-analytics',
    slug: 'ram-analytics',
    code: 'PRD-10 // BI',
    name: 'RAM Analytics',
    tagline: 'Executive Business Intelligence & KPI Decision-Support Suite',
    category: 'Intelligence & AI',
    iconName: 'LineChart',
    status: 'In Development',
    statusNote: 'In Development — Custom BI dashboard engineering available immediately',
    description:
      'Aggregates operational data across POS, CRM, Inventory, Property, and SQL databases into high-clarity executive scorecards, branch profitability comparisons, trend visualizations, and scheduled board-ready reports.',
    targetAudience: [
      'Chief Executives, Managing Directors & Boards',
      'Chief Financial Officers & Operations Heads',
      'Multi-Branch Retail & Service Chains',
      'NGO Program Monitoring & Evaluation (M&E) Teams',
    ],
    features: [
      'Cross-module data connectors unifying sales, expenses, receivables, and stock turns',
      'Interactive drill-down by date, region, branch, product category, and team',
      'Automated morning executive briefing emails and weekly PDF performance digests',
      'Anomaly alerts highlighting unusual margin drops or expense spikes',
      'Role-scoped boardroom presentation mode with exportable datasets',
    ],
    businessBenefits: [
      'Replace static, error-prone weekly Excel consolidations with live executive visibility',
      'Identify profitable product lines and underperforming branches immediately',
      'Empower data-backed capital allocation and operational decisions',
    ],
    dashboardPreview: {
      moduleTitle: 'RAM ANALYTICS // EXECUTIVE BI COMMAND',
      systemVersion: 'v0.8 Architecture Preview',
      metrics: [
        { label: 'Gross Margin Index', value: '28.6%', delta: '+2.1% vs Target', trend: 'up' },
        { label: 'Inventory Turnover', value: '6.4x / Yr', delta: 'Optimal Velocity', trend: 'up' },
        { label: 'Data Warehouse Sync', value: 'Real-Time', delta: '4 Connected Sources', trend: 'secure' },
      ],
      tableHeaders: ['KPI Dimension', 'Current Period', 'Benchmark', 'Variance'],
      tableRows: [
        ['Net Operating Cashflow', 'UGX 142.0M', 'UGX 125.0M', '+13.6% Outperformance'],
        ['Receivables DSO (Days)', '21 Days', '30 Days Target', '-9 Days Improvement'],
        ['Branch OpEx Ratio', '16.2%', '18.0% Ceiling', '-1.8% Cost Saving'],
      ],
      activeProcesses: ['ETL Pipeline: Scheduled', 'Anomaly Detector: Active', 'PDF Digest: Enabled'],
    },
  },
  {
    id: 'prd-automation',
    slug: 'ram-automation',
    code: 'PRD-11 // AUTO',
    name: 'RAM Automation',
    tagline: 'AI Workflow Orchestration & Intelligent Document Processing',
    category: 'Intelligence & AI',
    iconName: 'Sparkles',
    status: 'In Development',
    statusNote: 'In Development — Bespoke workflow & AI integration services available now',
    description:
      'Connects disparate software tools through event-driven workflow rules, intelligent document OCR extraction, automated customer triage bots, and approval routing—reducing repetitive clerical overhead across enterprise teams.',
    targetAudience: [
      'High-Volume Customer Service Operations',
      'Finance & Accounts Payable Departments',
      'Logistics, Clearing & Forwarding Firms',
      'Healthcare & Insurance Claims Processing',
    ],
    features: [
      'Visual webhook and API trigger orchestration between internal and external systems',
      'Automated invoice, receipt, and delivery-note data extraction with human-in-the-loop review',
      'Guardrailed knowledge-base assistants for instant customer FAQ and policy lookup',
      'Multi-channel notification routing across Email, SMS, and internal team desks',
      'Complete execution logs, retry queues, and dead-letter error handling',
    ],
    businessBenefits: [
      'Free skilled staff from hours of repetitive copy-pasting between applications',
      'Respond to incoming customer inquiries 24/7 with verified company information',
      'Ensure every automated step is logged and auditable',
    ],
    dashboardPreview: {
      moduleTitle: 'RAM AUTOMATION // WORKFLOW ORCHESTRATOR',
      systemVersion: 'v0.7 Architecture Preview',
      metrics: [
        { label: 'Automated Workflows', value: '18 Pipelines', delta: '99.9% Success Rate', trend: 'secure' },
        { label: 'Docs Processed (OCR)', value: '3,420 Pages', delta: 'Avg 1.8s / Doc', trend: 'up' },
        { label: 'Hours Saved / Month', value: '164 Hrs', delta: 'Verified Audit', trend: 'up' },
      ],
      tableHeaders: ['Pipeline ID', 'Trigger Event', 'Target Action', 'State'],
      tableRows: [
        ['FLOW-01 // Invoice OCR', 'Supplier PDF Upload', 'Draft GRN + ERP Entry', 'Active • Guardrailed'],
        ['FLOW-02 // Lead Triage', 'Web Form Submission', 'CRM Record + SMS Alert', 'Active • Real-Time'],
        ['FLOW-03 // Backup Audit', 'Nightly Snapshot', 'Verify Hash + Alert Admin', 'Active • Scheduled'],
      ],
      activeProcesses: ['Webhook Queue: 0 Backlog', 'RAG Guardrails: Strict', 'Retry Engine: Armed'],
    },
  },
  {
    id: 'prd-sports',
    slug: 'ram-sports',
    code: 'PRD-12 // SPT',
    name: 'RAM Sports',
    tagline: 'Sports Club, League, Academy & Facility Management Platform',
    category: 'Industry Vertical',
    iconName: 'Trophy',
    status: 'Coming Soon',
    statusNote: 'Coming Soon — Custom sports portal & turnstile engineering available on request',
    description:
      'Built for sports federations, football/rugby/basketball clubs, youth academies, fitness complexes, and stadiums. Manages player registration, membership subscriptions, fixture tables, turf/facility booking, and turnstile ticketing integration.',
    targetAudience: [
      'Sports Clubs & National Federations',
      'Youth Sports Academies & School Leagues',
      'Turf Pitches, Arenas & Fitness Centres',
      'Stadium & Event Ticketing Operators',
    ],
    features: [
      'Digital player, coach, and referee licensing cards with QR verification',
      'Club fan membership tiers, annual subscription renewals, and SMS updates',
      'Automated league fixture generation, match sheet logging, and live standings tables',
      'Hourly pitch, court, and facility booking calendar with Mobile Money payment reservation',
      'Integration with stadium pedestrian turnstiles and barcode/RFID e-tickets',
    ],
    businessBenefits: [
      'Eliminate age-cheating and unlicensed player disputes with verifiable digital player passports',
      'Maximize pitch and facility utilization with transparent online slot booking',
      'Prevent gate revenue leakage through automated e-ticket and turnstile counting',
    ],
    dashboardPreview: {
      moduleTitle: 'RAM SPORTS // CLUB & FACILITY TELEMETRY',
      systemVersion: 'v0.5 Blueprint Preview',
      metrics: [
        { label: 'Registered Athletes', value: '1,240 Players', delta: 'QR Passports Issued', trend: 'secure' },
        { label: 'Facility Utilization', value: '82.5%', delta: 'Pitch A & B Booked', trend: 'up' },
        { label: 'Membership Renewals', value: '91.0%', delta: 'Season Active', trend: 'up' },
      ],
      tableHeaders: ['Module Stream', 'Active Records', 'Verification', 'Status'],
      tableRows: [
        ['Player Licensing Registry', '42 Squads', 'Biometric / QR Linked', 'Blueprint Ready'],
        ['Arena Pitch Bookings', '18 Slots / Day', 'Auto-Receipting', 'Blueprint Ready'],
        ['Turnstile Gate Telemetry', '4 Entry Gates', 'RFID / QR Scanner', 'Hardware Ready'],
      ],
      activeProcesses: ['Fixture Engine: Configured', 'QR Validator: Ready', 'Turnstile Relay: Spec Verified'],
    },
  },
];
