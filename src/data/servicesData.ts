export interface ServiceFAQ {
  question: string;
  answer: string;
}

export interface ServiceItem {
  id: string;
  slug: string;
  code: string;
  title: string;
  shortTitle: string;
  categoryGroup: 'Software & Digital' | 'Enterprise Systems & AI' | 'Infrastructure & Security' | 'Advisory & Managed IT';
  iconName: string;
  isPublished: boolean;
  summary: string;
  introduction: string;
  businessChallenges: string[];
  capabilities: {
    name: string;
    description: string;
  }[];
  customerBenefits: string[];
  implementationApproach: {
    phase: string;
    detail: string;
  }[];
  technologies: string[];
  relatedServiceSlugs: string[];
  faqs: ServiceFAQ[];
}

export const servicesData: ServiceItem[] = [
  {
    id: 'srv-01',
    slug: 'software-engineering-development',
    code: 'SRV-01 // ENG',
    title: 'Software Engineering & Development',
    shortTitle: 'Software Engineering',
    categoryGroup: 'Software & Digital',
    iconName: 'Code2',
    isPublished: true,
    summary:
      'Custom-engineered web, mobile, desktop, and enterprise SaaS applications built for scalability, security, and mission-critical reliability.',
    introduction:
      'RAM TECH designs and engineers bespoke software systems tailored to the operational workflows of modern organizations. Rather than forcing your business into rigid off-the-shelf constraints, our engineering team builds modular, API-driven applications that integrate seamlessly across web browsers, mobile devices, and enterprise servers.',
    businessChallenges: [
      'Fragmented manual workflows relying on disconnected spreadsheets and paper records',
      'Legacy software systems that cannot scale or integrate with modern payment and communication APIs',
      'High licensing costs for rigid foreign software that does not match Ugandan or African business rules',
      'Lack of real-time operational visibility across distributed branches or field teams',
    ],
    capabilities: [
      {
        name: 'Custom Software Development',
        description: 'Tailor-made software architectures engineered around your organization’s unique domain logic and operational processes.',
      },
      {
        name: 'Web Application Development',
        description: 'Responsive, high-performance single-page and progressive web applications accessible from any modern browser.',
      },
      {
        name: 'Mobile Application Development',
        description: 'Cross-platform and native mobile applications designed for offline resilience, low-bandwidth optimization, and intuitive field use.',
      },
      {
        name: 'Desktop Application Development',
        description: 'High-speed local and networked desktop software for specialized workstations, cashier terminals, and industrial operations.',
      },
      {
        name: 'Enterprise Software Solutions',
        description: 'Multi-department, role-governed platforms supporting complex organizational hierarchies and audit trails.',
      },
      {
        name: 'SaaS Development',
        description: 'Multi-tenant cloud software architectures with automated tenant provisioning, subscription billing, and isolated data security.',
      },
      {
        name: 'API Development & Integration',
        description: 'Secure RESTful and webhook API ecosystems connecting banks, Mobile Money gateways, SMS aggregators, and third-party ERPs.',
      },
      {
        name: 'Database Development',
        description: 'Normalized relational and document database schemas optimized for high-concurrency transactions, indexing, and data integrity.',
      },
      {
        name: 'Software Maintenance',
        description: 'Proactive codebase refactoring, dependency patching, performance tuning, and feature enhancements.',
      },
      {
        name: 'Software Testing & Quality Assurance',
        description: 'Comprehensive unit, integration, usability, and security validation to eliminate regressions before production deployment.',
      },
    ],
    customerBenefits: [
      'Complete alignment between software workflows and real-world team operations',
      'Clean, maintainable architecture with full documentation and zero vendor lock-in traps',
      'Seamless interoperability with regional payment gateways, SMS systems, and hardware peripherals',
      'Hardened application security protecting sensitive organizational and customer data',
    ],
    implementationApproach: [
      {
        phase: 'Domain Discovery & Architecture Specification',
        detail: 'Mapping user journeys, data models, security roles, and API integration contracts.',
      },
      {
        phase: 'Iterative Sprint Engineering',
        detail: 'Developing modular frontend and backend components with regular staging demonstrations.',
      },
      {
        phase: 'Automated & Manual QA Verification',
        detail: 'Stress-testing endpoints, validating input sanitization, and running User Acceptance Testing (UAT).',
      },
      {
        phase: 'Production Deployment & Handover',
        detail: 'Zero-downtime deployment, staff onboarding, and ongoing SLA maintenance.',
      },
    ],
    technologies: ['TypeScript', 'React', 'Vue.js', 'Node.js', 'Laravel', 'PHP', 'Python', 'Java', 'PostgreSQL', 'MySQL', 'Docker'],
    relatedServiceSlugs: ['business-management-systems', 'cloud-computing-hosting', 'cybersecurity'],
    faqs: [
      {
        question: 'Do we retain ownership of custom software engineered for our organization?',
        answer:
          'Yes. For custom bespoke software engagements, intellectual property and source code ownership terms are clearly defined in your master service agreement upon project completion.',
      },
      {
        question: 'Can you integrate custom software with Ugandan Mobile Money and banking APIs?',
        answer:
          'Yes. Our engineering team designs secure API adapters with idempotency, webhook verification, and automated ledger reconciliation for regional payment providers and banking rails.',
      },
    ],
  },
  {
    id: 'srv-02',
    slug: 'website-design-development',
    code: 'SRV-02 // WEB',
    title: 'Website Design & Development',
    shortTitle: 'Web Design & SEO',
    categoryGroup: 'Software & Digital',
    iconName: 'Globe',
    isPublished: true,
    summary:
      'High-conversion corporate websites, e-commerce platforms, institutional portals, and search-engine-optimized digital experiences.',
    introduction:
      'Your corporate website is the primary trust touchpoint for domestic and international stakeholders. RAM TECH combines editorial UI/UX design, mobile-first frontend engineering, and technical SEO to deliver fast, accessible, and authoritative web platforms that convert visitors into long-term clients.',
    businessChallenges: [
      'Outdated, slow-loading websites that undermine corporate credibility on mobile devices',
      'Poor search engine visibility for high-intent regional and industry keywords',
      'Unsecured websites vulnerable to defacement, expired SSL certificates, or broken forms',
      'Lack of clear information architecture for institutional stakeholders, donors, or shoppers',
    ],
    capabilities: [
      {
        name: 'Corporate Websites',
        description: 'Bespoke enterprise web platforms engineered to communicate authority, brand value, and service capabilities.',
      },
      {
        name: 'E-Commerce Platforms',
        description: 'Digital storefronts with catalog management, inventory syncing, shopping carts, and secure checkout workflows.',
      },
      {
        name: 'School Websites',
        description: 'Academic web portals featuring admissions guidance, event calendars, department showcases, and parent communication links.',
      },
      {
        name: 'NGO Websites',
        description: 'Impact-driven platforms highlighting program transparency, field publications, donor reporting, and accessible compliance.',
      },
      {
        name: 'Portfolio Websites',
        description: 'Refined digital showcases for engineering firms, architects, consultants, and creative professionals.',
      },
      {
        name: 'Landing Pages',
        description: 'High-conversion campaign pages architected for product launches, lead generation, and targeted digital advertising.',
      },
      {
        name: 'Website Redesign',
        description: 'Modernizing legacy websites with contemporary visual identity, responsive grids, and improved conversion pathways.',
      },
      {
        name: 'Website Maintenance',
        description: 'Continuous content updates, security monitoring, uptime checks, and backup management.',
      },
      {
        name: 'Search Engine Optimization (SEO)',
        description: 'Technical SEO, structured schema markup, semantic HTML, and keyword architecture for sustainable organic visibility.',
      },
      {
        name: 'Website Performance Optimization',
        description: 'Core Web Vitals tuning, asset compression, lazy loading, and CDN caching for rapid load times over mobile networks.',
      },
    ],
    customerBenefits: [
      'Fast loading speeds even on 3G/4G mobile connections across Uganda and East Africa',
      'WCAG-aligned accessibility and responsive precision from smartphones to 4K monitors',
      'Built-in technical SEO and Schema.org structured data for superior search indexing',
      'Distinguished visual identity that separates your brand from generic templates',
    ],
    implementationApproach: [
      {
        phase: 'Brand Strategy & Information Architecture',
        detail: 'Structuring sitemaps, conversion funnels, and editorial messaging hierarchy.',
      },
      {
        phase: 'UI/UX Design System',
        detail: 'Creating custom typography scales, interactive components, and responsive layouts.',
      },
      {
        phase: 'Frontend Engineering & SEO Hardening',
        detail: 'Building semantic, accessible code with Open Graph tags, sitemaps, and schema metadata.',
      },
      {
        phase: 'Performance Audit & Launch',
        detail: 'Validating Lighthouse benchmarks, SSL configuration, and analytics integration.',
      },
    ],
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'HTML5', 'CSS3', 'Cloudflare', 'Schema.org JSON-LD'],
    relatedServiceSlugs: ['digital-creative-services', 'cloud-computing-hosting', 'software-engineering-development'],
    faqs: [
      {
        question: 'Will our website work smoothly on mobile phones and slower connections?',
        answer:
          'Yes. Every website we build uses mobile-first responsive layouts, optimized modern image formats, and lightweight code bundles to ensure fast loading on mobile networks.',
      },
      {
        question: 'Do you include technical Search Engine Optimization (SEO)?',
        answer:
          'Yes. Every web project includes semantic HTML structure, meta descriptions, canonical URLs, XML sitemaps, and structured data markup as standard.',
      },
    ],
  },
  {
    id: 'srv-03',
    slug: 'business-management-systems',
    code: 'SRV-03 // BMS',
    title: 'Business Management Systems',
    shortTitle: 'Business Systems (ERP/CRM)',
    categoryGroup: 'Enterprise Systems & AI',
    iconName: 'Layers',
    isPublished: true,
    summary:
      'Integrated ERP, CRM, POS, school, property, fuel station, HR, and inventory systems that centralize and automate core operations.',
    introduction:
      'Growing organizations require unified operational visibility across finance, inventory, customers, human capital, and service delivery. RAM TECH configures and deploys specialized Business Management Systems designed for real-world accountability, fraud prevention, and executive decision-making.',
    businessChallenges: [
      'Revenue leakage and stock discrepancies caused by unrecorded cash or inventory movements',
      'Delayed monthly financial reconciliations and fragmented tenant, student, or customer billing',
      'Inability to track pump readings, warehouse stock levels, or sales performance remotely',
      'Manual payroll calculations, attendance disputes, and disorganized HR records',
    ],
    capabilities: [
      {
        name: 'Customer Relationship Management (CRM) Systems',
        description: 'Lead pipelines, client interaction tracking, automated follow-ups, and retention analytics.',
      },
      {
        name: 'Enterprise Resource Planning (ERP) Systems',
        description: 'Unified procurement, general ledger accounting, multi-branch operations, and asset control.',
      },
      {
        name: 'School Management Systems',
        description: 'Student admissions, fee billing, academic grading, report card generation, and parent SMS notifications.',
      },
      {
        name: 'Rental & Property Management Systems',
        description: 'Automated lease tracking, unit occupancy, utility billing, rent arrears alerts, and landlord statements.',
      },
      {
        name: 'Fuel Station Management Systems',
        description: 'Shift meter readings, underground tank dip reconciliation, credit customer tracking, and daily wet/dry stock variance analysis.',
      },
      {
        name: 'Inventory Management Systems',
        description: 'Multi-warehouse stock control, batch/expiry tracking, reorder alerts, and supplier purchase orders.',
      },
      {
        name: 'Point-of-Sale (POS) Systems',
        description: 'Fast barcode scanning, receipt printing, split payments, shift closing audits, and offline-capable retail checkout.',
      },
      {
        name: 'Human Resource Management Systems',
        description: 'Employee records, biometric attendance integration, leave workflows, PAYE/NSSF statutory deductions, and payslip generation.',
      },
      {
        name: 'Billing & Invoicing Systems',
        description: 'Automated quotation-to-invoice workflows, recurring billing, multi-currency support (UGX/USD), and payment tracking.',
      },
      {
        name: 'Sports Management Systems',
        description: 'Club membership, fixture scheduling, player statistics, ticketing records, and academy administration.',
      },
      {
        name: 'Project Management Systems',
        description: 'Task allocation, milestone tracking, resource utilization, and budget burn-rate visibility.',
      },
      {
        name: 'Bulk SMS Platforms',
        description: 'High-deliverability transactional and promotional SMS broadcasting with contact segmentation and delivery logs.',
      },
      {
        name: 'Business Process Automation',
        description: 'Digitizing multi-step approval workflows, purchase requisitions, and compliance audit trails.',
      },
    ],
    customerBenefits: [
      'Drastic reduction in manual data entry errors and unauthorized financial or stock leakage',
      'Real-time executive dashboards showing daily cashflow, receivables, and branch performance in UGX or USD',
      'Role-based access controls with immutable user activity audit logs',
      'Seamless connection to receipt printers, barcode scanners, biometric terminals, and SMS gateways',
    ],
    implementationApproach: [
      {
        phase: 'Operational Audit & Workflow Mapping',
        detail: 'Reviewing current accounting, stock, or billing procedures and identifying control gaps.',
      },
      {
        phase: 'System Configuration & Data Migration',
        detail: 'Configuring chart of accounts, product catalogs, user permissions, and importing clean master data.',
      },
      {
        phase: 'Hardware & Peripheral Integration',
        detail: 'Connecting POS terminals, thermal printers, barcode readers, or biometric devices.',
      },
      {
        phase: 'Role-Based Staff Training & Parallel Run',
        detail: 'Training cashiers, accountants, and managers with supervised live parallel operation.',
      },
    ],
    technologies: ['TypeScript', 'React', 'Laravel', 'Node.js', 'PostgreSQL', 'MySQL', 'Redis', 'REST APIs'],
    relatedServiceSlugs: ['software-engineering-development', 'data-analytics-business-intelligence', 'artificial-intelligence-automation'],
    faqs: [
      {
        question: 'Can your business systems handle Ugandan Shillings (UGX) and local tax/statutory structures?',
        answer:
          'Yes. All our management systems natively support UGX alongside multi-currency ledgers, customizable tax rates, and local payroll statutory structures.',
      },
      {
        question: 'Can managers monitor branch operations remotely?',
        answer:
          'Yes. Cloud-enabled and hybrid deployments allow authorized directors to inspect real-time sales, stock levels, and audit logs securely from any device.',
      },
    ],
  },
  {
    id: 'srv-04',
    slug: 'it-infrastructure-networking',
    code: 'SRV-04 // NET',
    title: 'IT Infrastructure & Networking',
    shortTitle: 'IT Infrastructure & LAN/WAN',
    categoryGroup: 'Infrastructure & Security',
    iconName: 'Network',
    isPublished: true,
    summary:
      'Enterprise LAN/WAN design, structured cabling, campus wireless networks, server rooms, routing/switching, and secure VPN connectivity.',
    introduction:
      'High-performing software depends on resilient physical and logical network infrastructure. RAM TECH engineers, installs, and maintains enterprise-grade networks for offices, campuses, hospitals, warehouses, and multi-branch organizations—ensuring clean structured cabling, segmented VLAN security, and dependable wireless coverage.',
    businessChallenges: [
      'Unreliable office Wi-Fi dead zones and frequent network dropouts during critical operations',
      'Disorganized, unlabeled server racks and tangled cabling that make troubleshooting slow and risky',
      'Lack of secure network segmentation between guest Wi-Fi, staff workstations, and financial servers',
      'Difficulty connecting remote branches or field staff securely to headquarters resources',
    ],
    capabilities: [
      {
        name: 'Network Design & Installation',
        description: 'End-to-end physical and logical network topology engineering with capacity planning and redundancy.',
      },
      {
        name: 'LAN & WAN Infrastructure',
        description: 'High-throughput Local Area Networks and multi-site Wide Area Network interconnectivity.',
      },
      {
        name: 'Structured Cabling',
        description: 'Standards-compliant Cat6/Cat6A copper and fiber-optic cabling, patch panels, trunking, and rack dressing.',
      },
      {
        name: 'Wireless Network Solutions',
        description: 'Enterprise Wi-Fi heatmapping, ceiling access point deployment, seamless roaming, and captive guest portals.',
      },
      {
        name: 'Router & Switch Configuration',
        description: 'Managed L2/L3 switching, VLAN segmentation, QoS traffic prioritization, and dual-ISP failover routing.',
      },
      {
        name: 'Network Troubleshooting',
        description: 'Packet loss diagnostics, cable certification testing, broadcast storm resolution, and latency optimization.',
      },
      {
        name: 'Server Configuration',
        description: 'On-premise rack/tower server setup, RAID storage arrays, virtualization hosts, and directory services.',
      },
      {
        name: 'Network Monitoring',
        description: 'Continuous SNMP/telemetry visibility into link utilization, device health, and bandwidth bottlenecks.',
      },
      {
        name: 'Infrastructure Maintenance',
        description: 'Scheduled rack cleanup, UPS battery health checks, firmware updates, and port documentation.',
      },
      {
        name: 'VPN Solutions',
        description: 'Encrypted Site-to-Site and Remote-Access VPN tunnels for secure branch and remote worker connectivity.',
      },
    ],
    customerBenefits: [
      'Neat, labeled, standards-compliant server cabinets and cabling that simplify future expansion',
      'Automatic ISP failover configuration so business operations continue if one internet provider drops',
      'Isolated VLANs protecting core servers and CCTV streams from unauthorized guest access',
      'Comprehensive network topology diagrams and port schedules delivered upon handover',
    ],
    implementationApproach: [
      {
        phase: 'Physical Site Survey & RF Assessment',
        detail: 'Measuring floor plans, cable pathways, cabinet locations, and wireless interference.',
      },
      {
        phase: 'Topology Design & Bill of Materials',
        detail: 'Specifying switches, routers, cabling standards, UPS backup sizing, and VLAN architecture.',
      },
      {
        phase: 'Installation, Termination & Labeling',
        detail: 'Clean physical trunking, patch panel termination, rack mounting, and logical configuration.',
      },
      {
        phase: 'Link Certification & Documentation Handover',
        detail: 'Testing every cable run, verifying failover rules, and delivering as-built network schematics.',
      },
    ],
    technologies: ['VLANs', 'Cat6 / Fiber Optics', 'Managed L2/L3 Switching', 'Dual-WAN Failover', 'IPsec / WireGuard VPN', 'Linux Servers', 'SNMP Monitoring'],
    relatedServiceSlugs: ['cybersecurity', 'cctv-surveillance', 'managed-it-services'],
    faqs: [
      {
        question: 'Can you reorganize and clean up an existing messy server room?',
        answer:
          'Yes. We perform structured rack rehabilitation—re-terminating cables, installing proper patch panels and cable managers, labeling ports, and documenting the entire network outside working hours to minimize downtime.',
      },
      {
        question: 'Can you configure automatic internet backup if our primary ISP goes down?',
        answer:
          'Yes. We configure multi-WAN routers with automated health checks to switch traffic seamlessly between primary fiber and backup LTE/secondary ISP links.',
      },
    ],
  },
  {
    id: 'srv-05',
    slug: 'cybersecurity',
    code: 'SRV-05 // SEC',
    title: 'Cybersecurity & Data Protection',
    shortTitle: 'Cybersecurity',
    categoryGroup: 'Infrastructure & Security',
    iconName: 'ShieldCheck',
    isPublished: true,
    summary:
      'Authorized security assessments, firewall hardening, endpoint protection, identity governance, backup resilience, and staff security training.',
    introduction:
      'As organizations digitize financial workflows and customer records, cyber threats—ranging from ransomware and phishing to unauthorized insider access—pose existential operational risks. RAM TECH implements practical, defense-in-depth cybersecurity controls across networks, endpoints, applications, and personnel.',
    businessChallenges: [
      'Exposure to ransomware, malware, and credential-stealing phishing attacks',
      'Unpatched workstations, shared administrator passwords, and unrestricted USB/network access',
      'Lack of verified, immutable offline or cloud backups to recover from hardware failure or cyber incidents',
      'Regulatory compliance requirements regarding personal data protection and financial auditability',
    ],
    capabilities: [
      {
        name: 'Security Assessments',
        description: 'Comprehensive audits of your organization’s network architecture, access policies, and security posture.',
      },
      {
        name: 'Authorized Vulnerability Assessments',
        description: 'Written-authorization scanning of web applications, servers, and network perimeters to identify remediable weaknesses.',
      },
      {
        name: 'Endpoint Protection',
        description: 'Centralized deployment and management of enterprise antivirus, EDR, and device control policies across staff computers.',
      },
      {
        name: 'Firewall Configuration',
        description: 'Next-generation firewall rule hardening, intrusion prevention, content filtering, and port lockdown.',
      },
      {
        name: 'Network Security',
        description: 'Zero-trust network segmentation, rogue device detection, 802.1X authentication, and encrypted transport.',
      },
      {
        name: 'Secure Software Development',
        description: 'OWASP-aligned code auditing, SQL injection/XSS prevention, secrets management, and dependency scanning.',
      },
      {
        name: 'Identity & Access Management (IAM)',
        description: 'Multi-Factor Authentication (MFA), least-privilege role enforcement, and centralized user offboarding.',
      },
      {
        name: 'Data Protection',
        description: 'Disk encryption (BitLocker/LUKS), database encryption at rest/in transit, and data loss prevention practices.',
      },
      {
        name: 'Backup & Recovery',
        description: '3-2-1 backup architectures with automated daily snapshots, off-site encrypted replication, and restoration drills.',
      },
      {
        name: 'Security Awareness Training',
        description: 'Practical workshops equipping staff to recognize social engineering, phishing emails, and password hygiene risks.',
      },
    ],
    customerBenefits: [
      'Proactive identification and closure of security gaps before malicious actors can exploit them',
      'Verified disaster recovery playbooks ensuring business continuity after hardware failure or cyber incidents',
      'Enforced least-privilege access so employees only access data required for their specific role',
      'Stronger stakeholder and client confidence in your organization’s data stewardship',
    ],
    implementationApproach: [
      {
        phase: 'Written Authorization & Baseline Audit',
        detail: 'Establishing formal scope and inventorying all hardware, software, user accounts, and data assets.',
      },
      {
        phase: 'Vulnerability Analysis & Risk Prioritization',
        detail: 'Identifying critical exposures across perimeter firewalls, endpoints, applications, and backup chains.',
      },
      {
        phase: 'Control Hardening & Remediation',
        detail: 'Deploying MFA, firewall policies, endpoint security, VLAN isolation, and encrypted 3-2-1 backups.',
      },
      {
        phase: 'Staff Training & Continuous Monitoring',
        detail: 'Conducting staff awareness sessions and establishing periodic security review cadences.',
      },
    ],
    technologies: ['Next-Gen Firewalls', 'OWASP Standards', 'Multi-Factor Authentication', 'TLS 1.3 Encryption', 'Immutable Cloud Backups', 'Linux Hardening'],
    relatedServiceSlugs: ['it-infrastructure-networking', 'cloud-computing-hosting', 'software-engineering-development'],
    faqs: [
      {
        question: 'How do you handle vulnerability assessments ethically and legally?',
        answer:
          'We strictly perform vulnerability assessments only after executing a formal written authorization agreement defining exact target IP ranges, domains, and testing windows.',
      },
      {
        question: 'Can you help us set up automated backups so we never lose accounting or customer data?',
        answer:
          'Yes. We implement automated local and encrypted off-site/cloud backup schedules and regularly test data restoration to guarantee recovery readiness.',
      },
    ],
  },
  {
    id: 'srv-06',
    slug: 'cctv-surveillance',
    code: 'SRV-06 // CCTV',
    title: 'CCTV & Intelligent Surveillance',
    shortTitle: 'CCTV & Surveillance',
    categoryGroup: 'Infrastructure & Security',
    iconName: 'Video',
    isPublished: true,
    summary:
      'High-definition IP and analog CCTV installations, NVR/DVR storage architecture, remote mobile viewing, and intelligent video analytics.',
    introduction:
      'Visual security and operational oversight are critical for commercial premises, warehouses, fuel stations, schools, hospitals, and residential estates. RAM TECH designs and installs professional CCTV surveillance architectures with eliminate blind spots, provide crisp night-vision clarity, and support secure remote viewing.',
    businessChallenges: [
      'Security blind spots around perimeters, cash counters, fuel islands, or loading bays',
      'Low-resolution cameras or poorly configured DVRs that fail to record when incidents occur',
      'Insufficient hard drive retention periods or unsecured recorders vulnerable to tampering',
      'Inability for property owners or security managers to monitor multiple sites remotely',
    ],
    capabilities: [
      {
        name: 'IP Camera Installation',
        description: 'High-definition PoE (Power over Ethernet) network cameras with wide dynamic range and weatherproof IP67 housings.',
      },
      {
        name: 'Analog CCTV Installation',
        description: 'Cost-effective HD-over-Coax camera deployments and upgrades utilizing existing coaxial infrastructure.',
      },
      {
        name: 'NVR & DVR Configuration',
        description: 'Surveillance-grade storage sizing, RAID redundancy, motion-schedule tuning, and secure lockbox mounting.',
      },
      {
        name: 'Remote Surveillance Monitoring',
        description: 'Encrypted smartphone and desktop viewing setup for authorized directors and security command teams.',
      },
      {
        name: 'Video Management Systems (VMS)',
        description: 'Centralized multi-site camera walls, event bookmarking, and synchronized playback across branches.',
      },
      {
        name: 'CCTV Maintenance',
        description: 'Periodic lens cleaning, infrared verification, HDD health diagnostics, and cable weatherproofing checks.',
      },
      {
        name: 'Intelligent Surveillance Solutions',
        description: 'Line-crossing alerts, perimeter intrusion detection, human/vehicle classification, and ANPR license plate capture.',
      },
    ],
    customerBenefits: [
      'Crystal-clear daytime and infrared/color night-vision footage across critical operational zones',
      'Accurate storage retention calculations (e.g., 30, 60, or 90 days continuous or motion recording)',
      'Dedicated PoE network isolation so camera streams do not slow down office internet traffic',
      'Reliable power backup integration ensuring cameras keep recording during mains power outages',
    ],
    implementationApproach: [
      {
        phase: 'Site Security Walkthrough & Field-of-View Planning',
        detail: 'Identifying entry points, high-value zones, lighting conditions, and optimal camera mounting angles.',
      },
      {
        phase: 'Storage & Power Calculation',
        detail: 'Calculating bitrate storage requirements, PoE switch budgets, and UPS backup runtime.',
      },
      {
        phase: 'Weatherproof Installation & NVR Hardening',
        detail: 'Running protected conduits, mounting cameras, securing NVR credentials, and configuring retention schedules.',
      },
      {
        phase: 'Remote Viewing Setup & Client Handover',
        detail: 'Configuring encrypted mobile apps, testing playback export, and training authorized personnel.',
      },
    ],
    technologies: ['PoE IP Cameras', 'H.265+ Compression', 'Surveillance NVR/DVR', 'Centralized VMS', 'Smart Motion Analytics', 'Dedicated Surveillance VLANs'],
    relatedServiceSlugs: ['access-control', 'it-infrastructure-networking', 'managed-it-services'],
    faqs: [
      {
        question: 'Will the CCTV cameras continue recording when electricity goes off?',
        answer:
          'Yes, when paired with our recommended UPS or inverter backup sizing for the NVR and PoE switches, your entire surveillance system continues recording uninterrupted during power outages.',
      },
      {
        question: 'Can I view live and recorded camera feeds securely on my phone while traveling?',
        answer:
          'Yes. We configure encrypted remote access with strong authentication so only authorized devices can view live streams and playback events.',
      },
    ],
  },
  {
    id: 'srv-07',
    slug: 'access-control',
    code: 'SRV-07 // ACC',
    title: 'Biometric & Physical Access Control',
    shortTitle: 'Access Control',
    categoryGroup: 'Infrastructure & Security',
    iconName: 'Fingerprint',
    isPublished: true,
    summary:
      'Biometric fingerprint and facial recognition terminals, RFID smart cards, electromagnetic door locks, turnstiles, intercoms, and time-attendance.',
    introduction:
      'Controlling who enters sensitive facilities—and accurately tracking employee time and attendance—requires dependable physical access control. RAM TECH integrates biometric readers, RFID systems, electronic locks, pedestrian turnstiles, and visitor management software into unified security ecosystems.',
    businessChallenges: [
      'Unauthorized entry into server rooms, cash offices, laboratories, pharmacies, or executive floors',
      'Manual paper attendance books prone to buddy-punching and inaccurate overtime claims',
      'Lost physical keys requiring expensive lock replacements when staff members depart',
      'Unrecorded visitor movements across commercial buildings, schools, or gated compounds',
    ],
    capabilities: [
      {
        name: 'Biometric Access Control',
        description: 'High-precision fingerprint and palm-vein readers restricting door access to enrolled personnel.',
      },
      {
        name: 'Facial Recognition Systems',
        description: 'Touchless, rapid-verification facial recognition terminals with anti-spoofing liveness detection.',
      },
      {
        name: 'RFID Card Systems',
        description: 'Encrypted proximity smart cards and keyfobs with instant revocation and zone-based permissions.',
      },
      {
        name: 'Electronic Door Locks',
        description: 'Fail-safe electromagnetic locks (maglocks), electric drop bolts, exit push buttons, and emergency break-glass units.',
      },
      {
        name: 'Attendance Management',
        description: 'Automated shift clock-in/clock-out logging with direct export to HR and payroll systems.',
      },
      {
        name: 'Turnstile Integration',
        description: 'Tripod, flap barrier, and full-height turnstiles for corporate lobbies, stadiums, schools, and industrial plants.',
      },
      {
        name: 'Video Intercom Systems',
        description: 'IP video door stations allowing receptionists or residents to visually verify and unlock doors remotely.',
      },
      {
        name: 'Visitor Management',
        description: 'Digital guest registration, host notifications, temporary badge printing, and entry/exit timestamps.',
      },
    ],
    customerBenefits: [
      'Instant revocation of access credentials when an employee leaves or a card is misplaced',
      'Automated, tamper-proof attendance logs that integrate directly with payroll processing',
      'Emergency fire-safety compliance with fail-safe release mechanisms and battery backup',
      'Complete digital audit trail of every door entry attempt by date, time, and individual',
    ],
    implementationApproach: [
      {
        phase: 'Door Hardware & Traffic Assessment',
        detail: 'Inspecting door frames (glass, timber, aluminum, steel), fire exits, and peak pedestrian flow.',
      },
      {
        phase: 'Lock & Controller Installation',
        detail: 'Mounting maglocks/drop bolts, power supply backups, emergency release switches, and biometric readers.',
      },
      {
        phase: 'Software Setup & Biometric Enrollment',
        detail: 'Configuring access zones, shift timetables, and enrolling staff fingerprints, faces, or RFID cards.',
      },
      {
        phase: 'Safety Verification & HR Integration',
        detail: 'Testing emergency break-glass fail-safes and linking attendance reports to HR workflows.',
      },
    ],
    technologies: ['Biometric Terminals', 'Liveness Facial Recognition', 'MIFARE / RFID', 'Electromagnetic Locks', 'IP Video Intercoms', 'Time-Attendance APIs'],
    relatedServiceSlugs: ['cctv-surveillance', 'business-management-systems', 'it-infrastructure-networking'],
    faqs: [
      {
        question: 'What happens to electronic locks during a power outage or fire emergency?',
        answer:
          'We install dedicated battery-backed power supplies to keep doors secure during routine power cuts, paired with emergency break-glass units and fire-alarm relays that immediately release doors for safe evacuation.',
      },
      {
        question: 'Can biometric attendance data connect to our HR and payroll system?',
        answer:
          'Yes. Attendance logs can be exported via structured reports or synced directly with RAM HR and third-party payroll software.',
      },
    ],
  },
  {
    id: 'srv-08',
    slug: 'managed-it-services',
    code: 'SRV-08 // MSP',
    title: 'Managed IT Services & Technical Support',
    shortTitle: 'Managed IT Support',
    categoryGroup: 'Advisory & Managed IT',
    iconName: 'Wrench',
    isPublished: true,
    summary:
      'Proactive remote and on-site IT helpdesk support, workstation maintenance, OS/printer setup, preventive servicing, and IT asset lifecycle management.',
    introduction:
      'Not every organization needs a large internal IT department to maintain peak productivity. RAM TECH provides structured Managed IT Services and responsive technical support—acting as your dedicated technology partner for workstation health, printer reliability, software troubleshooting, and preventive maintenance.',
    businessChallenges: [
      'Staff losing productive hours due to slow computers, printer failures, or email configuration issues',
      'Reactive "break-fix" repairs that cost more and cause unexpected operational interruptions',
      'Lack of accurate inventory tracking for company laptops, monitors, licenses, and networking gear',
      'Inconsistent operating system updates and unconfigured security patches across office machines',
    ],
    capabilities: [
      {
        name: 'Remote Technical Support',
        description: 'Rapid secure screen-sharing diagnostics to resolve software, email, and network issues immediately.',
      },
      {
        name: 'On-Site Technical Support',
        description: 'Scheduled and emergency field engineer dispatches for hardware repairs, cabling, and peripheral issues.',
      },
      {
        name: 'Computer Troubleshooting',
        description: 'Diagnosing boot failures, blue-screen errors, thermal throttling, storage bottlenecks, and OS corruption.',
      },
      {
        name: 'Hardware & Software Maintenance',
        description: 'SSD/RAM upgrades, licensed productivity suite deployment, and driver stability updates.',
      },
      {
        name: 'IT Helpdesk Services',
        description: 'Structured ticket logging, priority triage, and user onboarding/offboarding support.',
      },
      {
        name: 'Operating System Installation',
        description: 'Clean installation, hardening, and configuration of Windows, Linux, and macOS environments.',
      },
      {
        name: 'Printer Installation & Troubleshooting',
        description: 'Networked multifunction printer setup, print-server sharing, scanner-to-email configuration, and spooler fixes.',
      },
      {
        name: 'IT Equipment Configuration',
        description: 'Pre-configuring new desktops, laptops, UPS units, projectors, and conference room equipment.',
      },
      {
        name: 'Preventive Maintenance',
        description: 'Quarterly dust blowing, thermal paste inspection, disk health checks, and backup verification.',
      },
      {
        name: 'IT Asset Management',
        description: 'Maintaining a centralized register of hardware serial numbers, warranty statuses, assigned users, and software licenses.',
      },
    ],
    customerBenefits: [
      'Predictable IT maintenance budgets and longer hardware lifespans through quarterly preventive servicing',
      'Faster resolution of everyday staff technical roadblocks via remote and on-site engineering support',
      'Complete visibility over company-owned hardware assets and software compliance',
      'Single point of accountability across computers, networks, printers, and business systems',
    ],
    implementationApproach: [
      {
        phase: 'IT Environment Baseline & Asset Audit',
        detail: 'Tagging and cataloging all workstations, servers, printers, network gear, and software licenses.',
      },
      {
        phase: 'Stabilization & Quick-Win Remediation',
        detail: 'Resolving immediate user pain points, standardizing antivirus/updates, and fixing shared printers.',
      },
      {
        phase: 'Scheduled Preventive Maintenance Cadence',
        detail: 'Executing routine physical cleaning, disk/backup verification, and system optimization.',
      },
      {
        phase: 'Continuous Helpdesk & Quarterly Reporting',
        detail: 'Providing ongoing ticket support and delivering hardware health reports to management.',
      },
    ],
    technologies: ['Windows 11 Pro', 'Ubuntu / Linux', 'Remote Support Tools', 'Network Print Servers', 'Endpoint Diagnostics', 'IT Asset Registers'],
    relatedServiceSlugs: ['it-infrastructure-networking', 'cybersecurity', 'cloud-computing-hosting'],
    faqs: [
      {
        question: 'Do you offer both monthly retainer contracts and one-off technical support?',
        answer:
          'Yes. Organizations can engage RAM TECH on a scheduled Managed IT Service Level Agreement (SLA) or request targeted on-demand technical support interventions.',
      },
      {
        question: 'Does preventive maintenance disrupt staff during office hours?',
        answer:
          'We schedule physical preventive maintenance during off-peak hours or weekends so your staff experience zero disruption.',
      },
    ],
  },
  {
    id: 'srv-09',
    slug: 'cloud-computing-hosting',
    code: 'SRV-09 // CLD',
    title: 'Cloud Computing, Hosting & DevOps',
    shortTitle: 'Cloud & Hosting',
    categoryGroup: 'Software & Digital',
    iconName: 'Cloud',
    isPublished: true,
    summary:
      'Cloud architecture consulting, application and database deployment, domain/DNS management, corporate email, SSL security, and DevOps pipelines.',
    introduction:
      'Modern organizations rely on always-on digital infrastructure. RAM TECH guides businesses through cloud adoption, domain and DNS governance, professional corporate email setup, automated CI/CD application deployments, and resilient cloud backup strategies.',
    businessChallenges: [
      'Using unprofessional free email addresses (@gmail/@yahoo) that reduce corporate trust and risk data loss',
      'Downtime caused by misconfigured web hosting, expired domains, or broken SSL certificates',
      'Risky manual file uploads to production servers without version control or rollback capability',
      'On-premise servers vulnerable to power fluctuations, hardware failure, or physical theft',
    ],
    capabilities: [
      {
        name: 'Cloud Consulting',
        description: 'Right-sizing cloud compute, storage, and networking architectures for cost efficiency and high availability.',
      },
      {
        name: 'Website Hosting Assistance',
        description: 'Provisioning fast, secure static and dynamic hosting environments with global CDN acceleration.',
      },
      {
        name: 'Application Deployment',
        description: 'Containerized and virtualized production deployments with environment isolation (Staging vs. Production).',
      },
      {
        name: 'Database Hosting Assistance',
        description: 'Managed and self-hosted relational/NoSQL database provisioning with automated point-in-time recovery.',
      },
      {
        name: 'Domain Registration',
        description: 'Assistance acquiring and securing `.ug`, `.co.ug`, `.ac.ug`, `.org.ug`, and international `.com`/`.org` domains.',
      },
      {
        name: 'DNS Configuration',
        description: 'Hardened DNS management including SPF, DKIM, DMARC email authentication records and subdomain routing.',
      },
      {
        name: 'Business Email Solutions',
        description: 'Custom-domain corporate email setup with spam filtering, calendar sharing, and mobile synchronization.',
      },
      {
        name: 'SSL Certificates',
        description: 'Automated TLS/SSL encryption provisioning and renewal for websites, APIs, and internal portals.',
      },
      {
        name: 'Cloud Backups',
        description: 'Encrypted, off-site cloud backup pipelines for databases, file servers, and critical business documents.',
      },
      {
        name: 'Cloud Migration',
        description: 'Phased migration of legacy on-premise applications and databases to resilient cloud infrastructure.',
      },
      {
        name: 'DevOps Solutions',
        description: 'Docker containerization, GitHub Actions CI/CD pipelines, uptime monitoring, and infrastructure automation.',
      },
    ],
    customerBenefits: [
      'Professional `@yourcompany` corporate email with SPF/DKIM/DMARC protection against spoofing',
      'Zero-downtime automated software deployments with instant rollback capability',
      'Full client ownership of domain registrar and cloud billing accounts—no hostage domain practices',
      'Encrypted off-site cloud backups protecting business continuity',
    ],
    implementationApproach: [
      {
        phase: 'Infrastructure & Workload Assessment',
        detail: 'Auditing current domains, DNS records, email accounts, server resource usage, and backup requirements.',
      },
      {
        phase: 'Cloud Architecture & DNS Hardening',
        detail: 'Configuring cloud instances, CDN protection, SSL certificates, and email authentication records.',
      },
      {
        phase: 'Zero-Downtime Migration & CI/CD Setup',
        detail: 'Migrating mailboxes, databases, and application workloads during low-traffic windows.',
      },
      {
        phase: 'Uptime Monitoring & Handover',
        detail: 'Setting up automated health alerts, backup verification, and documenting root credentials for the client.',
      },
    ],
    technologies: ['Linux', 'Docker', 'Git & GitHub', 'Cloudflare', 'DNS / SPF / DKIM / DMARC', 'Automated SSL/TLS', 'Cloud VPS & Object Storage'],
    relatedServiceSlugs: ['software-engineering-development', 'cybersecurity', 'website-design-development'],
    faqs: [
      {
        question: 'Will our company own our domain name directly?',
        answer:
          'Yes. We register domains directly under your organization’s administrative ownership so you always retain full legal and technical control.',
      },
      {
        question: 'Can you migrate our staff from personal emails to official company email addresses without losing old messages?',
        answer:
          'Yes. We configure official domain mailboxes, set up SPF/DKIM/DMARC anti-spoofing records, and migrate existing email archives smoothly.',
      },
    ],
  },
  {
    id: 'srv-10',
    slug: 'artificial-intelligence-automation',
    code: 'SRV-10 // AI',
    title: 'Artificial Intelligence & Workflow Automation',
    shortTitle: 'AI & Automation',
    categoryGroup: 'Enterprise Systems & AI',
    iconName: 'Cpu',
    isPublished: true,
    summary:
      'Practical AI-powered business tools, intelligent customer support chatbots, document processing, and cross-system workflow automation.',
    introduction:
      'Artificial intelligence delivers real enterprise value when applied to concrete repetitive bottlenecks rather than hype. RAM TECH builds practical AI integrations and deterministic workflow automations that accelerate customer response times, extract structured data from documents, and eliminate manual copy-pasting across business systems.',
    businessChallenges: [
      'Customer inquiries going unanswered outside office hours on web and messaging channels',
      'Staff spending hours manually re-keying invoice data, receipts, and forms into databases',
      'Delayed internal approvals and disconnected notifications between CRM, billing, and SMS tools',
      'Difficulty summarizing large volumes of operational reports into actionable executive briefs',
    ],
    capabilities: [
      {
        name: 'AI-Powered Business Tools',
        description: 'Custom internal copilots, semantic knowledge-base search, and intelligent drafting assistants grounded in company policies.',
      },
      {
        name: 'Intelligent Chatbots',
        description: '24/7 web and messaging assistants trained on your verified service catalog with seamless human agent escalation.',
      },
      {
        name: 'AI Integrations',
        description: 'Secure API integration of large language and vision models into existing ERP, CRM, and custom web applications.',
      },
      {
        name: 'Workflow Automation',
        description: 'Event-driven pipelines automating invoice dispatch, SMS alerts, task creation, and multi-system data syncing.',
      },
      {
        name: 'Automated Customer Support',
        description: 'Intelligent ticket triage, FAQ auto-resolution, and appointment/inquiry routing.',
      },
      {
        name: 'Document Processing',
        description: 'Automated optical character recognition (OCR) and structured field extraction from invoices, IDs, and forms.',
      },
      {
        name: 'Intelligent Business Reporting',
        description: 'Automated anomaly detection and plain-language executive summaries generated from operational databases.',
      },
    ],
    customerBenefits: [
      'Immediate 24/7 response to routine customer questions while routing complex leads to human staff',
      'Significant reduction in clerical data-entry errors and turnaround time',
      'Strict data privacy guardrails ensuring sensitive corporate records are protected',
      'Measurable time savings for operations, finance, and customer service teams',
    ],
    implementationApproach: [
      {
        phase: 'Process Bottleneck Identification',
        detail: 'Analyzing high-volume repetitive tasks and evaluating whether deterministic automation or AI is best suited.',
      },
      {
        phase: 'Knowledge Curation & Guardrail Design',
        detail: 'Structuring verified company data, access permissions, and human-in-the-loop verification rules.',
      },
      {
        phase: 'Pipeline & Integration Engineering',
        detail: 'Connecting APIs, webhooks, OCR processors, or conversational interfaces to core business systems.',
      },
      {
        phase: 'Accuracy Testing & Performance Monitoring',
        detail: 'Validating response accuracy, fallback handling, and audit logging before full rollout.',
      },
    ],
    technologies: ['Python', 'Node.js', 'TypeScript', 'LLM & Vision APIs', 'Webhook Pipelines', 'PostgreSQL Vector/Full-Text Search', 'REST Integrations'],
    relatedServiceSlugs: ['data-analytics-business-intelligence', 'business-management-systems', 'software-engineering-development'],
    faqs: [
      {
        question: 'How do you prevent AI chatbots from inventing inaccurate company information?',
        answer:
          'We use Retrieval-Augmented Generation (RAG) and strict system guardrails that restrict responses exclusively to your approved documentation and automatically escalate unknown queries to human staff.',
      },
      {
        question: 'Can you automate workflows without using AI where exact rules are needed?',
        answer:
          'Absolutely. For accounting, billing, and inventory triggers, we implement deterministic rule-based workflow automation for 100% predictable execution.',
      },
    ],
  },
  {
    id: 'srv-11',
    slug: 'data-analytics-business-intelligence',
    code: 'SRV-11 // BI',
    title: 'Data Analytics & Business Intelligence',
    shortTitle: 'Data Analytics & BI',
    categoryGroup: 'Enterprise Systems & AI',
    iconName: 'BarChart3',
    isPublished: true,
    summary:
      'Interactive executive dashboards, KPI tracking, automated reporting pipelines, database optimization, and decision-support systems.',
    introduction:
      'Organizations generate vast amounts of transactional data across sales, inventory, branches, and field operations—yet leaders often struggle to extract timely insights. RAM TECH transforms raw databases and spreadsheets into interactive Business Intelligence dashboards and automated KPI reports.',
    businessChallenges: [
      'Waiting days or weeks for staff to manually compile monthly Excel performance reports',
      'Inconsistent numbers across departments due to multiple conflicting spreadsheet versions',
      'Lack of real-time visibility into profit margins, stock turnover, arrears, or branch KPIs',
      'Slow database queries as historical transaction volumes grow over time',
    ],
    capabilities: [
      {
        name: 'Interactive Dashboards',
        description: 'Real-time visual command centers with drill-down filtering by branch, date range, product line, or officer.',
      },
      {
        name: 'Data Visualization',
        description: 'Clear financial, operational, and geographic charts designed for rapid executive comprehension.',
      },
      {
        name: 'Business Performance Monitoring',
        description: 'Live tracking of revenue targets, expense ratios, collection efficiency, and service SLA compliance.',
      },
      {
        name: 'Automated Reports',
        description: 'Scheduled daily, weekly, and monthly PDF/Excel executive digests delivered automatically via email.',
      },
      {
        name: 'Database Management',
        description: 'Query optimization, indexing, data warehousing, ETL cleansing, and historical archiving.',
      },
      {
        name: 'KPI Tracking',
        description: 'Departmental and individual scorecard systems aligned with strategic organizational goals.',
      },
      {
        name: 'Decision-Support Systems',
        description: 'Scenario modeling, demand forecasting, and reorder threshold calculators for procurement and finance.',
      },
    ],
    customerBenefits: [
      'Single source of truth for executive management and board reporting',
      'Instant identification of underperforming branches, slow-moving inventory, or overdue receivables',
      'Hours of manual spreadsheet compilation eliminated every week',
      'High-speed analytical queries isolated from live transactional databases',
    ],
    implementationApproach: [
      {
        phase: 'KPI Definition & Data Source Audit',
        detail: 'Aligning with leadership on critical metrics and auditing existing databases and spreadsheets.',
      },
      {
        phase: 'Data Modeling & ETL Pipeline Engineering',
        detail: 'Cleaning, normalizing, and indexing data into structured analytical views.',
      },
      {
        phase: 'Dashboard UI Engineering & Role Security',
        detail: 'Building responsive visual dashboards with role-based visibility for directors and managers.',
      },
      {
        phase: 'Automated Report Scheduling & Training',
        detail: 'Configuring automated digest schedules and training leadership teams on drill-down analysis.',
      },
    ],
    technologies: ['PostgreSQL', 'MySQL', 'Python', 'TypeScript', 'React', 'Redis', 'Analytical SQL Views'],
    relatedServiceSlugs: ['business-management-systems', 'artificial-intelligence-automation', 'it-consulting'],
    faqs: [
      {
        question: 'Can you build dashboards from our existing databases or Excel records?',
        answer:
          'Yes. We can connect directly to your existing SQL databases, APIs, or structured spreadsheet exports and consolidate them into a unified dashboard.',
      },
    ],
  },
  {
    id: 'srv-12',
    slug: 'it-consulting',
    code: 'SRV-12 // ADV',
    title: 'IT Consulting & Digital Transformation',
    shortTitle: 'IT Strategy & Consulting',
    categoryGroup: 'Advisory & Managed IT',
    iconName: 'Compass',
    isPublished: true,
    summary:
      'Vendor-neutral technology strategy, digital transformation roadmaps, IT project management, procurement advisory, and systems architecture.',
    introduction:
      'Successful technology investments require clear strategic planning before capital is committed. RAM TECH provides objective, engineering-led IT consulting—helping organizations audit existing systems, specify hardware/software procurement accurately, architect scalable platforms, and govern complex technology projects.',
    businessChallenges: [
      'Investing in expensive hardware or software that fails to solve the underlying business problem',
      'Lack of internal technical expertise to evaluate vendor proposals or supervise complex IT projects',
      'Disconnected legacy systems operating in silos without an overarching digital roadmap',
      'Scope creep, budget overruns, and unclear technical specifications in digitalization initiatives',
    ],
    capabilities: [
      {
        name: 'Technology Strategy',
        description: 'Multi-year IT roadmaps aligning technology investments with organizational growth targets.',
      },
      {
        name: 'Digital Transformation Consulting',
        description: 'Step-by-step transition blueprints moving organizations from paper-based workflows to integrated digital operations.',
      },
      {
        name: 'IT Project Management',
        description: 'End-to-end technical governance, milestone tracking, vendor coordination, and quality verification.',
      },
      {
        name: 'Technology Procurement',
        description: 'Preparing accurate technical specifications (RFPs/BOQs) and verifying hardware/software authenticity.',
      },
      {
        name: 'Business Systems Analysis',
        description: 'Deep-dive workflow audits, gap analysis, and writing comprehensive System Requirements Specifications (SRS).',
      },
      {
        name: 'Infrastructure Planning',
        description: 'Capacity planning for new office buildings, campuses, data rooms, and multi-site expansions.',
      },
      {
        name: 'Software Architecture Consulting',
        description: 'Codebase audits, scalability redesign, database partitioning, and API modernization advisory.',
      },
    ],
    customerBenefits: [
      'Protection against over-priced or unsuitable hardware and software procurement',
      'Clear, actionable technical documentation that any engineering team or stakeholder can understand',
      'Reduced project risk through structured requirements analysis and milestone validation',
      'Pragmatic phased roadmaps that deliver quick operational wins while building long-term foundations',
    ],
    implementationApproach: [
      {
        phase: 'Stakeholder Interviews & Current-State Audit',
        detail: 'Evaluating existing processes, pain points, infrastructure assets, and strategic goals.',
      },
      {
        phase: 'Gap Analysis & Target Architecture',
        detail: 'Identifying inefficiencies and designing the target software, network, and security blueprint.',
      },
      {
        phase: 'Phased Roadmap & Budget Specification',
        detail: 'Prioritizing initiatives by ROI, risk, and capital budget with transparent BOQs.',
      },
      {
        phase: 'Implementation Governance & QA Oversight',
        detail: 'Guiding execution and verifying deliverables against technical specifications.',
      },
    ],
    technologies: ['Enterprise Architecture', 'SRS / RFP Specification', 'Agile / Waterfall Governance', 'Infrastructure BOQ Planning', 'Security & Risk Frameworks'],
    relatedServiceSlugs: ['software-engineering-development', 'it-infrastructure-networking', 'business-management-systems'],
    faqs: [
      {
        question: 'Can we engage RAM TECH purely for independent system analysis and technical specification writing?',
        answer:
          'Yes. We offer standalone consulting engagements to produce System Requirements Specifications (SRS), network designs, and procurement Bills of Quantities (BOQs).',
      },
    ],
  },
  {
    id: 'srv-13',
    slug: 'digital-creative-services',
    code: 'SRV-13 // DIG',
    title: 'Digital Branding & Creative Services',
    shortTitle: 'Digital & Corporate Branding',
    categoryGroup: 'Software & Digital',
    iconName: 'Palette',
    isPublished: true,
    summary:
      'Corporate identity systems, graphic design, digital marketing campaigns, technical content creation, and product visual communication.',
    introduction:
      'Innovative organizations need a cohesive visual and narrative identity across every digital and physical touchpoint. RAM TECH delivers structured corporate branding, graphic design, digital marketing execution, and technical content creation that elevate brand authority and drive measurable market engagement.',
    businessChallenges: [
      'Inconsistent logos, typography, and visual materials across company profiles, websites, and social channels',
      'Low brand awareness and unfocused digital marketing campaigns that fail to reach decision-makers',
      'Complex products or services that are difficult for prospective clients to understand quickly',
    ],
    capabilities: [
      {
        name: 'Corporate Branding',
        description: 'Comprehensive visual identity systems, brand guidelines, typography palettes, and corporate stationery.',
      },
      {
        name: 'Graphic Design',
        description: 'Executive company profiles, annual reports, pitch decks, brochures, and technical diagrams.',
      },
      {
        name: 'Digital Marketing',
        description: 'Data-driven search, display, and conversion campaigns tailored to B2B and B2C growth objectives.',
      },
      {
        name: 'Social Media Management',
        description: 'Professional content calendars, branded graphics, and thought-leadership publishing.',
      },
      {
        name: 'Multimedia Production',
        description: 'Product walkthrough graphics, motion explainers, and corporate visual storytelling assets.',
      },
      {
        name: 'Professional Content Creation',
        description: 'Technical copywriting, case study authoring, website copy, and industry whitepapers.',
      },
      {
        name: 'Product Advertising',
        description: 'Targeted launch creative and promotional assets for new software, retail products, or services.',
      },
    ],
    customerBenefits: [
      'Cohesive, enterprise-grade visual identity across digital platforms and print collateral',
      'Clear, persuasive articulation of your company’s value proposition to clients and partners',
      'Seamless alignment between brand design and web/software UI engineering',
    ],
    implementationApproach: [
      {
        phase: 'Brand Positioning & Audience Discovery',
        detail: 'Defining brand archetype, market positioning, and target customer personas.',
      },
      {
        phase: 'Identity System & Asset Creation',
        detail: 'Designing logo marks, color tokens, typography rules, and flagship corporate collateral.',
      },
      {
        phase: 'Channel Deployment & Campaign Execution',
        detail: 'Rolling out cohesive assets across web, print, and digital marketing channels.',
      },
      {
        phase: 'Engagement Analytics & Refinement',
        detail: 'Tracking campaign reach, lead conversion quality, and brand consistency.',
      },
    ],
    technologies: ['Brand Design Systems', 'Vector Illustration', 'UI/UX Prototyping', 'Technical Copywriting', 'Conversion Analytics'],
    relatedServiceSlugs: ['website-design-development', 'software-engineering-development', 'it-consulting'],
    faqs: [
      {
        question: 'Do you provide brand style guides so our internal team can keep materials consistent?',
        answer:
          'Yes. Every corporate branding engagement includes a structured Brand Identity Guide specifying exact color codes, typography, logo usage rules, and templates.',
      },
    ],
  },
];
