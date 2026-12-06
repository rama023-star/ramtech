import { imagery } from '../config/imagery';

export const homeServiceGroups = [
  {
    title: 'Software & websites',
    description: 'Give your customers a better online experience and your team tools built around the way you work.',
    image: imagery.software,
    services: [
      ['software-engineering-development', 'Custom software & apps'],
      ['website-design-development', 'Websites & online stores'],
      ['digital-creative-services', 'Branding & digital design'],
    ],
  },
  {
    title: 'Business systems & automation',
    description: 'Bring sales, stock, finance, and everyday tasks together so your team spends less time on manual work.',
    image: imagery.analytics,
    services: [
      ['business-management-systems', 'Business management systems'],
      ['artificial-intelligence-automation', 'AI & workflow automation'],
      ['data-analytics-business-intelligence', 'Dashboards & reporting'],
    ],
  },
  {
    title: 'Infrastructure & security',
    description: 'Connect your people, protect your information, and secure your premises with technology that works together.',
    image: imagery.infrastructure,
    services: [
      ['it-infrastructure-networking', 'IT infrastructure & networking'],
      ['cybersecurity', 'Cybersecurity & data protection'],
      ['cctv-surveillance', 'CCTV & surveillance'],
      ['access-control', 'Biometric & door access'],
      ['cloud-computing-hosting', 'Cloud hosting & deployment'],
    ],
  },
  {
    title: 'IT support & advice',
    description: 'Get help with day-to-day IT problems, plan your next investment, and keep your systems in good shape.',
    image: imagery.team,
    services: [
      ['managed-it-services', 'IT support & maintenance'],
      ['it-consulting', 'IT consulting & planning'],
    ],
  },
] as const;

export const featuredHomeProducts = [
  { slug: 'ram-crm', audience: 'For sales teams', description: 'Keep customer details, follow-ups, and sales opportunities in one place.' },
  { slug: 'ram-property', audience: 'For property managers', description: 'Manage tenants, rent, utility bills, and payment reminders across your properties.' },
  { slug: 'ram-school', audience: 'For schools & colleges', description: 'Bring student records, grading, school fees, and parent communication together.' },
  { slug: 'ram-pos', audience: 'For shops & hospitality', description: 'Handle checkout, track stock, and keep a clearer view of daily sales.' },
];

export const homeProjectSteps = [
  { title: 'Tell us what you need', description: 'We discuss your goals, current challenges, and the people who will use the solution.' },
  { title: 'Agree on the plan', description: 'You receive a proposed approach, project scope, quotation, and delivery milestones.' },
  { title: 'Build, test & hand over', description: 'We implement the agreed solution, check it with you, and provide training and documentation.' },
];

export const homeFAQs = [
  { question: 'Can you help us choose the right solution?', answer: 'Yes. Tell us what is slowing your business down and what you want to improve. We can help you compare an existing RAM TECH product, a custom build, or changes to your current systems.' },
  { question: 'Do you handle both software and physical IT installations?', answer: 'Yes. Our services cover software and websites as well as office networking, Wi-Fi, CCTV, access control, and ongoing IT support.' },
  { question: 'How do we get a quotation?', answer: 'Use Request a Quote to describe your requirements, budget range, and preferred timeline. We review the information and discuss any details needed to prepare a suitable scope and quotation.' },
  { question: 'What happens after installation or launch?', answer: 'We provide handover documentation and training. Ongoing support and maintenance can be included in your agreed service scope.' },
];
