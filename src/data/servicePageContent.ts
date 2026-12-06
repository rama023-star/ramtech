interface ServicePageContent {
  headline: string;
  needs: string[];
  benefits: string[];
  deliverables: { title: string; description: string }[];
  process: { title: string; description: string }[];
  preparation: string[];
  note?: string;
}

/** Customer-facing content; servicesData retains the full technical specification. */
export const servicePageContent: Partial<Record<string, ServicePageContent>> = {
  'software-engineering-development': {
    headline: 'Software that fits the way you work.',
    needs: ['Spreadsheets and manual tasks are becoming difficult to manage', 'Your team moves the same information between disconnected systems', 'Off-the-shelf software does not fit your workflow'],
    benefits: ['Workflows built around your team’s responsibilities', 'Connected records and fewer repeated data-entry tasks', 'A documented system with agreed training and support options'],
    deliverables: [
      { title: 'Custom applications', description: 'Web, mobile, or desktop software designed around a defined business need and the people using it.' },
      { title: 'Connected systems', description: 'APIs and integrations that let your application exchange information with other business tools.' },
      { title: 'Testing & ongoing care', description: 'Checks against the agreed requirements, deployment guidance, and maintenance options after launch.' },
    ],
    process: [
      { title: 'Understand your workflow', description: 'We discuss users, tasks, existing systems, and what the application needs to achieve.' },
      { title: 'Agree on the design', description: 'We define the features, interface, project scope, quotation, and delivery milestones.' },
      { title: 'Build & review', description: 'We develop in stages so you can review progress and test the agreed workflows.' },
      { title: 'Launch & hand over', description: 'We check the release, deploy the application, and provide documentation and training.' },
    ],
    preparation: ['The task or problem you want to solve', 'Who will use the application', 'Existing tools it needs to connect with', 'Your budget range and preferred timeline'],
  },
  'website-design-development': {
    headline: 'A website that works for your business.',
    needs: ['Visitors struggle to understand your offer or contact you', 'Your website is difficult to use on a phone', 'You need a new website, online store, or institutional presence'],
    benefits: ['A clear presentation of your organization and services', 'Pages designed for mobile and desktop visitors', 'A practical route from browsing to an inquiry or purchase'],
    deliverables: [
      { title: 'Business & institutional websites', description: 'A focused website for your company, school, NGO, personal portfolio, or campaign.' },
      { title: 'Online stores & inquiries', description: 'Product pages and customer journeys shaped around your sales or inquiry process.' },
      { title: 'Redesign & maintenance', description: 'Improve an existing website’s content, usability, search foundations, and loading performance.' },
    ],
    process: [
      { title: 'Define the purpose', description: 'We clarify your audience, key pages, content, and the action visitors should take.' },
      { title: 'Review the design', description: 'We agree on the layout and visual direction before building the pages.' },
      { title: 'Build & check', description: 'We develop the site and check navigation, forms, mobile layouts, and page content.' },
      { title: 'Launch & maintain', description: 'We prepare the agreed hosting setup, hand over the site, and discuss ongoing updates.' },
    ],
    preparation: ['What your organization offers', 'Your logo, content, and any existing website', 'Features or pages you need', 'Your preferred launch date and budget range'],
  },
  'business-management-systems': {
    headline: 'Bring your everyday operations together.',
    needs: ['Records are spread across books, spreadsheets, and separate applications', 'You cannot easily see sales, payments, stock, or outstanding tasks', 'Your team needs a system that matches its responsibilities'],
    benefits: ['A shared view of the records your team needs', 'Clearer workflows for billing, reporting, and daily tasks', 'Access and training matched to different staff roles'],
    deliverables: [
      { title: 'Choose a suitable system', description: 'Discuss software for sales, stock, property, schools, finance, people, and other operational needs.' },
      { title: 'Setup & integration', description: 'Configure the agreed workflows and connect relevant data, devices, or services within the project scope.' },
      { title: 'Migration & staff training', description: 'Plan how existing records move into the system and help staff learn the new way of working.' },
    ],
    process: [
      { title: 'Review daily operations', description: 'We map your records, users, approvals, and reporting needs.' },
      { title: 'Select & scope', description: 'We compare suitable options and agree on configuration, availability, costs, and implementation.' },
      { title: 'Configure & test', description: 'We set up the selected system and check the agreed workflows with your team.' },
      { title: 'Train & transition', description: 'We support handover and agree on how to move from the existing process to the new system.' },
    ],
    preparation: ['Your type of organization and main workflows', 'Current records and software', 'User numbers, branches, and reporting needs', 'The budget and timing for implementation'],
    note: 'Product availability varies. We confirm readiness, licensing, and setup requirements when discussing your project.',
  },
  cybersecurity: {
    headline: 'Protect the information your business depends on.',
    needs: ['You need a clearer picture of weaknesses in your systems', 'Staff access, passwords, or device protection are difficult to manage', 'You are unsure whether your backups can be restored when needed'],
    benefits: ['A prioritized understanding of risks and next steps', 'Better control over who can access business systems', 'A clearer backup, recovery, and staff-awareness plan'],
    deliverables: [
      { title: 'Authorized security reviews', description: 'Assess the agreed systems and identify weaknesses that need attention.' },
      { title: 'Protection & access controls', description: 'Improve firewall settings, device protection, user access, and data safeguards within the agreed scope.' },
      { title: 'Backups & staff awareness', description: 'Review recovery arrangements and help staff recognize common threats and follow safer practices.' },
    ],
    process: [
      { title: 'Agree on authorization', description: 'We define the systems, assessment boundaries, and written permission before security testing.' },
      { title: 'Review & prioritize', description: 'We assess the agreed environment and explain the risks in order of practical importance.' },
      { title: 'Improve the controls', description: 'We implement approved changes and check that the intended protections work.' },
      { title: 'Document & guide', description: 'We hand over findings, recovery guidance, and recommendations for ongoing care.' },
    ],
    preparation: ['The systems and data you need to protect', 'Current access, backup, and device arrangements', 'Any known concerns or recent incidents', 'The person authorized to approve the work'],
    note: 'Security assessments begin with written authorization and an agreed scope.',
  },
  'cctv-surveillance': {
    headline: 'Keep a clearer view of your premises.',
    needs: ['You need coverage of entrances, work areas, or storage spaces', 'Existing cameras have blind spots or poor recording quality', 'Authorized staff need to review recordings or view cameras remotely'],
    benefits: ['Camera positions planned around your site', 'Recording capacity matched to the agreed requirements', 'A tested setup with clear guidance for authorized users'],
    deliverables: [
      { title: 'Camera planning & installation', description: 'Choose suitable IP or analog cameras and plan their placement, cabling, and power.' },
      { title: 'Recording & remote viewing', description: 'Configure recording equipment and secure viewing access for approved users.' },
      { title: 'Upgrades & maintenance', description: 'Check an existing system, address coverage or recording problems, and plan ongoing maintenance.' },
    ],
    process: [
      { title: 'Walk through your site', description: 'We review the areas to cover, viewing angles, lighting, and existing equipment.' },
      { title: 'Plan & quote', description: 'We propose cameras, recording capacity, power, cabling, and installation scope.' },
      { title: 'Install & configure', description: 'We install the agreed equipment and configure recording and user access.' },
      { title: 'Test & demonstrate', description: 'We check camera views and playback, then show authorized users how to operate the system.' },
    ],
    preparation: ['Your site and the areas needing coverage', 'Any existing cameras or recording equipment', 'Your recording and viewing requirements', 'Installation timing and budget range'],
  },
  'access-control': {
    headline: 'Manage entry and attendance with more control.',
    needs: ['Keys and shared access make it hard to manage entry', 'You need different access permissions for staff and visitors', 'Manual attendance records are taking too much time'],
    benefits: ['Access permissions matched to people and areas', 'A clearer record of entry or attendance events', 'Guidance for managing users and maintaining the setup'],
    deliverables: [
      { title: 'Door & entry systems', description: 'Biometric readers, access cards, controllers, and electronic locks selected for the agreed premises.' },
      { title: 'Attendance & visitor records', description: 'Set up attendance devices or visitor workflows and discuss links to relevant HR processes.' },
      { title: 'Intercoms & controlled entry', description: 'Plan suitable intercom or turnstile integration where it is part of the agreed installation.' },
    ],
    process: [
      { title: 'Review entry points', description: 'We assess doors, traffic, user groups, and the access or attendance problem.' },
      { title: 'Choose the setup', description: 'We agree on the hardware, permissions, integrations, and installation scope.' },
      { title: 'Install & enroll', description: 'We fit the equipment, configure the software, and set up approved users.' },
      { title: 'Check & train', description: 'We test access and exit behavior and explain user management and handover procedures.' },
    ],
    preparation: ['The doors or entry points involved', 'Staff and visitor access requirements', 'Attendance or HR integration needs', 'Existing hardware and installation timing'],
  },
  'managed-it-services': {
    headline: 'Get IT help that keeps work moving.',
    needs: ['Computer, printer, or software issues interrupt everyday tasks', 'Equipment needs regular attention but no one has time to manage it', 'Your organization needs a clear way to request IT support'],
    benefits: ['A defined process for getting technical help', 'Maintenance planned around your equipment and work', 'A clearer view of IT assets and recurring issues'],
    deliverables: [
      { title: 'Remote & on-site support', description: 'Help diagnose and resolve agreed hardware, software, and connectivity issues.' },
      { title: 'Equipment setup', description: 'Install and configure computers, operating systems, printers, and other workplace IT equipment.' },
      { title: 'Preventive maintenance', description: 'Plan checks, updates, asset records, and maintenance activities under an agreed support arrangement.' },
    ],
    process: [
      { title: 'Review your IT setup', description: 'We identify equipment, users, current problems, and support needs.' },
      { title: 'Agree on support', description: 'We define covered services, support channels, working arrangements, and fees.' },
      { title: 'Address priority issues', description: 'We work through approved problems and establish the agreed maintenance routine.' },
      { title: 'Review & maintain', description: 'We track work and discuss recurring issues or equipment changes within your support scope.' },
    ],
    preparation: ['The equipment and software your team uses', 'Current problems and their effect on work', 'Your location and staff numbers', 'Whether you need a one-off visit or ongoing help'],
    note: 'Support hours, response targets, and on-site coverage are defined in your service agreement.',
  },
  'cloud-computing-hosting': {
    headline: 'Put your systems online with a clear hosting plan.',
    needs: ['You need hosting for a website, application, or database', 'Domain, email, and server settings are difficult to manage', 'You are planning a move from an existing hosting setup'],
    benefits: ['Hosting choices matched to your application and budget', 'A coordinated plan for domains, email, and deployment', 'Documented access and backup arrangements for the agreed setup'],
    deliverables: [
      { title: 'Hosting & application deployment', description: 'Choose a suitable hosting approach and deploy the agreed website, application, or database.' },
      { title: 'Domains & business email', description: 'Help with domain registration, DNS, certificates, and email configuration.' },
      { title: 'Migration & backups', description: 'Plan a move between environments, configure agreed backups, and establish deployment or monitoring arrangements.' },
    ],
    process: [
      { title: 'Review the workload', description: 'We discuss your application, users, existing hosting, and business requirements.' },
      { title: 'Agree on the hosting plan', description: 'We define the provider setup, expected costs, access, and migration scope.' },
      { title: 'Deploy or migrate', description: 'We configure the agreed environment and coordinate the move with you.' },
      { title: 'Check & hand over', description: 'We verify the agreed setup and provide access, deployment, and operational guidance.' },
    ],
    preparation: ['Your application and current hosting provider', 'Domains and email services involved', 'Traffic, storage, and availability needs', 'Budget range and any preferred migration window'],
    note: 'Hosting, domain, and third-party service charges are confirmed as part of your proposal.',
  },
  'artificial-intelligence-automation': {
    headline: 'Spend less time on repetitive work.',
    needs: ['Staff repeat the same steps across different business tools', 'Documents or customer inquiries take too long to process', 'You want to understand where AI could be useful in your workflow'],
    benefits: ['Automation focused on a defined task and measurable goal', 'Less manual movement of information between systems', 'Clear review points and testing before wider use'],
    deliverables: [
      { title: 'Connected workflows', description: 'Link approved business tools to automate recurring tasks, notifications, and information transfers.' },
      { title: 'Assistants & customer support', description: 'Develop an assistant or chatbot using agreed knowledge sources, limits, and handover arrangements.' },
      { title: 'Document & reporting tools', description: 'Explore assisted document processing and reporting with checks suited to the task.' },
    ],
    process: [
      { title: 'Choose a useful task', description: 'We identify the repetitive work, expected benefit, and how success will be checked.' },
      { title: 'Define data & review rules', description: 'We agree on information sources, permissions, limitations, and human review points.' },
      { title: 'Build & connect', description: 'We implement the agreed workflow or assistant and connect the relevant systems.' },
      { title: 'Test & monitor', description: 'We test representative examples, review accuracy, and plan a controlled rollout.' },
    ],
    preparation: ['A specific task you want to improve', 'The tools, documents, and data involved', 'Who will check or approve outputs', 'Your expected benefit and budget range'],
  },
  'data-analytics-business-intelligence': {
    headline: 'Turn your data into useful decisions.',
    needs: ['Reports take too long to prepare by hand', 'Different records give conflicting views of performance', 'Managers cannot easily track the measures that matter'],
    benefits: ['A shared definition of the measures you track', 'Dashboards and reports shaped around business decisions', 'Less repeated work when preparing recurring reports'],
    deliverables: [
      { title: 'Business dashboards', description: 'Clear views of agreed performance measures, with access suited to different users.' },
      { title: 'Connected & organized data', description: 'Review data sources, improve their structure, and prepare the agreed reporting connections.' },
      { title: 'Scheduled reports', description: 'Configure recurring reports and help your team understand the data and its limitations.' },
    ],
    process: [
      { title: 'Define the questions', description: 'We identify the decisions, performance measures, and audiences for your reports.' },
      { title: 'Review the data', description: 'We check available sources, data quality, access, and reporting requirements.' },
      { title: 'Build & validate', description: 'We develop dashboards and compare their figures against agreed reference records.' },
      { title: 'Train & schedule', description: 'We show your team how to use the reports and configure agreed refresh or delivery schedules.' },
    ],
    preparation: ['The decisions or performance measures you track', 'Existing reports and data sources', 'Who needs access to the results', 'How often reports should refresh or be delivered'],
  },
  'it-consulting': {
    headline: 'Make your next technology decision with a clear plan.',
    needs: ['You are unsure which system or equipment to invest in', 'Existing tools no longer fit the way your organization works', 'A technology project needs clearer requirements, budgets, or oversight'],
    benefits: ['A clearer picture of your current setup and priorities', 'Options explained in terms of your goals and constraints', 'A practical roadmap for procurement or implementation'],
    deliverables: [
      { title: 'Technology reviews', description: 'Assess current systems, workflows, and infrastructure to identify gaps and priorities.' },
      { title: 'Planning & procurement advice', description: 'Compare suitable options and define requirements, budgets, and implementation stages.' },
      { title: 'Project guidance', description: 'Support architecture decisions, supplier evaluation, progress reviews, and quality checks within the agreed engagement.' },
    ],
    process: [
      { title: 'Listen to your team', description: 'We discuss your goals and review how existing systems support day-to-day work.' },
      { title: 'Compare the options', description: 'We identify gaps and explain suitable approaches, costs, and tradeoffs.' },
      { title: 'Build the roadmap', description: 'We document the proposed scope, priorities, budgets, and delivery stages.' },
      { title: 'Guide the next steps', description: 'We review the plan with you and agree on any procurement or implementation support.' },
    ],
    preparation: ['Your main goals and current challenges', 'Existing systems, suppliers, and project documents', 'The decisions you need help making', 'Your budget constraints and target dates'],
  },
  'digital-creative-services': {
    headline: 'Present your business with a consistent identity.',
    needs: ['Your branding looks different across materials and channels', 'You need clearer content or visuals for your products and services', 'Marketing campaigns need a coordinated plan and suitable assets'],
    benefits: ['A visual identity shaped around your organization and audience', 'Materials that communicate a clearer message', 'Reusable assets and guidance for consistent presentation'],
    deliverables: [
      { title: 'Brand identity & design', description: 'Create or refine logos, identity guidelines, and visual materials for your organization.' },
      { title: 'Content & campaign assets', description: 'Prepare agreed copy, graphics, multimedia, and product advertising materials.' },
      { title: 'Digital channel support', description: 'Plan or manage agreed social and digital marketing activities, with reporting appropriate to the work.' },
    ],
    process: [
      { title: 'Understand your audience', description: 'We agree on your message, audience, positioning, and the materials you need.' },
      { title: 'Develop the direction', description: 'We present concepts and agree on a visual and content approach.' },
      { title: 'Create & refine', description: 'We develop the agreed assets and review them with you before finalizing.' },
      { title: 'Deliver & guide', description: 'We hand over approved files and guidance, or help launch the agreed campaign.' },
    ],
    preparation: ['Your organization, audience, and message', 'Current logos, brand materials, and content', 'The deliverables or channels you need', 'Your budget and campaign or launch dates'],
  },
};
