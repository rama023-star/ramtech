export interface ContactConfig {
  isConfigured: boolean;
  email: string;
  phone: string;
  whatsappNumber: string; // E.164 format without plus, e.g., "256700000000"
  businessHours: string;
  officeAddress: string;
  city: string;
  country: string;
  mapEmbedUrl: string;
   isMapVerified: boolean;
}

export interface SocialLinksConfig {
  linkedin: string;
  twitter: string;
  github: string;
  facebook: string;
  youtube: string;
}

export interface FormEndpointsConfig {
  provider: 'forminit' | 'formspree' | 'web3forms' | 'custom';
  forminitFormId?: string;
  generalContactEndpoint: string;
  quotationEndpoint: string;
  consultationEndpoint: string;
  productDemoEndpoint: string;
  careersExpressionEndpoint: string;
  newsletterEndpoint: string;
  web3FormsAccessKey?: string;
}

export interface SubdomainEndpoint {
  key: string;
  subdomainPrefix: string;
  label: string;
  url: string; // Empty string if not yet deployed publicly
  isLive: boolean;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  organization: string;
  verifiedDate: string;
}

export interface ApprovedVacancy {
  id: string;
  title: string;
  department: string;
  location: string;
  type: 'Full-Time' | 'Contract' | 'Internship' | 'Hybrid';
  summary: string;
  requirements: string[];
  postedDate: string;
}

