export interface IndustryItem {
  id: string;
  slug: string;
  code: string;
  name: string;
  iconName: string;
  summary: string;
  typicalChallenges: string[];
  ramTechSolutions: string[];
  recommendedProducts: string[];
  recommendedServices: string[];
}

export const industriesData: IndustryItem[] = [
  {
    id: 'ind-01',
    slug: 'education',
    code: 'IND-01 // EDU',
    name: 'Education',
    iconName: 'GraduationCap',
    summary:
      'Digitalizing academic grading, bursar fee collection, parent communication, computer labs, and campus security for schools, colleges, and universities.',
    typicalChallenges: [
      'Manual compilation of competency-based and standard curriculum report cards consuming days of teacher time',
      'Difficulty reconciling bank slips, Mobile Money school fees, and student balances accurately',
      'Delayed communication with parents regarding circulars, fee reminders, and student welfare',
      'Unmonitored campus gates, dormitories, and under-maintained computer laboratories',
    ],
    ramTechSolutions: [
      'Deployment of RAM School for admissions, automated grading, and bursar ledger management',
      'Direct integration with RAM SMS for instant parent fee balance and circular broadcasts',
      'Design of modern, mobile-friendly school websites with admissions portals',
      'Structured computer lab networking, campus Wi-Fi, perimeter CCTV, and staff biometric attendance',
    ],
    recommendedProducts: ['RAM School', 'RAM SMS', 'RAM HR'],
    recommendedServices: ['Business Management Systems', 'Website Design & Development', 'IT Infrastructure & Networking', 'CCTV & Intelligent Surveillance'],
  },
  {
    id: 'ind-02',
    slug: 'real-estate',
    code: 'IND-02 // EST',
    name: 'Real Estate & Property Management',
    iconName: 'Building2',
    summary:
      'Automating tenant lease lifecycles, rent and utility billing, arrears recovery, landlord reporting, and smart building access control.',
    typicalChallenges: [
      'Tracking hundreds of different lease renewal dates, rent escalations, and security deposits in spreadsheets',
      'Disputes over water and electricity sub-meter apportionments and manual paper receipts',
      'Late rent collections due to inconsistent follow-ups across commercial arcades and residential estates',
      'Unauthorized entry and security blind spots in multi-tenant buildings',
    ],
    ramTechSolutions: [
      'Implementation of RAM Property for automated invoicing, receipting, and landlord remittance statements',
      'Automated SMS rent reminders sent prior to and upon invoice due dates',
      'Property showcase websites for real estate agencies and developers',
      'IP video intercoms, RFID/biometric gate access control, and common-area CCTV surveillance',
    ],
    recommendedProducts: ['RAM Property', 'RAM SMS', 'RAM CRM'],
    recommendedServices: ['Business Management Systems', 'Access Control', 'CCTV & Intelligent Surveillance', 'Website Design & Development'],
  },
  {
    id: 'ind-03',
    slug: 'retail-wholesale',
    code: 'IND-03 // RET',
    name: 'Retail & Wholesale',
    iconName: 'ShoppingBag',
    summary:
      'Accelerating point-of-sale checkout, barcode automation, multi-warehouse stock control, batch/expiry tracking, and e-commerce.',
    typicalChallenges: [
      'Stock shrinkage, unrecorded cash sales, and discrepancies between physical shelves and book records',
      'Losses from expired products in pharmacies, supermarkets, and FMCG distribution',
      'Slow checkout queues and inability to continue billing when internet connectivity drops',
      'Lack of consolidated visibility across multiple retail branches and wholesale depots',
    ],
    ramTechSolutions: [
      'Deployment of offline-resilient RAM POS terminals with barcode scanners and thermal receipt printers',
      'Multi-warehouse stock governance and 3-way procurement matching via RAM Inventory',
      'High-definition counter CCTV cameras positioned directly above cashier drawers and loading bays',
      'Custom e-commerce platforms and B2B wholesale ordering portals',
    ],
    recommendedProducts: ['RAM POS', 'RAM Inventory', 'RAM CRM', 'RAM SMS'],
    recommendedServices: ['Business Management Systems', 'Website Design & Development', 'CCTV & Intelligent Surveillance', 'Managed IT Services'],
  },
  {
    id: 'ind-04',
    slug: 'fuel-energy',
    code: 'IND-04 // NRG',
    name: 'Fuel & Energy',
    iconName: 'Fuel',
    summary:
      'Forecourt pump shift reconciliation, underground tank wet-stock variance monitoring, fleet credit LPO tracking, and station surveillance.',
    typicalChallenges: [
      'Reconciling mechanical/digital pump nozzle meter readings against attendant cash and Mobile Money drops',
      'Undetected underground tank leaks, short tanker deliveries, or wet-stock evaporation variances',
      'Managing corporate fleet credit accounts and preventing unauthorized vehicle fueling above credit limits',
      'Ensuring 24/7 high-definition visual security across fuel islands, cash safes, and service bays',
    ],
    ramTechSolutions: [
      'RAM Fuel management software for shift meter reconciliation, tank dip calibration, and credit LPO control',
      'Weatherproof IP67 night-vision CCTV covering pump islands, license plates, and underground offloading zones',
      'Biometric access control for station cash offices and manager rooms',
      'Multi-station cloud reporting dashboards for petroleum retail groups',
    ],
    recommendedProducts: ['RAM Fuel', 'RAM Inventory', 'RAM HR', 'RAM Analytics'],
    recommendedServices: ['Business Management Systems', 'CCTV & Intelligent Surveillance', 'Access Control', 'Data Analytics & Business Intelligence'],
  },
  {
    id: 'ind-05',
    slug: 'healthcare',
    code: 'IND-05 // HLT',
    name: 'Healthcare',
    iconName: 'HeartPulse',
    summary:
      'Securing clinic and hospital workflows, pharmacy batch/expiry inventory, patient appointment notifications, and resilient network infrastructure.',
    typicalChallenges: [
      'Fragmented patient registration, billing, laboratory, and pharmacy stock workflows',
      'Risk of dispensing expired pharmaceuticals or running out of critical medical consumables',
      'Need for strict privacy and role-based access control over sensitive medical records',
      'High-availability LAN/Wi-Fi and restricted physical access required for pharmacies and laboratories',
    ],
    ramTechSolutions: [
      'Custom clinic workflow applications and RAM POS / RAM Inventory with strict FEFO expiry tracking',
      'Automated patient appointment and lab-readiness notifications via RAM SMS',
      'Biometric door access control restricting entry to pharmacies, server rooms, and diagnostic labs',
      'Redundant local networking and encrypted 3-2-1 backup architectures for patient record protection',
    ],
    recommendedProducts: ['RAM Inventory', 'RAM POS', 'RAM SMS', 'RAM HR'],
    recommendedServices: ['Software Engineering & Development', 'Cybersecurity & Data Protection', 'Access Control', 'IT Infrastructure & Networking'],
  },
  {
    id: 'ind-06',
    slug: 'financial-services',
    code: 'IND-06 // FIN',
    name: 'Financial Services, SACCOs & Microfinance',
    iconName: 'Landmark',
    summary:
      'Hardened cybersecurity, member notification gateways, CRM pipelines, secure branch VPN interconnectivity, and audit-ready infrastructure.',
    typicalChallenges: [
      'Strict security requirements to protect member records, loan ledgers, and transaction histories',
      'Connecting regional branches securely to central servers with zero unauthorized network exposure',
      'Delivering instant, reliable SMS transaction alerts, OTPs, and loan repayment reminders',
      'Maintaining business continuity and immutable off-site backups against hardware or cyber incidents',
    ],
    ramTechSolutions: [
      'Defense-in-depth cybersecurity: firewall hardening, VLAN isolation, MFA, and authorized vulnerability assessments',
      'Encrypted Site-to-Site VPN architecture with dual-ISP failover for branch operations',
      'RAM SMS gateway integration for transactional alerts, OTP verification, and repayment reminders',
      'Biometric vault/server-room access control and high-retention NVR surveillance',
    ],
    recommendedProducts: ['RAM SMS', 'RAM CRM', 'RAM Analytics'],
    recommendedServices: ['Cybersecurity & Data Protection', 'IT Infrastructure & Networking', 'Software Engineering & Development', 'Access Control'],
  },
  {
    id: 'ind-07',
    slug: 'hospitality',
    code: 'IND-07 // HSP',
    name: 'Hospitality, Hotels & Restaurants',
    iconName: 'Utensils',
    summary:
      'Seamless guest Wi-Fi coverage, restaurant/bar POS & kitchen stock control, corporate booking websites, and discrete property surveillance.',
    typicalChallenges: [
      'Guest complaints over dead Wi-Fi zones in hotel rooms, conference halls, and outdoor gardens',
      'Beverage and kitchen ingredient shrinkage between main stores, bars, and restaurant counters',
      'Heavy commission fees paid to third-party platforms due to lack of a direct booking website',
      'Managing shift-based staff attendance across 24/7 hospitality operations',
    ],
    ramTechSolutions: [
      'Enterprise roaming Wi-Fi heatmapping and ceiling access point deployment with isolated guest portals',
      'RAM POS and RAM Inventory for restaurant order billing, bar stock control, and recipe/store transfers',
      'High-conversion hotel and resort websites with direct inquiry and reservation workflows',
      'Biometric shift attendance (RAM HR) and discrete perimeter/corridor IP CCTV',
    ],
    recommendedProducts: ['RAM POS', 'RAM Inventory', 'RAM HR'],
    recommendedServices: ['IT Infrastructure & Networking', 'Business Management Systems', 'Website Design & Development', 'CCTV & Intelligent Surveillance'],
  },
  {
    id: 'ind-08',
    slug: 'agriculture',
    code: 'IND-08 // AGR',
    name: 'Agriculture & Agribusiness',
    iconName: 'Sprout',
    summary:
      'Outgrower registry software, produce aggregation and warehouse inventory tracking, bulk SMS farmer advisories, and processing plant security.',
    typicalChallenges: [
      'Tracking thousands of smallholder outgrower farmers, input advances, and harvest deliveries manually',
      'Managing multi-grade produce inventory across rural collection centers and central processing warehouses',
      'Communicating weather advisories, buying prices, and payment notifications to farmers with basic phones',
      'Securing remote stores, weighbridges, and processing facilities with surveillance and remote links',
    ],
    ramTechSolutions: [
      'Custom outgrower management and produce procurement web/mobile applications with offline sync',
      'RAM Inventory for grading, lot traceability, and warehouse stock valuation',
      'RAM SMS for broadcasting market prices, agronomic tips, and payment confirmations to farmers',
      'Solar/UPS-backed IP CCTV and remote network monitoring for processing facilities and stores',
    ],
    recommendedProducts: ['RAM Inventory', 'RAM SMS', 'RAM ERP'],
    recommendedServices: ['Software Engineering & Development', 'Business Management Systems', 'CCTV & Intelligent Surveillance', 'Data Analytics & Business Intelligence'],
  },
  {
    id: 'ind-09',
    slug: 'logistics',
    code: 'IND-09 // LOG',
    name: 'Logistics, Clearing & Transport',
    iconName: 'Truck',
    summary:
      'Shipment tracking portals, warehouse dispatch automation, fleet fuel/maintenance accounting, and bonded yard surveillance.',
    typicalChallenges: [
      'Clients constantly calling for manual status updates on clearing, forwarding, or cargo transit milestones',
      'High fleet fuel and spare-parts expenditure without per-vehicle profitability tracking',
      'Paper-heavy waybills, delivery notes, and customs documentation prone to misplacement',
      'Securing warehouses, container yards, and loading bays against pilferage',
    ],
    ramTechSolutions: [
      'Custom client-facing shipment tracking portals with automated SMS/email milestone alerts',
      'RAM Inventory & RAM Fuel modules for spare-parts stores and fleet fuel consumption auditing',
      'AI/OCR document processing workflows to digitize waybills, invoices, and clearing files',
      'High-resolution perimeter and loading-bay CCTV with ANPR vehicle entry logging',
    ],
    recommendedProducts: ['RAM Inventory', 'RAM Fuel', 'RAM CRM', 'RAM Automation'],
    recommendedServices: ['Software Engineering & Development', 'Artificial Intelligence & Workflow Automation', 'CCTV & Intelligent Surveillance', 'IT Infrastructure & Networking'],
  },
  {
    id: 'ind-10',
    slug: 'government',
    code: 'IND-10 // GOV',
    name: 'Government & Public Sector Institutions',
    iconName: 'Building',
    summary:
      'Accessible citizen information portals, workflow digitization, standards-compliant structured cabling, cybersecurity, and IT consulting.',
    typicalChallenges: [
      'Paper-intensive approval workflows and physical file archives that slow service delivery',
      'Need for WCAG-accessible public web portals that communicate policies and services clearly',
      'Complex multi-floor office buildings requiring structured cabling, segmented VLANs, and access control',
      'Strict data sovereignty, cybersecurity hardening, and transparent technical specification requirements',
    ],
    ramTechSolutions: [
      'Custom e-service portals, document management workflows, and executive KPI dashboards',
      'Standards-compliant structured cabling, server room configuration, and enterprise wireless networks',
      'Biometric visitor management, turnstiles, and physical door access control for public buildings',
      'Independent IT consulting, SRS systems analysis, and security assessment services',
    ],
    recommendedProducts: ['RAM HR', 'RAM Analytics', 'RAM SMS'],
    recommendedServices: ['IT Consulting & Digital Transformation', 'Software Engineering & Development', 'IT Infrastructure & Networking', 'Cybersecurity & Data Protection'],
  },
  {
    id: 'ind-11',
    slug: 'ngos',
    code: 'IND-11 // NGO',
    name: 'NGOs & Development Organizations',
    iconName: 'Globe2',
    summary:
      'M&E data dashboards, donor-ready impact websites, multi-project resource tracking, cloud backups, and managed IT helpdesk support.',
    typicalChallenges: [
      'Consolidating field Monitoring & Evaluation (M&E) indicators from multiple districts into donor reports',
      'Managing IT equipment, laptops, and secure cloud file sharing across headquarters and field offices',
      'Demonstrating program governance, transparency, and impact to international grantmakers online',
      'Tracking project-specific budgets, asset custody, and beneficiary communications',
    ],
    ramTechSolutions: [
      'Interactive M&E data visualization dashboards and custom field data collection web apps',
      'High-credibility NGO websites featuring publications libraries, impact metrics, and accessibility compliance',
      'Managed IT support, IT asset registers, corporate email hardening, and encrypted cloud backups',
      'RAM SMS for beneficiary outreach and community workshop coordination',
    ],
    recommendedProducts: ['RAM Analytics', 'RAM SMS', 'RAM HR', 'RAM Inventory'],
    recommendedServices: ['Data Analytics & Business Intelligence', 'Website Design & Development', 'Managed IT Services & Technical Support', 'Cloud Computing, Hosting & DevOps'],
  },
  {
    id: 'ind-12',
    slug: 'sports',
    code: 'IND-12 // SPT',
    name: 'Sports Clubs, Federations & Arenas',
    iconName: 'Trophy',
    summary:
      'Athlete registration systems, club membership portals, turf/facility booking platforms, and stadium turnstile access control.',
    typicalChallenges: [
      'Paper-based player registration cards vulnerable to duplication and eligibility disputes',
      'Manual cash collection at stadium gates or turf pitches leading to revenue leakage',
      'Lack of a professional digital platform for fan memberships, fixtures, and merchandise',
    ],
    ramTechSolutions: [
      'RAM Sports blueprint and custom federation/club portals for digital athlete licensing and league tables',
      'Online turf and sports facility slot booking platforms with automated SMS confirmation',
      'Pedestrian turnstile hardware integration with RFID membership cards and QR ticketing',
      'Arena CCTV surveillance and high-density public Wi-Fi networking',
    ],
    recommendedProducts: ['RAM Sports', 'RAM SMS', 'RAM POS'],
    recommendedServices: ['Software Engineering & Development', 'Access Control', 'Website Design & Development', 'CCTV & Intelligent Surveillance'],
  },
  {
    id: 'ind-13',
    slug: 'construction',
    code: 'IND-13 // CON',
    name: 'Construction & Engineering Firms',
    iconName: 'HardHat',
    summary:
      'Site materials and tool-yard inventory control, biometric casual/site labor attendance, project tracking, and corporate portfolio websites.',
    typicalChallenges: [
      'Unaccounted cement, steel, fuel, and equipment movements across active construction sites',
      'Ghost workers and inaccurate casual labor muster rolls inflating weekly site wage bills',
      'Designing and installing structured data, fiber, CCTV, and access control inside new commercial builds',
    ],
    ramTechSolutions: [
      'RAM Inventory & RAM Fuel for multi-site materials requisition, tool custody, and machinery fuel tracking',
      'Ruggedized biometric time-attendance terminals synced with RAM HR for accurate site wage computation',
      'Specialist low-voltage MEP subcontracting: structured cabling, fiber, IP CCTV, and access control for new buildings',
      'Authoritative corporate portfolio websites showcasing engineering capabilities and safety standards',
    ],
    recommendedProducts: ['RAM Inventory', 'RAM HR', 'RAM Fuel'],
    recommendedServices: ['IT Infrastructure & Networking', 'CCTV & Intelligent Surveillance', 'Access Control', 'Business Management Systems'],
  },
  {
    id: 'ind-14',
    slug: 'smes',
    code: 'IND-14 // SME',
    name: 'Small & Medium-Sized Enterprises (SMEs)',
    iconName: 'Rocket',
    summary:
      'Right-sized digital starter packages: professional domain & email, corporate websites, POS/invoicing, office Wi-Fi, and on-demand IT support.',
    typicalChallenges: [
      'Relying on personal Gmail addresses and social media pages without a credible corporate domain or website',
      'Tracking sales, debtors, and stock in paper notebooks that can be lost or damaged',
      'Limited budget for a full-time in-house IT technician when computers or printers malfunction',
    ],
    ramTechSolutions: [
      'Turnkey Corporate Identity & Web Launch: `.co.ug`/`.com` domain, official business email, and responsive website',
      'Affordable RAM POS, RAM CRM, or billing software to digitize receipts, stock, and customer follow-ups',
      'Compact office networking, UPS-backed CCTV cameras, and on-demand Managed IT support',
      'Phased scalability so systems grow alongside the business without expensive re-engineering',
    ],
    recommendedProducts: ['RAM POS', 'RAM CRM', 'RAM SMS', 'RAM Inventory'],
    recommendedServices: ['Website Design & Development', 'Cloud Computing, Hosting & DevOps', 'Managed IT Services & Technical Support', 'Business Management Systems'],
  },
];
