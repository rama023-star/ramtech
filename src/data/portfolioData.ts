export type PortfolioCategory =
  | 'Websites'
  | 'Web applications'
  | 'Enterprise systems'
  | 'SaaS products'
  | 'Networking'
  | 'CCTV'
  | 'Access control'
  | 'Business automation'
  | 'Digital branding'
  | 'Cloud solutions';

export const portfolioCategories: PortfolioCategory[] = [
  'Websites',
  'Web applications',
  'Enterprise systems',
  'SaaS products',
  'Networking',
  'CCTV',
  'Access control',
  'Business automation',
  'Digital branding',
  'Cloud solutions',
];

export interface PortfolioProject {
  id: string;
  slug: string;
  code: string;
  title: string;
  category: PortfolioCategory;
  projectTypeClassification: 'DEMONSTRATION ARCHITECTURE' | 'REFERENCE BLUEPRINT' | 'INTERNAL ECOSYSTEM BUILD';
  shortSummary: string;
  description: string;
  businessChallenge: string;
  proposedSolution: string;
  technologies: string[];
  features: string[];
  implementationApproach: string[];
  engineeringBenchmarks: string[]; // Clearly labeled as architectural target benchmarks, not fabricated client stats
  liveDemoUrl?: string; // Only rendered when populated
  schematicPreview: {
    architectureTitle: string;
    nodes: { label: string; sublabel: string; status: string }[];
    metrics: { label: string; value: string }[];
  };
}

