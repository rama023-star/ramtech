export interface FAQItem {
  id: string;
  category: 'General & Engagement' | 'Software & SaaS Products' | 'Infrastructure & Security' | 'Support & Maintenance';
  question: string;
  answer: string;
}

export const faqsData: FAQItem[] = [
  {
    id: 'faq-01',
    category: 'General & Engagement',
    question: 'What types of organizations does RAM TECH work with?',
    answer:
      'RAM TECH partners with small and medium-sized enterprises (SMEs), large corporations, educational institutions, government agencies, NGOs, healthcare providers, retail/wholesale businesses, fuel stations, property management firms, startups, and individual professionals across Uganda, Africa, and internationally.',
  },
  {
    id: 'faq-02',
    category: 'General & Engagement',
    question: 'How do we request a project quotation or technical consultation?',
    answer:
      'You can submit your project requirements directly through our Request a Quotation or Request a Consultation forms on the Contact page. Our engineering team reviews your scope, schedules a discovery session to clarify technical details, and prepares an itemized proposal with clear UGX or USD budget breakdowns and delivery milestones.',
  },
  {
    id: 'faq-03',
    category: 'Software & SaaS Products',
    question: 'What is the difference between RAM TECH’s SaaS products and custom software development?',
    answer:
      'Our configurable software products (such as RAM CRM, RAM Property, RAM School, RAM POS, RAM Inventory, and RAM SMS) are pre-engineered around common industry workflows for rapid onboarding and cost efficiency. When an organization has unique domain requirements that require bespoke workflows, our Software Engineering team designs and builds custom web, mobile, or desktop applications from the ground up.',
  },
  {
    id: 'faq-04',
    category: 'Software & SaaS Products',
    question: 'Are all RAM TECH software products commercially available right now?',
    answer:
      'We maintain complete transparency regarding product readiness. Each product in our ecosystem carries an explicit status badge: "Available" (ready for commercial deployment), "Beta" (available for supervised pilot onboarding), "In Development" (currently in active engineering, with custom modular builds available), or "Coming Soon" (in architectural planning). We never misrepresent unfinished software as off-the-shelf ready.',
  },
  {
    id: 'faq-05',
    category: 'Software & SaaS Products',
    question: 'Can your software systems operate if our office internet connection drops temporarily?',
    answer:
      'Yes. For high-transaction environments such as retail Point-of-Sale (RAM POS), school bursar offices, or field operations, we support hybrid local-network deployments and offline-resilient browser caching that automatically synchronize with cloud servers once internet connectivity is restored.',
  },
  {
    id: 'faq-06',
    category: 'Infrastructure & Security',
    question: 'Can RAM TECH handle both our software systems and physical office networking, CCTV, and access control?',
    answer:
      'Yes. As a multidisciplinary technology solutions provider, RAM TECH designs and installs structured Cat6/Fiber cabling, enterprise Wi-Fi, managed switches/routers, high-definition IP/Analog CCTV surveillance, and biometric door access control—ensuring your physical infrastructure and business software work together seamlessly.',
  },
  {
    id: 'faq-07',
    category: 'Infrastructure & Security',
    question: 'How does RAM TECH approach cybersecurity and data protection?',
    answer:
      'Security is embedded into every engagement. We implement role-based access control (RBAC), TLS encryption, firewall and VLAN segmentation, Multi-Factor Authentication (MFA), OWASP-aligned secure coding practices, and automated 3-2-1 encrypted local and cloud backups. Vulnerability assessments are conducted strictly under formal written client authorization.',
  },
  {
    id: 'faq-08',
    category: 'Support & Maintenance',
    question: 'Do you provide staff training and post-deployment technical support?',
    answer:
      'Yes. Every software or infrastructure deployment includes structured hands-on training for administrators and end-users, clear system documentation, and optional ongoing Service Level Agreements (SLAs) covering remote helpdesk assistance, on-site technical support, and preventive maintenance.',
  },
];
