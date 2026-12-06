export interface EnterpriseSolution {
  id: string;
  slug: string;
  code: string;
  title: string;
  subtitle: string;
  targetSegment: string;
  iconName: string;
  overview: string;
  painPointsSolved: string[];
  architectureComponents: {
    layer: string;
    component: string;
    detail: string;
  }[];
  includedServiceSlugs: string[];
  includedProductSlugs: string[];
  expectedOutcomes: string[];
}

export const solutionsData: EnterpriseSolution[] = [
  {
    id: 'sol-01',
    slug: 'enterprise-digital-transformation',
    code: 'SOL-01 // DX-CORE',
    title: 'End-to-End Corporate Digital Transformation',
    subtitle: 'Transitioning from manual paper and spreadsheet silos to unified cloud and ERP operations.',
    targetSegment: 'Medium & Large Enterprises, Corporate Groups, NGOs',
    iconName: 'Layers',
    overview:
      'Designed for organizations outgrowing disconnected spreadsheets, manual approvals, and fragmented branch communications. This blueprint unifies custom software or ERP deployment, hardened corporate email/cloud hosting, structured LAN/Wi-Fi, and executive BI dashboards.',
    painPointsSolved: [
      'Delayed financial consolidation across multiple offices or project sites',
      'Lack of auditable approval trails for procurement, expenses, and inventory',
      'Shadow IT and unsecured staff email/file sharing practices',
    ],
    architectureComponents: [
      {
        layer: 'Application Layer',
        component: 'Custom Web/ERP Portal + RAM CRM',
        detail: 'Role-governed workflows for sales, procurement, finance, and HR.',
      },
      {
        layer: 'Data & Intelligence',
        component: 'Centralized PostgreSQL + Executive BI',
        detail: 'Real-time KPI tracking with automated daily off-site backups.',
      },
      {
        layer: 'Connectivity & Security',
        component: 'Segmented VLANs + VPN + Corporate Email',
        detail: 'Encrypted branch interconnectivity and SPF/DKIM/DMARC domain protection.',
      },
    ],
    includedServiceSlugs: ['software-engineering-development', 'business-management-systems', 'cloud-computing-hosting', 'data-analytics-business-intelligence'],
    includedProductSlugs: ['ram-crm', 'ram-inventory', 'ram-erp'],
    expectedOutcomes: [
      'Centralized, real-time visibility across all branches and departments',
      'Strict role-based access control and immutable transaction logs',
      'Elimination of redundant manual data re-entry',
    ],
  },
  {
    id: 'sol-02',
    slug: 'smart-campus-education-ecosystem',
    code: 'SOL-02 // EDU-360',
    title: 'Integrated Smart Campus & Institutional Ecosystem',
    subtitle: 'Uniting academic administration, fee reconciliation, campus Wi-Fi, and student safety.',
    targetSegment: 'Primary & Secondary Schools, Universities, Vocational Institutes',
    iconName: 'GraduationCap',
    overview:
      'Modern educational institutions require both digital academic administration and dependable physical campus security. This solution combines RAM School software, institutional website design, structured campus Wi-Fi, perimeter CCTV, and biometric gate/staff attendance.',
    painPointsSolved: [
      'Long queues and manual errors during beginning-of-term fee verification',
      'Days wasted manually calculating grades and printing report cards',
      'Unmonitored campus perimeters and inaccurate staff attendance records',
    ],
    architectureComponents: [
      {
        layer: 'Academic & Bursar Core',
        component: 'RAM School + RAM SMS Gateway',
        detail: 'Admissions, competency/standard grading, fee ledgers, and instant parent SMS circulars.',
      },
      {
        layer: 'Digital Presence',
        component: 'Institutional Web Portal & Admissions Hub',
        detail: 'Mobile-friendly school website with news, term calendars, and online inquiries.',
      },
      {
        layer: 'Campus Security & Network',
        component: 'PoE IP CCTV + Biometric Attendance + Campus Wi-Fi',
        detail: 'Computer lab networking, dormitory/gate surveillance, and staff biometric clock-in.',
      },
    ],
    includedServiceSlugs: ['business-management-systems', 'website-design-development', 'cctv-surveillance', 'access-control', 'it-infrastructure-networking'],
    includedProductSlugs: ['ram-school', 'ram-sms', 'ram-hr'],
    expectedOutcomes: [
      'Automated report card generation and real-time bursar fee reconciliation',
      'Direct, verifiable parent communication via branded Bulk SMS',
      '24/7 visual security across gates, administration blocks, and laboratories',
    ],
  },
  {
    id: 'sol-03',
    slug: 'automated-property-fuel-retail',
    code: 'SOL-03 // COM-OPS',
    title: 'Commercial Property, Retail & Fuel Forecourt Automation',
    subtitle: 'Revenue assurance, inventory precision, and visual surveillance for high-cashflow operations.',
    targetSegment: 'Property Managers, Supermarkets, Pharmacies, Fuel Stations',
    iconName: 'Building2',
    overview:
      'High-transaction commercial environments—shopping arcades, supermarkets, pharmacies, and petrol stations—require tight synchronization between billing software, stock control, and physical surveillance to prevent revenue leakage.',
    painPointsSolved: [
      'Unreconciled cashier shifts, stock shrinkage, or wet-stock fuel variances',
      'Overdue tenant rent and utility disputes in commercial and residential properties',
      'Inability for owners to verify daily collections and security footage remotely',
    ],
    architectureComponents: [
      {
        layer: 'Transaction & Billing Engine',
        component: 'RAM POS / RAM Property / RAM Fuel',
        detail: 'Shift-locked receipting, automated tenant invoicing, or pump/tank reconciliation.',
      },
      {
        layer: 'Visual & Physical Audit',
        component: 'High-Definition IP CCTV + Access Control',
        detail: 'Cameras positioned over cash counters, fuel islands, and store rooms with remote mobile viewing.',
      },
      {
        layer: 'Customer Notification',
        component: 'Automated SMS Receipts & Arrears Alerts',
        detail: 'Instant payment confirmation and automated overdue reminders.',
      },
    ],
    includedServiceSlugs: ['business-management-systems', 'cctv-surveillance', 'access-control', 'managed-it-services'],
    includedProductSlugs: ['ram-property', 'ram-pos', 'ram-fuel', 'ram-inventory'],
    expectedOutcomes: [
      'Strict accountability for every shilling collected and every unit of stock moved',
      'Remote mobile oversight of both financial dashboards and live camera feeds',
      'Faster rent and credit recovery through automated reminder workflows',
    ],
  },
  {
    id: 'sol-04',
    slug: 'zero-trust-cyber-physical-security',
    code: 'SOL-04 // SEC-DEF',
    title: 'Zero-Trust Cyber & Physical Facility Defense',
    subtitle: 'Converged network hardening, endpoint security, 3-2-1 backups, CCTV, and biometric access.',
    targetSegment: 'Financial Services, Healthcare, Government, Data-Sensitive Enterprises',
    iconName: 'ShieldCheck',
    overview:
      'True organizational security requires protecting both digital networks and physical server/office spaces. RAM TECH converges firewall hardening, VLAN isolation, encrypted off-site backups, biometric door locks, and intelligent IP surveillance into a unified defense posture.',
    painPointsSolved: [
      'Flat office networks where a single infected laptop can compromise financial servers',
      'Unlocked server cabinets and unrestricted physical entry into sensitive rooms',
      'Vulnerability to ransomware data loss due to missing or untested off-site backups',
    ],
    architectureComponents: [
      {
        layer: 'Network & Perimeter Defense',
        component: 'Next-Gen Firewall + VLAN Segmentation + VPN',
        detail: 'Strict separation of Guest Wi-Fi, Staff LAN, VoIP, CCTV, and Core Servers.',
      },
      {
        layer: 'Data Resilience & Endpoints',
        component: '3-2-1 Encrypted Backups + Endpoint Protection',
        detail: 'Automated daily local and cloud snapshots with MFA identity enforcement.',
      },
      {
        layer: 'Physical Facility Control',
        component: 'Biometric Maglocks + NVR Surveillance',
        detail: 'Fingerprint/facial door locks on server and cash rooms with 24/7 motion audit logs.',
      },
    ],
    includedServiceSlugs: ['cybersecurity', 'it-infrastructure-networking', 'cctv-surveillance', 'access-control'],
    includedProductSlugs: ['ram-hr'],
    expectedOutcomes: [
      'Resilience against ransomware and hardware failure via verified backup recovery',
      'Complete audit trail of both digital system logins and physical door entries',
      'Clean, standards-compliant server room and network documentation',
    ],
  },
];