export const defaultSiteConfig = {
  company: {
    name: 'RAM TECH',
    legalDescriptor: 'Multidisciplinary Technology Solutions Partner',
    industry: 'Information Technology and Digital Transformation',
    country: 'Uganda',
    marketScope: 'Uganda, East Africa, Pan-African & International Markets',
    tagline: 'Engineering Technology. Empowering Businesses.',
    shortDescription:
      'RAM TECH delivers innovative software solutions, intelligent business systems, secure IT infrastructure and digital technologies designed to help organizations operate smarter, grow faster and stay ahead.',
    overviewDescription:
      'Headquartered in Uganda with an engineering mindset built for African and international enterprises, RAM TECH bridges the gap between custom software architecture, enterprise resource systems, physical-digital security infrastructure, and cloud modernization.',
    mission:
      'To empower individuals and organizations through innovative, reliable, secure and scalable technology solutions that improve efficiency and accelerate growth.',
    vision:
      'To become a leading technology solutions provider in Uganda and Africa, recognized for innovation, technical excellence and customer satisfaction.',
    businessPhilosophy:
      'We believe technology should solve concrete operational bottlenecks rather than add complexity. Every system we architect—from multi-tenant SaaS platforms to structured fiber-optic networks and biometric access control—is engineered around measurable reliability, transparent maintainability, and long-term business resilience.',
    technologyApproach:
      'Our multidisciplinary methodology integrates software engineering, network infrastructure, cybersecurity, and physical security into cohesive operational ecosystems. We prioritize modular architectures, API-first design, defense-in-depth security, and offline-resilient performance suited for diverse connectivity environments across Africa and beyond.',
    commitmentToInnovation:
      'We continuously evaluate and adopt modern software patterns, intelligent workflow automation, and cloud-native deployment practices while ensuring practical stability for mission-critical enterprise workloads.',
    commitmentToCustomerSuccess:
      'True digital transformation extends beyond initial deployment. We partner with organizations through structured onboarding, staff training, clear technical documentation, and responsive lifecycle support.',
    qualityAssuranceApproach:
      'Every deliverable undergoes multi-stage verification: requirements traceability, automated and manual code review, security vulnerability scanning, load and resilience testing, and user acceptance validation prior to production release.',
    companyProfileDocumentAvailable: true, // Generates a clean printable/downloadable Capability Brief
  },

  brandColors: {
    midnightNavy: '#071426',
    deepBlack: '#050B14',
    electricBlue: '#2563EB',
    technologyCyan: '#06B6D4',
    pureWhite: '#FFFFFF',
    softGray: '#F1F5F9',
    slate: '#94A3B8',
  },

  domain: {
    primaryDomain: 'ramtechsoln.com', // Company-owned production domain
    subdomains: [
      {
        key: 'crm',
        subdomainPrefix: 'crm',
        label: 'RAM CRM Cloud Portal',
        url: '', // Leave empty until production URL is live; Launch button only renders when populated
        isLive: false,
      },
      {
        key: 'property',
        subdomainPrefix: 'property',
        label: 'RAM Property Suite',
        url: '',
        isLive: false,
      },
      {
        key: 'fuel',
        subdomainPrefix: 'fuel',
        label: 'RAM Fuel Station Console',
        url: '',
        isLive: false,
      },
      {
        key: 'school',
        subdomainPrefix: 'school',
        label: 'RAM School Academic Portal',
        url: '',
        isLive: false,
      },
      {
        key: 'sms',
        subdomainPrefix: 'sms',
        label: 'RAM SMS Gateway',
        url: '',
        isLive: false,
      },
      {
        key: 'demo',
        subdomainPrefix: 'demo',
        label: 'RAM TECH Sandbox Environment',
        url: '',
        isLive: false,
      },
      {
        key: 'support',
        subdomainPrefix: 'support',
        label: 'Client Service Desk',
        url: '',
        isLive: false,
      },
    ] as SubdomainEndpoint[],
  },

  announcementBar: {
    enabled: true,
    badge: 'ECOSYSTEM UPDATE',
    message:
      'RAM TECH Enterprise Software Ecosystem & Multidisciplinary Infrastructure Services — Request a tailored technical consultation or sandbox walkthrough.',
    ctaLabel: 'Explore Solutions',
    ctaRoute: '/products',
  },

  /**
   * STRICT POLICY: Do not publish invented contact details.
   * Only publish contact details supplied by the company; leave unconfirmed fields empty.
   * Administrators can update this file or test live preview via the Site Configuration Drawer.
   */
  contact: {
    isConfigured: true,
    email: 'ramathanmugi@gmail.com',
    phone: '+256 700 381 917',
    whatsappNumber: '256700381917',
    businessHours: '',
    officeAddress: '',
    city: 'Kampala',
    country: 'Uganda',
    mapEmbedUrl: '',
    isMapVerified: false,
  } as ContactConfig,

  /**
   * Social links only render when a genuine URL is configured.
   */
  socialLinks: {
    linkedin: '',
    twitter: '',
    github: '',
    facebook: '',
    youtube: '',
  } as SocialLinksConfig,

  /**
   * External Form Integration Endpoints (Forminit / Formspree / Web3Forms).
   * Do not simulate fake backend submissions when unconfigured.
   */
  formEndpoints: {
    provider: 'web3forms',
    forminitFormId: '', // Public Forminit Form ID or https://forminit.com/f/FORM_ID. Shared by contact inquiries.
    generalContactEndpoint: '', // e.g., 'https://formspree.io/f/your_form_id'
    quotationEndpoint: '',
    consultationEndpoint: '',
    productDemoEndpoint: '',
    careersExpressionEndpoint: '',
    newsletterEndpoint: 'https://api.web3forms.com/submit',
    web3FormsAccessKey: 'f4e43147-dca9-4499-8161-ab3cb706d7b3', // Public Web3Forms access key issued for the company email.
  } as FormEndpointsConfig,

  coreValues: [
    {
      code: 'VAL-01',
      title: 'Innovation',
      description:
        'Applying forward-looking engineering practices, intelligent automation, and modern architectures to solve real-world operational challenges.',
    },
    {
      code: 'VAL-02',
      title: 'Integrity',
      description:
        'Operating with complete honesty, transparent technical scoping, ethical data handling, and truthful communication at every stage.',
    },
    {
      code: 'VAL-03',
      title: 'Excellence',
      description:
        'Maintaining rigorous engineering standards in code quality, network reliability, user experience, and system documentation.',
    },
    {
      code: 'VAL-04',
      title: 'Reliability',
      description:
        'Designing resilient systems and infrastructure engineered for consistent uptime, fault tolerance, and dependable performance.',
    },
    {
      code: 'VAL-05',
      title: 'Accountability',
      description:
        'Taking full ownership of project deliverables, timelines, architectural decisions, and post-deployment technical support.',
    },
    {
      code: 'VAL-06',
      title: 'Customer Satisfaction',
      description:
        'Aligning every technical deliverable with measurable business outcomes, user adoption, and responsive client care.',
    },
    {
      code: 'VAL-07',
      title: 'Security',
      description:
        'Embedding defense-in-depth principles, access governance, encryption, and secure coding across every digital and physical layer.',
    },
    {
      code: 'VAL-08',
      title: 'Continuous Improvement',
      description:
        'Iteratively refining our software products, technical skills, and delivery workflows to keep clients ahead of technological change.',
    },
  ],

  targetCustomers: [
    {
      name: 'Small & Medium-Sized Businesses (SMEs)',
      focus: 'Cost-effective digital foundations, POS, inventory, accounting, and professional web presence.',
    },
    {
      name: 'Large Enterprises',
      focus: 'Custom ERP, multi-branch networking, system integration, cybersecurity, and BI analytics.',
    },
    {
      name: 'Educational Institutions',
      focus: 'School management portals, e-learning systems, campus Wi-Fi, and biometric student/staff access.',
    },
    {
      name: 'Government Institutions',
      focus: 'Secure citizen service portals, workflow digitization, network infrastructure, and data protection.',
    },
    {
      name: 'NGOs & Development Agencies',
      focus: 'Field data collection systems, donor reporting dashboards, secure cloud backups, and managed IT.',
    },
    {
      name: 'Startups & Digital Ventures',
      focus: 'MVP engineering, scalable SaaS architecture, API ecosystems, and DevOps cloud deployment.',
    },
    {
      name: 'Healthcare Institutions',
      focus: 'Clinic and hospital workflow systems, patient record security, high-availability LAN, and CCTV.',
    },
    {
      name: 'Retail & Wholesale Businesses',
      focus: 'Multi-branch POS, real-time stock synchronization, barcode automation, and customer loyalty CRM.',
    },
    {
      name: 'Property Management Companies',
      focus: 'Automated tenant billing, lease tracking, maintenance workflows, and smart building access control.',
    },
    {
      name: 'Individual Clients & Professionals',
      focus: 'Personal portfolio platforms, residential smart surveillance, home office networking, and technical support.',
    },
  ],

  whyChooseRamTech: [
    {
      number: '01',
      title: 'Customer-Focused Solutions',
      description:
        'We begin with your operational reality—designing workflows that match how your teams, customers, and stakeholders actually work.',
    },
    {
      number: '02',
      title: 'Modern Technologies',
      description:
        'We build with proven, modern software frameworks, structured database engines, and enterprise networking standards.',
    },
    {
      number: '03',
      title: 'Scalable System Architecture',
      description:
        'Modular codebases and extensible network topologies that grow smoothly from a single site to multi-branch operations.',
    },
    {
      number: '04',
      title: 'Security-Conscious Development',
      description:
        'Role-based access control, encrypted data transport, secure authentication, and hardened infrastructure by default.',
    },
    {
      number: '05',
      title: 'Professional Project Execution',
      description:
        'Structured milestone tracking, clear technical specifications, and predictable delivery governance.',
    },
    {
      number: '06',
      title: 'Responsive Technical Support',
      description:
        'Dedicated remote and on-site troubleshooting capabilities to minimize operational downtime.',
    },
    {
      number: '07',
      title: 'Transparent Communication',
      description:
        'Honest scoping, clear UGX and international budget breakdowns, and zero hidden technical lock-in.',
    },
    {
      number: '08',
      title: 'Customized Business Solutions',
      description:
        'Tailored software and hardware configurations rather than rigid, one-size-fits-all templates.',
    },
    {
      number: '09',
      title: 'Local Market Understanding',
      description:
        'Deep familiarity with Ugandan and East African business workflows, mobile money/local billing nuances, and connectivity resilience.',
    },
    {
      number: '10',
      title: 'Long-Term Technology Support',
      description:
        'Ongoing preventive maintenance, software updates, staff retraining, and strategic roadmapping.',
    },
  ],

  workingProcess: [
    {
      step: '01',
      phase: 'PHASE I // DISCOVERY',
      title: 'Discovery & Consultation',
      description:
        'We engage stakeholders to understand core business objectives, operational pain points, existing infrastructure, and budget parameters.',
      deliverable: 'Consultation Brief & Feasibility Scope',
    },
    {
      step: '02',
      phase: 'PHASE II // ANALYSIS',
      title: 'Requirements Analysis',
      description:
        'Detailed mapping of functional workflows, user roles, compliance requirements, hardware constraints, and integration touchpoints.',
      deliverable: 'System Requirements Specification (SRS)',
    },
    {
      step: '03',
      phase: 'PHASE III // STRATEGY',
      title: 'Strategic Planning',
      description:
        'Defining project milestones, risk mitigation strategies, technology stack selection, and resource allocation timelines.',
      deliverable: 'Project Execution Roadmap',
    },
    {
      step: '04',
      phase: 'PHASE IV // ARCHITECTURE',
      title: 'Solution Design',
      description:
        'Crafting UI/UX prototypes, database schemas, API contracts, and network/security topology diagrams before writing production code.',
      deliverable: 'Interactive Blueprints & Architecture Schematics',
    },
    {
      step: '05',
      phase: 'PHASE V // ENGINEERING',
      title: 'Development & Implementation',
      description:
        'Iterative software engineering, system integration, or structured physical hardware installation following industry standards.',
      deliverable: 'Staging Build / Installed Infrastructure',
    },
    {
      step: '06',
      phase: 'PHASE VI // VERIFICATION',
      title: 'Testing & Quality Assurance',
      description:
        'Comprehensive functional testing, security validation, performance benchmarking, and User Acceptance Testing (UAT).',
      deliverable: 'QA Verification & Sign-Off Report',
    },
    {
      step: '07',
      phase: 'PHASE VII // LAUNCH',
      title: 'Deployment & Training',
      description:
        'Production cutover, DNS/SSL hardening, administrator handover documentation, and hands-on staff training workshops.',
      deliverable: 'Live Production System & Training Manuals',
    },
    {
      step: '08',
      phase: 'PHASE VIII // LIFECYCLE',
      title: 'Maintenance & Continuous Improvement',
      description:
        'Proactive monitoring, security patching, backup verification, and iterative feature enhancements as your organization scales.',
      deliverable: 'SLA Support & Evolution Lifecycle',
    },
  ],

  /**
   * Genuine Testimonials Only:
   * Empty by default as instructed ("Testimonials, only when genuine testimonials are provided").
   * When populated with verified client quotes, the Testimonials section automatically renders.
   */
  testimonials: [] as TestimonialItem[],

  /**
   * Approved Career Vacancies Only:
   * Empty by default as instructed ("Only display vacancies that have been genuinely approved").
   */
  approvedVacancies: [] as ApprovedVacancy[],
};

export type SiteConfigType = typeof defaultSiteConfig;
