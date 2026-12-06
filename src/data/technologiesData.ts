export interface TechnologyEntry {
  name: string;
  proficiencyLevel: 'Core Production Stack' | 'Active Exploration & R&D';
  roleDescription: string;
  useCase: string;
}

export interface TechnologyCategory {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  items: TechnologyEntry[];
}

export const technologiesData: TechnologyCategory[] = [
  {
    id: 'tech-frontend',
    code: 'STK-01 // FRONTEND',
    title: 'Frontend Technologies',
    subtitle: 'Responsive, accessible, and high-performance client interfaces.',
    items: [
      {
        name: 'HTML5 & Semantic Markup',
        proficiencyLevel: 'Core Production Stack',
        roleDescription: 'Accessible document structure, SEO microdata, and WCAG-compliant semantics.',
        useCase: 'Corporate portals, public sector sites, and web apps',
      },
      {
        name: 'CSS3 & Modern Architecture',
        proficiencyLevel: 'Core Production Stack',
        roleDescription: 'Responsive Grid/Flexbox layouts, custom properties, and hardware-accelerated transitions.',
        useCase: 'Adaptive enterprise UI systems across mobile and desktop',
      },
      {
        name: 'JavaScript (ES2024+)',
        proficiencyLevel: 'Core Production Stack',
        roleDescription: 'Asynchronous client logic, DOM interactivity, and offline browser storage.',
        useCase: 'Interactive web applications and POS client interfaces',
      },
      {
        name: 'TypeScript',
        proficiencyLevel: 'Core Production Stack',
        roleDescription: 'Strict static typing, interface contracts, and compile-time error prevention.',
        useCase: 'Large-scale enterprise SaaS and financial dashboards',
      },
      {
        name: 'React',
        proficiencyLevel: 'Core Production Stack',
        roleDescription: 'Component-driven UI engineering, state management, and high-speed single-page apps.',
        useCase: 'RAM TECH SaaS ecosystem, admin consoles, and client portals',
      },
      {
        name: 'Vue.js',
        proficiencyLevel: 'Core Production Stack',
        roleDescription: 'Progressive reactive frontend interfaces and modular Laravel-paired SPAs.',
        useCase: 'Business management portals and interactive forms',
      },
      {
        name: 'Tailwind CSS',
        proficiencyLevel: 'Core Production Stack',
        roleDescription: 'Utility-first design token systems ensuring zero CSS bloat and consistent spacing.',
        useCase: 'All modern RAM TECH web and SaaS interfaces',
      },
    ],
  },
  {
    id: 'tech-backend',
    code: 'STK-02 // BACKEND',
    title: 'Backend Technologies',
    subtitle: 'Secure APIs, business logic engines, and transactional processing.',
    items: [
      {
        name: 'PHP (8.x Modern Runtime)',
        proficiencyLevel: 'Core Production Stack',
        roleDescription: 'Type-safe server-side execution for web applications and enterprise systems.',
        useCase: 'ERP, school, and property management backends',
      },
      {
        name: 'Laravel',
        proficiencyLevel: 'Core Production Stack',
        roleDescription: 'Enterprise MVC architecture, queue workers, RBAC security, and Eloquent ORM.',
        useCase: 'Core Business Management Systems & REST API backends',
      },
      {
        name: 'Node.js',
        proficiencyLevel: 'Core Production Stack',
        roleDescription: 'Event-driven, non-blocking I/O runtime for real-time webhooks and gateways.',
        useCase: 'SMS dispatch engines, real-time sync, and microservices',
      },
      {
        name: 'Express.js',
        proficiencyLevel: 'Core Production Stack',
        roleDescription: 'Lightweight, high-throughput REST API routing and middleware pipelines.',
        useCase: 'Payment gateway adapters, webhook listeners, and IoT/biometric bridges',
      },
      {
        name: 'Python',
        proficiencyLevel: 'Core Production Stack',
        roleDescription: 'Data processing, ETL analytics, automation scripting, and AI/OCR integration.',
        useCase: 'Business intelligence pipelines, document OCR, and AI tools',
      },
      {
        name: 'Java',
        proficiencyLevel: 'Active Exploration & R&D',
        roleDescription: 'Strongly-typed object-oriented enterprise services and cross-platform desktop/Android integrations.',
        useCase: 'Enterprise middleware integration and specialized client utilities',
      },
    ],
  },
  {
    id: 'tech-databases',
    code: 'STK-03 // DATA',
    title: 'Databases & Storage Engines',
    subtitle: 'ACID-compliant relational ledgers, document stores, and in-memory caching.',
    items: [
      {
        name: 'PostgreSQL',
        proficiencyLevel: 'Core Production Stack',
        roleDescription: 'Advanced relational database with strict ACID integrity, JSONB, and complex analytical indexing.',
        useCase: 'Financial ledgers, multi-tenant SaaS, and BI reporting views',
      },
      {
        name: 'MySQL / MariaDB',
        proficiencyLevel: 'Core Production Stack',
        roleDescription: 'High-reliability relational storage for transactional web applications and CMS/ERP workloads.',
        useCase: 'School, POS, CRM, and corporate web databases',
      },
      {
        name: 'MongoDB',
        proficiencyLevel: 'Active Exploration & R&D',
        roleDescription: 'Schema-flexible document storage for unstructured event logs and rapid prototyping.',
        useCase: 'Telemetry ingestion, audit streams, and dynamic catalog schemas',
      },
      {
        name: 'Redis',
        proficiencyLevel: 'Core Production Stack',
        roleDescription: 'Sub-millisecond in-memory data store for session caching, rate limiting, and background job queues.',
        useCase: 'SMS queue throttling, API rate protection, and dashboard caching',
      },
    ],
  },
  {
    id: 'tech-cloud',
    code: 'STK-04 // CLOUD & DEVOPS',
    title: 'Cloud & Infrastructure',
    subtitle: 'Containerization, version control, edge security, and resilient hosting.',
    items: [
      {
        name: 'Linux (Ubuntu / Debian Server)',
        proficiencyLevel: 'Core Production Stack',
        roleDescription: 'Hardened POSIX server administration, SSH key governance, systemd, and firewall automation.',
        useCase: 'All cloud VPS, on-premise application servers, and backup nodes',
      },
      {
        name: 'Docker',
        proficiencyLevel: 'Core Production Stack',
        roleDescription: 'Containerized application packaging ensuring identical behavior from development to production.',
        useCase: 'Isolated multi-service deployments and reproducible environments',
      },
      {
        name: 'Git & GitHub',
        proficiencyLevel: 'Core Production Stack',
        roleDescription: 'Distributed version control, peer pull-request code reviews, and CI/CD workflow automation.',
        useCase: 'Source code governance and automated build verification',
      },
      {
        name: 'Cloudflare',
        proficiencyLevel: 'Core Production Stack',
        roleDescription: 'Authoritative DNS, DDoS mitigation, Web Application Firewall (WAF), and global Edge CDN.',
        useCase: 'Securing and accelerating client websites and SaaS portals',
      },
      {
        name: 'Cloud Hosting & Object Storage',
        proficiencyLevel: 'Core Production Stack',
        roleDescription: 'Virtual private servers, static edge networks, and S3-compatible encrypted backup vaults.',
        useCase: 'Production application hosting and 3-2-1 disaster recovery backups',
      },
    ],
  },
  {
    id: 'tech-network-security',
    code: 'STK-05 // NET & SEC',
    title: 'Networking & Physical/Digital Security',
    subtitle: 'Enterprise LAN/WAN, IP surveillance, access control, and telemetry monitoring.',
    items: [
      {
        name: 'Network Infrastructure (VLAN / L2-L3 / VPN)',
        proficiencyLevel: 'Core Production Stack',
        roleDescription: 'Structured Cat6/Fiber cabling, managed PoE switching, 802.1Q VLANs, Dual-WAN failover, and IPsec/WireGuard VPNs.',
        useCase: 'Office buildings, campuses, hospitals, and branch interconnectivity',
      },
      {
        name: 'IP Surveillance & VMS',
        proficiencyLevel: 'Core Production Stack',
        roleDescription: 'PoE IP67 camera arrays, H.265+ NVR storage calculation, WDR night-vision, and encrypted remote monitoring.',
        useCase: 'Commercial arcades, fuel stations, warehouses, and estates',
      },
      {
        name: 'Biometric & RFID Access Control',
        proficiencyLevel: 'Core Production Stack',
        roleDescription: 'Fingerprint/facial recognition terminals, MIFARE smart cards, electromagnetic door locks, and turnstiles.',
        useCase: 'Server rooms, corporate lobbies, laboratories, and HR time-attendance',
      },
      {
        name: 'Network & Uptime Monitoring',
        proficiencyLevel: 'Core Production Stack',
        roleDescription: 'SNMP link health tracking, bandwidth utilization analysis, and automated outage alerting.',
        useCase: 'Managed IT SLA environments and critical server rooms',
      },
    ],
  },
];
