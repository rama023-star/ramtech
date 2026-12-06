export type InsightCategory =
  | 'Software development'
  | 'Artificial intelligence'
  | 'Cybersecurity'
  | 'Networking'
  | 'Cloud computing'
  | 'Business automation'
  | 'Digital transformation'
  | 'Technology insights'
  | 'Company announcements';

export const insightCategories: InsightCategory[] = [
  'Software development',
  'Artificial intelligence',
  'Cybersecurity',
  'Networking',
  'Cloud computing',
  'Business automation',
  'Digital transformation',
  'Technology insights',
  'Company announcements',
];

export interface ArticleSection {
  heading: string;
  paragraphs: string[];
  bulletPoints?: string[];
  technicalCallout?: {
    title: string;
    codeOrSpec: string;
  };
}

export interface InsightArticle {
  id: string;
  slug: string;
  code: string;
  title: string;
  description: string;
  category: InsightCategory;
  author: string;
  authorRole: string;
  publishedDate: string;
  readingTime: string;
  seoKeywords: string[];
  relatedSlugs: string[];
  sections: ArticleSection[];
}

export const insightsData: InsightArticle[] = [
  {
    id: 'art-01',
    slug: 'architecting-offline-resilient-business-systems-east-africa',
    code: 'INS-01 // DEV',
    title: 'Architecting Offline-Resilient Business Systems for Ugandan & East African Enterprises',
    description:
      'How modern POS, school, and inventory applications maintain uninterrupted transaction integrity during intermittent internet connectivity.',
    category: 'Software development',
    author: 'RAM TECH Systems Architecture Practice',
    authorRole: 'Software Engineering Division',
    publishedDate: '2025-02-10',
    readingTime: '6 min read',
    seoKeywords: ['Software development company in Uganda', 'Business management systems Uganda', 'Offline POS architecture'],
    relatedSlugs: ['3-2-1-backup-cybersecurity-baseline-uganda-smes', 'vlan-segmentation-dual-isp-failover-enterprise-networks'],
    sections: [
      {
        heading: '1. The Connectivity Reality in High-Transaction Environments',
        paragraphs: [
          'For supermarkets, pharmacies, hardware depots, and fuel stations operating across Kampala and upcountry commercial hubs, a five-minute internet drop during peak trading hours cannot bring customer billing to a halt.',
          'When software is built under the naive assumption of permanent, low-latency fiber connectivity, minor ISP fluctuations result in frozen checkout screens, duplicate payment submissions, or staff reverting to unrecorded paper receipts.',
        ],
      },
      {
        heading: '2. Local-First Transaction Queues & Idempotent Sync',
        paragraphs: [
          'At RAM TECH, we engineer high-frequency operational interfaces using a local-first caching pattern paired with idempotent synchronization APIs. Every receipt or stock movement is assigned a cryptographically unique UUID on the client workstation before transmission.',
          'If the wide-area internet link is temporarily unreachable, transactions commit to an encrypted local store and continue driving local thermal receipt printers over the LAN. The moment connectivity resumes, the background worker flushes queued records in strict chronological order without creating duplicate ledger entries.',
        ],
        bulletPoints: [
          'Deterministic client-side UUIDv7 generation with embedded millisecond timestamps',
          'Idempotency keys on backend REST endpoints preventing double-posting during network retries',
          'Conflict-free delta reconciliation for shift closings and stock adjustments',
        ],
        technicalCallout: {
          title: 'ARCHITECTURAL PATTERN // IDEMPOTENT SYNC HEADER',
          codeOrSpec: 'POST /api/v1/pos/transactions | Header: X-Idempotency-Key: 0194f1a2-8c40-7b12-9a11-442910c8e104',
        },
      },
      {
        heading: '3. Designing for Low-Bandwidth Mobile Oversight',
        paragraphs: [
          'While counter terminals benefit from local caching, company directors often inspect dashboards on mobile connections while traveling. By separating analytical summary views from heavy raw transaction tables and utilizing compressed JSON payloads, executive dashboards load in under two seconds even on standard 4G mobile networks.',
        ],
      },
    ],
  },
  {
    id: 'art-02',
    slug: '3-2-1-backup-cybersecurity-baseline-uganda-smes',
    code: 'INS-02 // SEC',
    title: 'The 3-2-1 Backup & Zero-Trust Baseline: Protecting Organizational Data Against Ransomware',
    description:
      'A practical engineering checklist for securing financial databases, enforcing Multi-Factor Authentication, and verifying disaster recovery.',
    category: 'Cybersecurity',
    author: 'RAM TECH Security & Infrastructure Team',
    authorRole: 'Cybersecurity & Data Protection Division',
    publishedDate: '2025-02-04',
    readingTime: '7 min read',
    seoKeywords: ['Cybersecurity services Uganda', 'Data backup and recovery Uganda', 'IT support services Uganda'],
    relatedSlugs: ['architecting-offline-resilient-business-systems-east-africa', 'cloud-migration-corporate-email-authentication-spf-dkim-dmarc'],
    sections: [
      {
        heading: '1. Why USB Drive Backups Fail When You Need Them Most',
        paragraphs: [
          'Many growing businesses believe their accounting or customer data is backed up because someone copies files onto an external hard drive once a week. In practice, if that external drive remains plugged into a workstation infected by ransomware—or is stored in the same office cabinet during a fire or theft—both the primary database and the backup are lost simultaneously.',
        ],
      },
      {
        heading: '2. Implementing the Verified 3-2-1 Backup Architecture',
        paragraphs: [
          'Enterprise data resilience relies on the battle-tested 3-2-1 rule: maintain at least three copies of your critical data, across two different storage media, with at least one immutable encrypted copy stored off-site in the cloud.',
        ],
        bulletPoints: [
          'Copy 1: Primary production database running on RAID-protected NVMe storage',
          'Copy 2: Automated nightly snapshot written to an isolated local NAS or backup server',
          'Copy 3: Client-side encrypted archive replicated off-site to immutable cloud object storage',
          'Quarterly Restoration Drills: A backup is only valid once a full test restore has been verified',
        ],
        technicalCallout: {
          title: 'BACKUP VERIFICATION STANDARD // RPO & RTO',
          codeOrSpec: 'Recovery Point Objective (RPO): < 24 Hours | Encryption: AES-256-GCM prior to off-site egress',
        },
      },
      {
        heading: '3. Least-Privilege Access & Multi-Factor Governance',
        paragraphs: [
          'Alongside resilient backups, organizations must eliminate shared "Admin" accounts. Every staff member should authenticate with an individual user profile protected by Multi-Factor Authentication (MFA) and scoped strictly to the modules required by their job description.',
        ],
      },
    ],
  },
  {
    id: 'art-03',
    slug: 'vlan-segmentation-dual-isp-failover-enterprise-networks',
    code: 'INS-03 // NET',
    title: 'Eliminating Office Network Downtime: Structured Cabling, VLAN Segmentation & Dual-ISP Failover',
    description:
      'Why flat office networks fail as staff headcount grows—and how managed L2/L3 switching and automatic WAN failover transform reliability.',
    category: 'Networking',
    author: 'RAM TECH Network Engineering Practice',
    authorRole: 'IT Infrastructure & Networking Division',
    publishedDate: '2025-01-28',
    readingTime: '5 min read',
    seoKeywords: ['Networking services Uganda', 'Structured cabling Kampala', 'IT company in Uganda'],
    relatedSlugs: ['intelligent-ip-cctv-storage-retention-biometric-access', '3-2-1-backup-cybersecurity-baseline-uganda-smes'],
    sections: [
      {
        heading: '1. The Hidden Cost of Daisy-Chained Unmanaged Switches',
        paragraphs: [
          'As offices expand from ten employees to fifty or more, adding small desktop switches under desks creates a fragile, unmonitored "flat network." Broadcast traffic from IP cameras, printers, and visitor smartphones competes directly with ERP and VoIP traffic, while a single looped patch cable can take down the entire building.',
        ],
      },
      {
        heading: '2. Logical Isolation with 802.1Q VLANs',
        paragraphs: [
          'By replacing cascaded unmanaged switches with a centralized rack of managed PoE+ switches, RAM TECH segments physical infrastructure into isolated virtual networks (VLANs). Visitors connected to Guest Wi-Fi can browse the internet smoothly while remaining mathematically blocked from probing internal file servers, accounting machines, or NVR camera recorders.',
        ],
        bulletPoints: [
          'VLAN 10 — Network Management & Core Infrastructure',
          'VLAN 20 — Corporate Staff Workstations & Printers',
          'VLAN 30 — Voice over IP (VoIP) with QoS Priority',
          'VLAN 40 — Isolated IP CCTV Cameras & NVR Storage',
          'VLAN 50 — Throttled Guest Wi-Fi with Captive Portal',
        ],
      },
      {
        heading: '3. Dual-WAN Failover for Uninterrupted Operations',
        paragraphs: [
          'Configuring an enterprise edge router with two independent internet connections (for example, a primary fiber link and a secondary provider or enterprise LTE link) enables automated ping health monitoring. If the primary fiber cut occurs, traffic routes over the secondary link within seconds without manual cable swapping.',
        ],
      },
    ],
  },
  {
    id: 'art-04',
    slug: 'practical-ai-workflow-automation-without-hype',
    code: 'INS-04 // AI',
    title: 'Practical AI & Deterministic Workflow Automation: Moving Beyond Hype to Measurable ROI',
    description:
      'How to combine rule-based process automation with guardrailed AI document extraction and customer support assistants.',
    category: 'Artificial intelligence',
    author: 'RAM TECH AI & Automation Practice',
    authorRole: 'Enterprise Systems & AI Division',
    publishedDate: '2025-01-19',
    readingTime: '6 min read',
    seoKeywords: ['Business automation solutions Uganda', 'AI integration Uganda', 'IT consulting Kampala'],
    relatedSlugs: ['architecting-offline-resilient-business-systems-east-africa', 'digital-transformation-roadmap-paper-to-erp'],
    sections: [
      {
        heading: '1. Knowing When to Use Deterministic Rules vs. AI Models',
        paragraphs: [
          'Not every business problem requires a generative AI model. When calculating VAT, reconciling a tenant’s rent balance, or triggering an SMS receipt, organizations need 100% deterministic, rule-based workflow automation where the same input always produces the exact same mathematical output.',
          'Artificial Intelligence shines when handling unstructured inputs: extracting line items from scanned supplier invoices, categorizing incoming customer support emails, or answering prospect questions from a verified policy handbook.',
        ],
      },
      {
        heading: '2. Retrieval-Augmented Generation (RAG) & Human-in-the-Loop Controls',
        paragraphs: [
          'To deploy AI safely in an enterprise setting, RAM TECH implements strict Retrieval-Augmented Generation (RAG) boundaries and human-in-the-loop approval checkpoints. For document OCR, extracted invoice fields are highlighted side-by-side with the original PDF so an accountant can verify and approve the posting in one click rather than typing twenty fields from scratch.',
        ],
        bulletPoints: [
          'Strict grounding: chatbots only cite approved company service manuals and pricing tables',
          'Confidence thresholds: low-confidence OCR fields are automatically flagged for human inspection',
          'Complete auditability: every automated trigger and human approval is timestamped',
        ],
      },
    ],
  },
  {
    id: 'art-05',
    slug: 'cloud-migration-corporate-email-authentication-spf-dkim-dmarc',
    code: 'INS-05 // CLD',
    title: 'Securing Corporate Identity in the Cloud: Domain Ownership, SPF, DKIM & DMARC Explained',
    description:
      'Why moving off free webmail addresses is only the first step—and how proper DNS authentication stops email spoofing and improves deliverability.',
    category: 'Cloud computing',
    author: 'RAM TECH Cloud & DevOps Practice',
    authorRole: 'Cloud Computing & Hosting Division',
    publishedDate: '2025-01-11',
    readingTime: '5 min read',
    seoKeywords: ['Cloud solutions Uganda', 'Business email setup Uganda', 'Website development Kampala'],
    relatedSlugs: ['3-2-1-backup-cybersecurity-baseline-uganda-smes', 'vlan-segmentation-dual-isp-failover-enterprise-networks'],
    sections: [
      {
        heading: '1. The Business Risk of Unauthenticated Corporate Domains',
        paragraphs: [
          'Registering an official `.co.ug` or `.com` domain gives your organization professional credibility. However, if your domain DNS records lack proper cryptographic email authentication, malicious actors can send fake payment change instructions that appear to come directly from your managing director’s email address.',
        ],
      },
      {
        heading: '2. The Three Pillars of Email Authentication',
        paragraphs: [
          'Every corporate domain configured by RAM TECH includes three mandatory DNS security standards that protect both your brand reputation and your inbox delivery rates:',
        ],
        bulletPoints: [
          'SPF (Sender Policy Framework): Explicitly lists which mail servers are authorized to send email on behalf of your domain',
          'DKIM (DomainKeys Identified Mail): Attaches a cryptographic digital signature to every outgoing message header',
          'DMARC (Domain-based Message Authentication, Reporting & Conformance): Instructs receiving servers to quarantine or reject spoofed emails that fail SPF and DKIM checks',
        ],
        technicalCallout: {
          title: 'DNS HARDENING SPECIFICATION',
          codeOrSpec: '_dmarc.yourdomain.ug TXT "v=DMARC1; p=quarantine; rua=mailto:dmarc-reports@yourdomain.ug; pct=100"',
        },
      },
    ],
  },
  {
    id: 'art-06',
    slug: 'automating-property-fuel-retail-reconciliation',
    code: 'INS-06 // AUTO',
    title: 'Closing the Revenue Leakage Gap in Property Management, Retail & Fuel Stations',
    description:
      'How automated invoicing, shift-locked POS/pump meters, and transactional SMS receipts protect cashflow and build stakeholder trust.',
    category: 'Business automation',
    author: 'RAM TECH Business Systems Division',
    authorRole: 'Enterprise Software Practice',
    publishedDate: '2025-01-03',
    readingTime: '6 min read',
    seoKeywords: ['Business management systems Uganda', 'Property management software Uganda', 'Fuel station management system'],
    relatedSlugs: ['architecting-offline-resilient-business-systems-east-africa', 'practical-ai-workflow-automation-without-hype'],
    sections: [
      {
        heading: '1. Why Carbon-Copy Paper Receipt Books Leak Revenue',
        paragraphs: [
          'In property management arcades, retail depots, and petrol stations, carbon-copy receipt books create three recurring operational vulnerabilities: delayed visibility for directors, arithmetic errors when totaling customer balances, and no automatic verification for the payer.',
        ],
      },
      {
        heading: '2. Instant Customer Verification via Automated SMS Receipts',
        paragraphs: [
          'When a tenant pays rent or a customer clears an invoice in RAM Property or RAM POS, the system immediately dispatches an automated SMS receipt stating the exact UGX amount received, receipt reference number, and updated account balance. This turns every customer into an instant auditor—eliminating unrecorded collections.',
        ],
      },
    ],
  },
  {
    id: 'art-07',
    slug: 'digital-transformation-roadmap-paper-to-erp',
    code: 'INS-07 // DX',
    title: 'A Pragmatic 4-Stage Digital Transformation Roadmap for Growing Organizations',
    description:
      'How to modernize legacy paper and spreadsheet operations incrementally without overwhelming staff or disrupting daily business.',
    category: 'Digital transformation',
    author: 'RAM TECH Advisory Practice',
    authorRole: 'IT Consulting Division',
    publishedDate: '2024-12-18',
    readingTime: '7 min read',
    seoKeywords: ['IT consulting Kampala', 'Digital transformation Uganda', 'Enterprise software Uganda'],
    relatedSlugs: ['automating-property-fuel-retail-reconciliation', 'practical-ai-workflow-automation-without-hype'],
    sections: [
      {
        heading: '1. Why "Big-Bang" Software Rollouts Often Stall',
        paragraphs: [
          'Attempting to replace every paper process across ten departments on a single Monday morning frequently leads to staff resistance and data entry backlogs. Successful digital transformation follows a phased, value-first engineering sequence.',
        ],
      },
      {
        heading: '2. The 4-Stage Modernization Sequence',
        paragraphs: [
          'RAM TECH guides organizations through four structured adoption milestones:',
        ],
        bulletPoints: [
          'Stage 1 — Foundation & Identity: Official domain, authenticated corporate email, structured LAN/Wi-Fi, and 3-2-1 backups',
          'Stage 2 — Revenue & Stock Control: Digitizing the core customer transaction boundary (POS, Invoicing, Property, or School Bursar ledger)',
          'Stage 3 — Workforce & Process Automation: Biometric attendance, HR payroll automation, and CRM pipeline tracking',
          'Stage 4 — Executive Intelligence: Consolidating cross-departmental databases into live BI scorecards and automated digests',
        ],
      },
    ],
  },
  {
    id: 'art-08',
    slug: 'intelligent-ip-cctv-storage-retention-biometric-access',
    code: 'INS-08 // TECH',
    title: 'Engineering Physical Security: Calculating CCTV Storage Retention & Fail-Safe Biometric Locks',
    description:
      'Key technical specifications every facility manager should verify before commissioning CCTV surveillance or electronic door access control.',
    category: 'Technology insights',
    author: 'RAM TECH Physical Security Engineering',
    authorRole: 'Surveillance & Access Control Division',
    publishedDate: '2024-12-05',
    readingTime: '6 min read',
    seoKeywords: ['CCTV installation Uganda', 'Biometric access control Uganda', 'Security systems Kampala'],
    relatedSlugs: ['vlan-segmentation-dual-isp-failover-enterprise-networks', '3-2-1-backup-cybersecurity-baseline-uganda-smes'],
    sections: [
      {
        heading: '1. Sizing Surveillance Hard Drives for True 30-to-90 Day Retention',
        paragraphs: [
          'Many organizations discover an incident occurred two weeks ago, only to find their NVR overwrote the footage after four days because a standard desktop hard drive was installed without bitrate calculation.',
          'By combining H.265+ smart compression with surveillance-rated hard drives (engineered for 24/7 write cycles) and motion-event tagging, RAM TECH calculates exact terabyte capacity during the site survey phase.',
        ],
      },
      {
        heading: '2. Fire-Safety & Power-Backup Engineering for Biometric Doors',
        paragraphs: [
          'Electronic electromagnetic locks must balance two critical requirements: staying locked during routine mains power cuts (via dedicated 12V battery backup units) and releasing immediately during a fire emergency (via emergency break-glass switches and fire-panel relays).',
        ],
      },
    ],
  },
  {
    id: 'art-09',
    slug: 'ram-tech-multidisciplinary-enterprise-architecture-vision',
    code: 'INS-09 // CORP',
    title: 'RAM TECH Architecture Blueprint: Uniting Software Engineering, SaaS Systems & Secure Infrastructure',
    description:
      'How RAM TECH bridges custom software development, industry-specific SaaS products, cybersecurity, and physical IT infrastructure under one roof.',
    category: 'Company announcements',
    author: 'RAM TECH Corporate Strategy',
    authorRole: 'Executive Directorate',
    publishedDate: '2025-02-15',
    readingTime: '4 min read',
    seoKeywords: ['RAM TECH Uganda', 'IT company in Uganda', 'Software development company in Uganda'],
    relatedSlugs: ['digital-transformation-roadmap-paper-to-erp', 'architecting-offline-resilient-business-systems-east-africa'],
    sections: [
      {
        heading: '1. One Multidisciplinary Engineering Partner',
        paragraphs: [
          'Organizations across Uganda and Africa frequently face coordination gaps when hiring one vendor for website design, a second for business software, a third for office networking, and a fourth for CCTV and biometric access control.',
          'RAM TECH was structured as a multidisciplinary technology partner so clients benefit from unified architectural accountability—where software engineers, network specialists, and security technicians collaborate from a single blueprint.',
        ],
      },
      {
        heading: '2. Our Commitment to Transparency, Quality & Scalable Growth',
        paragraphs: [
          'Whether deploying a tailored instance of RAM Property, RAM School, or RAM POS, or architecting a custom enterprise web platform and segmented office network, our mission remains constant: engineering reliable, secure, and scalable technology solutions that empower businesses to operate smarter and grow faster.',
        ],
      },
    ],
  },
];