export const portfolioData: PortfolioProject[] = [
  {
    id: 'prj-01',
    slug: 'multi-tenant-property-arcade-suite',
    code: 'ARC-01 // SAAS',
    title: 'Multi-Property Commercial Arcade & Estate Billing Architecture',
    category: 'SaaS products',
    projectTypeClassification: 'INTERNAL ECOSYSTEM BUILD',
    shortSummary:
      'Reference SaaS architecture for RAM Property—automating lease lifecycles, sub-meter utility billing, SMS arrears reminders, and landlord remittance ledgers.',
    description:
      'An enterprise multi-tenant SaaS reference build designed for property management companies handling commercial shopping arcades and residential apartment blocks. The system replaces manual receipt books and fragmented Excel sheets with automated invoicing and verifiable ledger accounting.',
    businessChallenge:
      'Property managers overseeing hundreds of commercial shops and residential units face chronic rent arrears, unrecorded cash collections, disputes over shared water/electricity sub-meters, and time-consuming monthly landlord commission statements.',
    proposedSolution:
      'Engineered a multi-tenant web application featuring automated monthly rent and utility invoice generation, integrated Bulk SMS payment reminders, digital PDF receipting, maintenance expense deductions, and one-click landlord payout statements.',
    technologies: ['TypeScript', 'React', 'Laravel', 'PostgreSQL', 'Tailwind CSS', 'REST SMS Gateway API'],
    features: [
      'Hierarchical Property -> Block -> Floor -> Unit occupancy registry',
      'Automated UGX/USD lease escalation and recurring invoice scheduler',
      'Utility sub-meter reading reconciliation with automatic tenant apportionment',
      'Automated SMS reminders 5 days prior, on due date, and post-due',
      'Role-scoped portals for Property Managers, Accountants, and Field Caretakers',
    ],
    implementationApproach: [
      'Domain modeling of commercial arcade and residential lease structures in Uganda',
      'Double-entry ledger schema design ensuring zero balance drift between receipts and statements',
      'Integration of transactional SMS notification queues with delivery receipt logging',
      'Responsive UI optimization for property officers inspecting units on mobile tablets',
    ],
    engineeringBenchmarks: [
      'Sub-200ms ledger query response across 10,000+ historical rent transactions',
      '100% automated reconciliation between tenant receipts and landlord net payouts',
      'Zero unrecorded invoice adjustments via immutable audit logging',
    ],
    liveDemoUrl: '',
    schematicPreview: {
      architectureTitle: 'MULTI-TENANT LEASE & BILLING ENGINE',
      nodes: [
        { label: 'Lease & Unit Registry', sublabel: 'PostgreSQL Relational Core', status: 'Verified' },
        { label: 'Billing Cron & Sub-Meters', sublabel: 'Automated UGX/USD Invoicing', status: 'Active' },
        { label: 'SMS Notification Bus', sublabel: 'Arrears & Digital Receipts', status: 'Connected' },
        { label: 'Landlord Statement Engine', sublabel: 'Commission & Tax Net-Off', status: 'Balanced' },
      ],
      metrics: [
        { label: 'Architecture Type', value: 'Multi-Tenant SaaS' },
        { label: 'Ledger Integrity', value: 'ACID Compliant' },
        { label: 'Currency Support', value: 'UGX / USD' },
      ],
    },
  },
  {
    id: 'prj-02',
    slug: 'school-competency-bursar-portal',
    code: 'ARC-02 // SYS',
    title: 'Integrated Academic Competency Grading & Bursar Fee System',
    category: 'Enterprise systems',
    projectTypeClassification: 'INTERNAL ECOSYSTEM BUILD',
    shortSummary:
      'Reference implementation of RAM School uniting Uganda Competency-Based Curriculum assessment grading, bursar fee ledgers, and parent SMS broadcasts.',
    description:
      'Designed to modernize secondary and primary school administration by connecting the academic directorate (continuous assessment and end-of-term grading) with the bursar’s office (fee structures, exemptions, and payment reconciliation).',
    businessChallenge:
      'Schools struggle with the complex calculations required by competency-based continuous assessments alongside traditional exams, while bursars face long beginning-of-term queues verifying fee clearances.',
    proposedSolution:
      'Developed an integrated institutional portal where subject teachers enter continuous assessment scores online, class teachers review automatically computed descriptors, and bursars track real-time fee clearances with automated parent SMS receipts.',
    technologies: ['React', 'TypeScript', 'Node.js', 'MySQL', 'PDF Generation Engine', 'Bulk SMS API'],
    features: [
      'Configurable grading scales for both Competency-Based (20%/80%) and standard curricula',
      'Batch PDF report card generator with student photo, barcodes, and teacher remarks',
      'Bursar fee structure builder by class, boarding/day status, and custom bursaries',
      'Gate clearance list generation and instant parent SMS fee balance notifications',
    ],
    implementationApproach: [
      'Consultation with academic registrars and bursars to map termly workflows',
      'Role-based permission separation so teachers only edit marks for assigned subjects/streams',
      'High-speed batch PDF rendering optimized for printing 1,000+ report cards offline',
    ],
    engineeringBenchmarks: [
      'Batch generation of 500 printable PDF report cards in under 45 seconds',
      'Strict role isolation preventing unauthorized grade or fee balance tampering',
      'Mobile-responsive teacher mark-entry interface usable on standard smartphones',
    ],
    liveDemoUrl: '',
    schematicPreview: {
      architectureTitle: 'ACADEMIC & BURSAR SYNCHRONIZATION ARCHITECTURE',
      nodes: [
        { label: 'Teacher Mark Entry', sublabel: 'Competency & Exam Descriptors', status: 'Role-Locked' },
        { label: 'Grading & Report Engine', sublabel: 'Automated Batch PDF Compiler', status: 'Optimized' },
        { label: 'Bursar Fee Ledger', sublabel: 'Term Billing & Clearance Audit', status: 'Verified' },
        { label: 'Parent SMS Bridge', sublabel: 'Circulars & Balance Receipts', status: 'Active' },
      ],
      metrics: [
        { label: 'Curriculum Engine', value: 'CBC + Standard' },
        { label: 'Audit Trail', value: '100% Logged' },
        { label: 'Deployment Mode', value: 'Cloud / Hybrid LAN' },
      ],
    },
  },
  {
    id: 'prj-03',
    slug: 'fuel-station-wet-stock-telemetry',
    code: 'ARC-03 // WEBAPP',
    title: 'Forecourt Pump Shift & Underground Tank Reconciliation Web App',
    category: 'Web applications',
    projectTypeClassification: 'DEMONSTRATION ARCHITECTURE',
    shortSummary:
      'Demonstration web application for petroleum retailers tracking pump nozzle shift meters, attendant cash/Mobile Money drops, and underground tank dip variances.',
    description:
      'A specialized operational web application built for fuel station owners and managers to eliminate shift cash discrepancies and detect underground wet-stock variances across PMS (Petrol), AGO (Diesel), and BIK (Kerosene) tanks.',
    businessChallenge:
      'Fuel stations operate on high volume and tight margins; manual paper shift sheets make it easy to miss pump meter discrepancies, unauthorized fleet credit fueling, or gradual underground tank leakage.',
    proposedSolution:
      'Architected a shift-centric web application that locks opening meter readings from the previous shift’s verified closing, calculates exact expected revenue per nozzle, reconciles cash/Mobile Money/LPO drops, and plots daily tank dip variances.',
    technologies: ['TypeScript', 'React', 'Tailwind CSS', 'Laravel', 'PostgreSQL'],
    features: [
      'Sequential nozzle meter locking (Shift N Opening = Shift N-1 Closing)',
      'Pump testing / return-to-tank calibration deduction workflows',
      'Corporate fleet customer LPO credit limit enforcement by vehicle registration plate',
      'Underground tank dip-stick millimeter-to-litre chart conversion and variance alerting',
    ],
    implementationApproach: [
      'Mathematical modeling of nozzle meter rollovers, price changes, and tank calibration tables',
      'Designing high-contrast tablet interfaces for forecourt supervisors',
      'Implementing executive daily summary digests for off-site station directors',
    ],
    engineeringBenchmarks: [
      'Zero arithmetic drift between nozzle litre outputs and shift expected UGX totals',
      'Automated flagging of wet-stock variances exceeding +/- 0.25% tolerance',
      'Complete vehicle-level audit history for corporate credit accounts',
    ],
    liveDemoUrl: '',
    schematicPreview: {
      architectureTitle: 'FORECOURT SHIFT & TANK RECONCILIATION FLOW',
      nodes: [
        { label: 'Nozzle Meter Ledger', sublabel: 'Sequential Shift Lock', status: 'Enforced' },
        { label: 'Tender Drop Audit', sublabel: 'Cash / MoMo / POS / LPO', status: 'Balanced' },
        { label: 'Tank Dip Calibrator', sublabel: 'Wet-Stock Variance Engine', status: 'Monitored' },
        { label: 'Director Dashboard', sublabel: 'Multi-Station Daily P&L', status: 'Live' },
      ],
      metrics: [
        { label: 'Products Tracked', value: 'PMS / AGO / BIK / Lubes' },
        { label: 'Shift Locking', value: 'Cryptographic Seq' },
        { label: 'Variance Alert', value: 'Real-Time Threshold' },
      ],
    },
  },
  {
    id: 'prj-04',
    slug: 'enterprise-corporate-portal-architecture',
    code: 'ARC-04 // WEB',
    title: 'High-Performance Corporate & Institutional Web Platform Blueprint',
    category: 'Websites',
    projectTypeClassification: 'DEMONSTRATION ARCHITECTURE',
    shortSummary:
      'Reference corporate web architecture engineered for sub-2s mobile load times, WCAG 2.2 AA accessibility, Schema.org SEO, and zero-backend security.',
    description:
      'A demonstration of RAM TECH’s approach to enterprise corporate websites—combining editorial typography, modular component engineering, technical SEO structured data, and resilient static hosting architecture.',
    businessChallenge:
      'Many corporate websites in the region rely on bloated, unmaintained CMS plugins that load slowly on mobile networks, suffer frequent security compromises, and fail to rank on search engines.',
    proposedSolution:
      'Engineered a static-first React and TypeScript web architecture with pre-structured JSON-LD schemas, responsive Bento-grid layouts, reduced-motion accessibility compliance, and serverless form endpoints.',
    technologies: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Framer Motion', 'Schema.org JSON-LD'],
    features: [
      'Asymmetric architectural layouts with high-contrast dark and light section cadence',
      'Mega-menu navigation, breadcrumb trails, and keyboard-accessible focus states',
      'Dynamic SEO title, canonical tag, and structured data injection per page',
      'Resilient external form integration with client-side validation and spam protection',
    ],
    implementationApproach: [
      'Establishing design tokens and centralized TypeScript content configurations',
      'Building reusable accessible UI primitives and interactive system schematics',
      'Optimizing bundle sizes and asset delivery for mobile network efficiency',
    ],
    engineeringBenchmarks: [
      'Target 95+ Lighthouse Performance, Accessibility, Best Practices, and SEO scores',
      'Zero database or CMS plugin attack surface in production',
      'Sub-100ms client-side route transitions across all internal pages',
    ],
    liveDemoUrl: '',
    schematicPreview: {
      architectureTitle: 'STATIC-FIRST ENTERPRISE WEB TOPOLOGY',
      nodes: [
        { label: 'Global Edge CDN', sublabel: 'TLS 1.3 + Brotli Compression', status: 'Hardened' },
        { label: 'React + TypeScript SPA/SSG', sublabel: 'Modular Design System', status: 'Optimized' },
        { label: 'Schema.org SEO Engine', sublabel: 'Organization & Service JSON-LD', status: 'Indexed' },
        { label: 'Serverless Form Relay', sublabel: 'Validated HTTPS Dispatch', status: 'Secured' },
      ],
      metrics: [
        { label: 'Accessibility Target', value: 'WCAG 2.2 AA' },
        { label: 'Attack Surface', value: 'Zero SQL/CMS' },
        { label: 'Mobile Responsive', value: '320px — 4K' },
      ],
    },
  },
  {
    id: 'prj-05',
    slug: 'multi-floor-campus-vlan-network-blueprint',
    code: 'ARC-05 // NET',
    title: 'Multi-Floor Corporate Office & Campus Segmented Network Blueprint',
    category: 'Networking',
    projectTypeClassification: 'REFERENCE BLUEPRINT',
    shortSummary:
      'Reference enterprise LAN/WAN topology featuring Dual-ISP failover, Cat6A/Fiber structured cabling, 5-VLAN isolation, and roaming ceiling Wi-Fi.',
    description:
      'An engineering reference design illustrating how RAM TECH architects resilient local area networks for multi-story office buildings, schools, and hospitals—eliminating single points of failure and flat-network security risks.',
    businessChallenge:
      'Organizations often grow organically with unmanaged switches cascaded together, resulting in broadcast storms, dead Wi-Fi zones, and guest phones sharing the same network segment as accounting servers.',
    proposedSolution:
      'Designed a hierarchical Core-Distribution-Access network topology with Dual-WAN automatic ISP failover, managed L2/L3 PoE+ switching, structured patch panels, and five strictly isolated VLANs.',
    technologies: ['Dual-WAN Failover Routing', 'Managed L2/L3 PoE+ Switches', '802.1Q VLAN Tagging', 'Cat6A & Fiber Trunking', 'Enterprise Roaming Wi-Fi'],
    features: [
      'Automated Dual-ISP failover switching between Primary Fiber and Secondary Backup links in <3 seconds',
      'Strict 802.1Q VLAN isolation: Management (VLAN 10), Staff LAN (VLAN 20), VoIP (VLAN 30), Surveillance CCTV (VLAN 40), and Guest Captive Portal (VLAN 50)',
      'Centralized controller-managed ceiling Wi-Fi access points with seamless roaming and bandwidth throttling for guests',
      'Standards-compliant rack dressing with patch panels, horizontal cable managers, and UPS runtime backup',
    ],
    implementationApproach: [
      'Floor-plan RF heatmapping and cable pathway measurement',
      'Core rack assembly, fiber backbone termination, and horizontal Cat6A port labeling',
      'Firewall inter-VLAN ACL policy hardening and failover stress testing',
    ],
    engineeringBenchmarks: [
      'Complete isolation between Guest Wi-Fi traffic and internal corporate servers',
      'Every copper drop labeled and Fluke/continuity verified from patch panel to wall faceplate',
      'Continuous network operation during single-ISP outages',
    ],
    liveDemoUrl: '',
    schematicPreview: {
      architectureTitle: 'HIERARCHICAL 5-VLAN ENTERPRISE NETWORK TOPOLOGY',
      nodes: [
        { label: 'Dual-ISP Edge Router', sublabel: 'Fiber Primary + LTE/Fiber Backup', status: 'Auto-Failover' },
        { label: 'Next-Gen Firewall Core', sublabel: 'Inter-VLAN ACL & VPN Concentrator', status: 'Enforced' },
        { label: 'Managed PoE+ Switch Stack', sublabel: 'VLAN 10/20/30/40/50 Isolation', status: 'Segmented' },
        { label: 'Ceiling Wi-Fi & Wall Drops', sublabel: 'Seamless Roaming + Labeled Cat6A', status: 'Certified' },
      ],
      metrics: [
        { label: 'Logical Segments', value: '5 Isolated VLANs' },
        { label: 'WAN Redundancy', value: 'Active / Passive' },
        { label: 'Cabling Standard', value: 'TIA/EIA-568' },
      ],
    },
  },
  {
    id: 'prj-06',
    slug: 'perimeter-hd-ip-surveillance-architecture',
    code: 'ARC-06 // CCTV',
    title: 'High-Retention IP CCTV & Intelligent Perimeter Surveillance Blueprint',
    category: 'CCTV',
    projectTypeClassification: 'REFERENCE BLUEPRINT',
    shortSummary:
      'Reference surveillance architecture combining PoE IP cameras, dedicated CCTV VLANs, RAID-backed NVR retention, and encrypted remote mobile monitoring.',
    description:
      'A reference physical security specification demonstrating how RAM TECH designs high-reliability CCTV systems for warehouses, fuel stations, commercial buildings, and estates.',
    businessChallenge:
      'Poorly planned CCTV installations suffer from nighttime glare, short 3-day recording retention, unencrypted internet exposure, and complete shutdown whenever mains electricity fluctuates.',
    proposedSolution:
      'Engineered an IP surveillance blueprint utilizing H.265+ compression, Wide Dynamic Range (WDR) night-vision optics, dedicated PoE switch power budgets with UPS backup, and 60-day surveillance-grade NVR storage.',
    technologies: ['PoE IP67 Cameras', 'H.265+ Smart Codec', 'Multi-Bay RAID NVR', 'Dedicated Surveillance VLAN', 'Encrypted Mobile VMS'],
    features: [
      'Strategic camera placement eliminating perimeter, gate, cash-office, and loading-bay blind spots',
      'H.265+ encoding reducing storage consumption by up to 50% while preserving 4MP/8MP clarity',
      'Smart line-crossing and perimeter intrusion alerts pushed to security command mobile devices',
      'Lockable ventilated NVR cabinet with dedicated pure-sine-wave UPS battery backup',
    ],
    implementationApproach: [
      'Optical lens focal-length selection (2.8mm wide vs. varifocal zoom for gates)',
      'Bitrate and terabyte storage calculation for guaranteed 30-to-90-day retention',
      'Weatherproof conduit routing, junction box sealing, and NVR credential hardening',
    ],
    engineeringBenchmarks: [
      'Guaranteed 60-day continuous + motion event retention calculation',
      'Zero impact on office internet bandwidth via isolated CCTV VLAN 40',
      'Uninterrupted recording during power transitions via dedicated UPS sizing',
    ],
    liveDemoUrl: '',
    schematicPreview: {
      architectureTitle: 'ISOLATED POE SURVEILLANCE & NVR STORAGE ARCHITECTURE',
      nodes: [
        { label: 'Perimeter & Indoor IP Cameras', sublabel: '4MP/8MP WDR + Color Night Vision', status: 'IP67 Sealed' },
        { label: 'Dedicated PoE+ Switch Bus', sublabel: 'Isolated Surveillance VLAN 40', status: 'UPS Backed' },
        { label: 'Enterprise Multi-Bay NVR', sublabel: 'H.265+ 60-Day Retention Array', status: 'Hardened' },
        { label: 'Encrypted Mobile VMS', sublabel: 'Director & Security Command App', status: 'TLS Secured' },
      ],
      metrics: [
        { label: 'Video Codec', value: 'H.265+ High Efficiency' },
        { label: 'Retention Target', value: '30 — 90 Days' },
        { label: 'Ingress Protection', value: 'IP67 Weatherproof' },
      ],
    },
  },
  {
    id: 'prj-07',
    slug: 'biometric-door-turnstile-access-blueprint',
    code: 'ARC-07 // ACC',
    title: 'Biometric Facial/Fingerprint Access Control & HR Time-Attendance Blueprint',
    category: 'Access control',
    projectTypeClassification: 'REFERENCE BLUEPRINT',
    shortSummary:
      'Reference physical access and attendance architecture integrating facial/fingerprint terminals, electromagnetic door locks, fire fail-safes, and HR payroll sync.',
    description:
      'Demonstrates RAM TECH’s engineering standard for securing corporate lobbies, server rooms, laboratories, and industrial gates while automating employee shift attendance.',
    businessChallenge:
      'Physical keys are easily duplicated or lost, unauthorized visitors wander into restricted zones, and manual paper attendance registers result in payroll disputes.',
    proposedSolution:
      'Designed an integrated access control topology combining anti-spoofing facial/fingerprint readers, 600lbs/1200lbs electromagnetic locks with battery backup, emergency break-glass releases, and automated TCP/IP push to RAM HR.',
    technologies: ['Facial & Fingerprint Biometrics', 'MIFARE Encrypted RFID', 'Fail-Safe Maglocks', 'Battery-Backed PSU', 'Real-Time Attendance Push API'],
    features: [
      'Time-zone and role-based door access permissions (e.g., Server Room restricted to IT Admins)',
      'Emergency fire-alarm relay integration and manual break-glass units for life-safety compliance',
      'Real-time push of employee clock-in and clock-out timestamps to HR & Payroll software',
      'IP video intercom integration for reception desk visitor verification and remote door release',
    ],
    implementationApproach: [
      'Door frame structural inspection (U-brackets for frameless glass, ZL-brackets for inward doors)',
      'Wiring concealed low-voltage power supplies with 12V deep-cycle backup batteries',
      'Biometric template enrollment and shift timetable configuration',
    ],
    engineeringBenchmarks: [
      'Sub-0.5 second biometric verification speed at high-traffic entry points',
      '100% life-safety fail-safe release compliance upon emergency trigger',
      'Automated attendance log synchronization eliminating manual timesheet entry',
    ],
    liveDemoUrl: '',
    schematicPreview: {
      architectureTitle: 'BIOMETRIC ACCESS & PAYROLL SYNCHRONIZATION TOPOLOGY',
      nodes: [
        { label: 'Biometric / RFID Reader', sublabel: 'Face + Fingerprint + Smart Card', status: 'Enrolled' },
        { label: 'Access Controller & PSU', sublabel: '12V Battery Backup + Fire Relay', status: 'Fail-Safe' },
        { label: 'Electromagnetic Lock / Turnstile', sublabel: '600lb Maglock + Break-Glass', status: 'Secured' },
        { label: 'RAM HR Attendance Engine', sublabel: 'Automated Shift & Overtime Sync', status: 'Synced' },
      ],
      metrics: [
        { label: 'Auth Modes', value: 'Face / Finger / RFID' },
        { label: 'Fire Safety', value: 'Fail-Safe Release' },
        { label: 'Payroll Link', value: 'Real-Time TCP/IP' },
      ],
    },
  },
  {
    id: 'prj-08',
    slug: 'automated-invoice-ocr-lead-workflow',
    code: 'ARC-08 // AUTO',
    title: 'Intelligent Invoice OCR & Multi-Channel Lead Triage Automation',
    category: 'Business automation',
    projectTypeClassification: 'DEMONSTRATION ARCHITECTURE',
    shortSummary:
      'Demonstration workflow automation pipeline combining structured document data extraction, CRM lead routing, and instant SMS/Email notifications.',
    description:
      'Illustrates how RAM TECH connects web forms, supplier documents, CRM pipelines, and SMS gateways into automated event-driven workflows that eliminate repetitive clerical tasks.',
    businessChallenge:
      'Operations teams lose hours manually copying web inquiry details into spreadsheets and re-typing supplier invoice lines into inventory systems, causing slow response times and human transcription errors.',
    proposedSolution:
      'Built an event-driven automation pipeline that validates incoming webhooks, extracts structured fields from uploaded supplier PDFs with human review checkpoints, creates CRM records automatically, and dispatches instant SMS alerts.',
    technologies: ['Node.js', 'Python', 'TypeScript', 'Webhook Queues', 'OCR Document Parsing', 'REST APIs'],
    features: [
      'Instant webhook capture from corporate forms with automatic CRM deal creation',
      'Automated SMS acknowledgement to the prospective client and alert to the assigned account manager',
      'Structured OCR parsing of supplier invoices (Vendor, Date, Tin/Ref, Line Items, Total UGX) with confidence scoring',
      'Human-in-the-loop approval screen before committing extracted records to the accounting ledger',
    ],
    implementationApproach: [
      'Mapping trigger events, transformation rules, and target API schemas',
      'Implementing idempotency keys and dead-letter retry queues so no event is ever dropped',
      'Setting strict validation thresholds requiring human sign-off for financial postings',
    ],
    engineeringBenchmarks: [
      'Lead acknowledgment dispatched in under 5 seconds of form submission',
      'Zero silent failures via persistent retry queues and admin error alerts',
      'Full audit log of automated vs. human-approved field modifications',
    ],
    liveDemoUrl: '',
    schematicPreview: {
      architectureTitle: 'EVENT-DRIVEN OCR & LEAD ORCHESTRATION PIPELINE',
      nodes: [
        { label: 'Inbound Event Trigger', sublabel: 'Web Form / Supplier PDF Upload', status: 'Validated' },
        { label: 'Processing & OCR Engine', sublabel: 'Field Extraction + Confidence Check', status: 'Guardrailed' },
        { label: 'Human-in-the-Loop Gate', sublabel: '1-Click Exception Verification', status: 'Audited' },
        { label: 'Target Systems Sync', sublabel: 'RAM CRM + ERP + SMS Dispatch', status: 'Completed' },
      ],
      metrics: [
        { label: 'Trigger Latency', value: '< 1.5 Seconds' },
        { label: 'Data Accuracy', value: 'Human-Verified Gate' },
        { label: 'Reliability', value: 'Idempotent Queue' },
      ],
    },
  },
  {
    id: 'prj-09',
    slug: 'enterprise-visual-identity-design-system',
    code: 'ARC-09 // BRD',
    title: 'Enterprise Technology Brand Identity & Design System Architecture',
    category: 'Digital branding',
    projectTypeClassification: 'DEMONSTRATION ARCHITECTURE',
    shortSummary:
      'Comprehensive corporate branding system showcasing geometric typography, color tokens, executive stationery, and UI component standards.',
    description:
      'A reference branding and design-system architecture demonstrating how RAM TECH crafts cohesive corporate identities that translate effortlessly across print profiles, pitch decks, signage, and digital software interfaces.',
    businessChallenge:
      'Many growing enterprises suffer from fragmented visual identities—using low-resolution logos, inconsistent colors, and unformatted documents that weaken their authority during enterprise tenders.',
    proposedSolution:
      'Developed a unified Brand & UI Design System specifying vector logo geometry, dark/light color contrast ratios, typographic scales, proposal templates, and reusable frontend design tokens.',
    technologies: ['Design Tokens', 'Vector Geometry', 'Space Grotesk & Inter Scales', 'WCAG Contrast Matrix', 'Print & Digital Templates'],
    features: [
      'Master vector logo suite (Primary, Monochrome, Reversed, and Favicon marks) with clear-space rules',
      'Accessible color token palette validated against WCAG 2.2 AA contrast ratios',
      'Standardized executive company profile, technical proposal, and quotation document templates',
      'Synchronized CSS/Tailwind design tokens connecting brand guidelines directly to production web code',
    ],
    implementationApproach: [
      'Strategic positioning audit and competitive landscape differentiation',
      'Geometric grid construction of brand marks and typographic hierarchy',
      'Packaging master assets and usage documentation for internal and external teams',
    ],
    engineeringBenchmarks: [
      '100% visual consistency between print corporate profiles and digital web interfaces',
      'WCAG AA/AAA compliant contrast ratios across all text and interactive states',
      'Scalable vector assets ready for everything from 16px favicons to building signage',
    ],
    liveDemoUrl: '',
    schematicPreview: {
      architectureTitle: 'UNIFIED BRAND & UI TOKEN DESIGN SYSTEM',
      nodes: [
        { label: 'Brand Strategy Core', sublabel: 'Positioning & Editorial Voice', status: 'Defined' },
        { label: 'Visual Identity Tokens', sublabel: 'Color Palette & Typographic Scale', status: 'WCAG Verified' },
        { label: 'Corporate Collateral Suite', sublabel: 'Profiles, Proposals & Stationery', status: 'Standardized' },
        { label: 'Frontend Component Library', sublabel: 'React + Tailwind CSS Sync', status: 'Production' },
      ],
      metrics: [
        { label: 'Contrast Standard', value: 'WCAG 2.2 AA+' },
        { label: 'Asset Formats', value: 'SVG / PDF / CSS Tokens' },
        { label: 'Brand Cohesion', value: 'Print-to-Digital' },
      ],
    },
  },
  {
    id: 'prj-10',
    slug: 'docker-cloud-devops-321-backup-architecture',
    code: 'ARC-10 // CLD',
    title: 'Containerized Cloud Application Hosting & 3-2-1 Encrypted Backup Blueprint',
    category: 'Cloud solutions',
    projectTypeClassification: 'REFERENCE BLUEPRINT',
    shortSummary:
      'Reference DevOps and cloud hosting architecture featuring Docker isolation, Cloudflare WAF/SSL, SPF/DKIM/DMARC email hardening, and automated 3-2-1 backups.',
    description:
      'An infrastructure reference blueprint demonstrating how RAM TECH deploys, secures, and backs up mission-critical web applications, databases, and corporate email domains in the cloud.',
    businessChallenge:
      'Deploying business applications on unhardened single servers without automated off-site backups or CI/CD pipelines exposes organizations to catastrophic data loss and prolonged downtime.',
    proposedSolution:
      'Architected a containerized Linux cloud environment fronted by Cloudflare CDN/WAF, automated GitHub Actions deployment pipelines, hardened domain DNS/email records, and encrypted daily off-site database snapshots.',
    technologies: ['Linux (Ubuntu LTS)', 'Docker & Docker Compose', 'Git & GitHub Actions', 'Cloudflare DNS/WAF/SSL', 'PostgreSQL Automated Backups'],
    features: [
      'Isolated Docker containers for web servers, application workers, Redis caches, and databases',
      'Zero-downtime CI/CD deployment pipeline triggered from protected Git branches',
      'Hardened domain DNS with strict SPF, DKIM, and DMARC policies preventing email spoofing',
      'Automated nightly encrypted database dumps replicated to geographically separate object storage (3-2-1 rule)',
    ],
    implementationApproach: [
      'Provisioning and SSH/firewall hardening of Linux cloud compute instances',
      'Configuring reverse-proxy TLS 1.3 encryption and Cloudflare edge protection',
      'Scripting automated backup jobs with cryptographic checksum verification and restoration drills',
    ],
    engineeringBenchmarks: [
      'Automated daily recovery-point snapshots with verified restoration integrity',
      'A+ SSL Labs encryption rating and full DMARC email authentication alignment',
      'Reproducible infrastructure configuration via version-controlled Dockerfiles',
    ],
    liveDemoUrl: '',
    schematicPreview: {
      architectureTitle: 'CONTAINERIZED CLOUD & 3-2-1 BACKUP ARCHITECTURE',
      nodes: [
        { label: 'Cloudflare Edge & DNS', sublabel: 'WAF + TLS 1.3 + SPF/DKIM/DMARC', status: 'Protected' },
        { label: 'Docker Production Host', sublabel: 'App + Worker + Redis Containers', status: 'Isolated' },
        { label: 'Primary Database Cluster', sublabel: 'PostgreSQL / MySQL Encrypted Volume', status: 'Active' },
        { label: 'Off-Site Vault Storage', sublabel: 'Nightly Encrypted 3-2-1 Snapshots', status: 'Verified' },
      ],
      metrics: [
        { label: 'Backup Strategy', value: '3-2-1 Encrypted' },
        { label: 'Deployment Pipeline', value: 'GitHub CI/CD' },
        { label: 'Email Security', value: 'SPF + DKIM + DMARC' },
      ],
    },
  },
];
