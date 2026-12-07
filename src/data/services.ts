export interface ServiceItem {
  slug: string;
  title: string;
  badge?: string;
  shortSummary: string;
  audience: string;
  problem: string;
  deliverables: string[];
  timeline: string;
  pricing: {
    startingFrom: string;
    quoteLabel: string;
  };
  image: {
    webp: string;
    jpg: string;
    alt: string;
    caption: string;
    width: number;
    height: number;
  };
  ctaLabel: string;
}

export const SERVICES: ServiceItem[] = [
  {
    slug: 'ai-audit-and-roadmap',
    title: 'AI Audit and Roadmap',
    badge: 'Entry Offer',
    shortSummary:
      'A focused review of your workflows, tools, and goals, followed by a practical roadmap of options to explore.',
    audience: 'Founders, agency owners, and business operators deciding where AI may fit.',
    problem:
      'Teams often face a crowded field of AI tools without a clear way to decide which recurring tasks are worth reviewing first.',
    deliverables: [
      'A review of your process, current tools, and desired outcome',
      'A written roadmap of possible automation opportunities',
      'Options and scope for any next step, subject to technical review',
      'Privacy, approval, and human-review considerations',
    ],
    timeline: 'Agreed after scope review',
    pricing: {
      startingFrom: 'Discuss after scope review',
      quoteLabel: 'Request a quote',
    },
    image: {
      webp: '/images/services/service-audit.webp',
      jpg: '/images/services/service-audit.jpg',
      alt: 'Abstract dark navy blueprint prism scanning connected workflow nodes to highlight automation priorities',
      caption: 'A structured way to explore automation opportunities before building.',
      width: 960,
      height: 720,
    },
    ctaLabel: 'Book your AI Audit',
  },
  {
    slug: 'workflow-automation',
    title: 'Workflow Automation',
    shortSummary:
      'Email, CRM, reporting, invoicing, and support tasks that run automatically with human approval steps where needed.',
    audience: 'Teams looking to connect repeatable work across their existing tools.',
    problem:
      'Repeated handoffs between email, CRM, reporting, and other tools can create avoidable admin and missed steps.',
    deliverables: [
      'Workflow design around the systems you already use',
      'Human review for sensitive or high-impact actions',
      'Error handling and clear run visibility',
      'Handover notes so your team can understand the flow',
    ],
    timeline: 'Agreed after scope review',
    pricing: {
      startingFrom: 'Discuss after scope review',
      quoteLabel: 'Request a quote',
    },
    image: {
      webp: '/images/services/service-workflow.webp',
      jpg: '/images/services/service-workflow.jpg',
      alt: 'Abstract synchronized geometric gears and glowing blue data packets moving cleanly through a checkpoint gate',
      caption: 'Connect recurring tasks across your tools with clear review points.',
      width: 960,
      height: 720,
    },
    ctaLabel: 'Automate a workflow',
  },
  {
    slug: 'custom-ai-apps-and-agents',
    title: 'Custom AI Apps and Agents',
    shortSummary:
      'Purpose-built AI assistants and internal apps grounded in your own documents and connected to the software you already use.',
    audience: 'Startups, agencies, and growing service businesses that need tools tailored to their own SOPs and client data.',
    problem:
      'Generic chat tools may not reflect your internal guidance or fit the way your team works.',
    deliverables: [
      'An assistant or web app shaped around an approved knowledge source',
      'Clear boundaries for answers and escalation to a person',
      'Integration options reviewed against your existing systems',
      'Documentation and handover aligned to the agreed scope',
    ],
    timeline: 'Agreed after scope review',
    pricing: {
      startingFrom: 'Discuss after scope review',
      quoteLabel: 'Request a quote',
    },
    image: {
      webp: '/images/services/service-custom-apps.webp',
      jpg: '/images/services/service-custom-apps.jpg',
      alt: 'Modular translucent glass core linked by electric blue filaments to orbiting software connector cubes',
      caption: 'Built around your business rules and connected directly to your existing tools.',
      width: 960,
      height: 720,
    },
    ctaLabel: 'Scope a custom AI app',
  },
  {
    slug: 'multi-agent-systems',
    title: 'Multi-Agent Systems',
    shortSummary:
      'Specialized AI agents that research, draft, verify, and hand work to each other—with human sign-off before anything ships.',
    audience: 'Agencies delivering complex client operations and scaling teams running multi-step research, ops, or QA pipelines.',
    problem:
      'One overloaded prompt breaks on multi-step work like vendor checks, proposal drafting, onboarding, and compliance review.',
    deliverables: [
      'Role-based agent design for a multi-step process',
      'Structured handoffs and review gates where required',
      'Fallback and escalation paths considered during design',
      'Review checkpoints agreed before delivery begins',
    ],
    timeline: 'Agreed after scope review',
    pricing: {
      startingFrom: 'Discuss after scope review',
      quoteLabel: 'Request a quote',
    },
    image: {
      webp: '/images/services/service-multi-agent.webp',
      jpg: '/images/services/service-multi-agent.jpg',
      alt: 'Three glowing geometric agent cores passing cyan data packets in a relay through an approval ring',
      caption: 'Specialized agents divide complex work and pause for your team’s sign-off.',
      width: 960,
      height: 720,
    },
    ctaLabel: 'Design a multi-agent system',
  },
  {
    slug: 'ongoing-ai-care',
    title: 'Ongoing AI Care',
    badge: 'Monthly Retainer',
    shortSummary:
      'Ongoing help reviewing and maintaining AI workflows as your needs change.',
    audience: 'Teams running live AI automations who want reliability without hiring a full-time AI engineer.',
    problem:
      'APIs change, models update, and new team needs pop up every month—without maintenance, yesterday’s automation quietly breaks.',
    deliverables: [
      'Agreed workflow checks and support boundaries',
      'Review of changes to connected tools or AI services',
      'Scoped refinements and new workflow requests',
      'Clear notes on changes and open issues',
    ],
    timeline: 'Support scope agreed together',
    pricing: {
      startingFrom: 'Discuss after scope review',
      quoteLabel: 'Request a quote',
    },
    image: {
      webp: '/images/services/service-care.webp',
      jpg: '/images/services/service-care.jpg',
      alt: 'Protective translucent shield and steady cyan pulse wave monitoring an active automation core',
      caption: 'Ongoing review for teams with workflows already in use.',
      width: 960,
      height: 720,
    },
    ctaLabel: 'Discuss monthly care',
  },
  {
    slug: 'training-and-workshops',
    title: 'Training and Workshops',
    shortSummary:
      'Practical sessions to help teams understand AI tools and apply them thoughtfully to everyday work.',
    audience: 'Small business teams, startup operators, and agency staff who want practical AI habits without tech jargon.',
    problem:
      'Buying AI seats does nothing if half the team is unsure how to use them safely or consistently in daily work.',
    deliverables: [
      'A live remote session shaped around your team and its questions',
      'Practical guidance on prompts, workflows, and review practices',
      'Examples related to the tasks your team describes',
      'Follow-up material defined as part of the workshop scope',
    ],
    timeline: 'Format agreed for your team',
    pricing: {
      startingFrom: 'Discuss after scope review',
      quoteLabel: 'Request a quote',
    },
    image: {
      webp: '/images/services/service-training.webp',
      jpg: '/images/services/service-training.jpg',
      alt: 'Glowing layered holographic knowledge cards radiating cyan light beams from a presentation stage',
      caption: 'Practical guidance for teams exploring how to use AI at work.',
      width: 960,
      height: 720,
    },
    ctaLabel: 'Book a team workshop',
  },
  {
    slug: 'web-development',
    title: 'Web Development',
    shortSummary:
      'Responsive websites and web experiences planned around your audience, content, and business goals.',
    audience: 'Teams that need a clear, accessible web presence or a focused digital experience.',
    problem:
      'A website should make the next step clear, explain the offer well, and work smoothly across devices.',
    deliverables: [
      'Responsive page structure and visual direction',
      'Accessible, mobile-friendly components',
      'Search-friendly page titles, descriptions, and metadata',
      'A handover aligned to the agreed scope',
    ],
    timeline: 'Agreed after scope review',
    pricing: { startingFrom: 'Discuss after scope review', quoteLabel: 'Discuss scope' },
    image: {
      webp: '/images/services/service-custom-apps.webp',
      jpg: '/images/services/service-custom-apps.jpg',
      alt: 'Connected digital components arranged around a central web experience',
      caption: 'A responsive web experience shaped around your goals.',
      width: 960,
      height: 720,
    },
    ctaLabel: 'Discuss a website',
  },
  {
    slug: 'data-analytics-and-reporting',
    title: 'Data Analytics and Reporting',
    shortSummary:
      'Data preparation, ETL, dashboards, and reporting designed to make information easier to use.',
    audience: 'Teams that work across spreadsheets, databases, or reporting systems.',
    problem:
      'Disconnected data and repeated manual preparation can make everyday reporting harder to maintain.',
    deliverables: [
      'Review of data sources and reporting needs',
      'ETL and data preparation options',
      'Dashboard and reporting layouts for the intended audience',
      'Clear definitions for metrics and data refresh expectations',
    ],
    timeline: 'Agreed after scope review',
    pricing: { startingFrom: 'Discuss after scope review', quoteLabel: 'Discuss scope' },
    image: {
      webp: '/images/proof-dashboard.webp',
      jpg: '/images/proof-dashboard.jpg',
      alt: 'Illustrative analytics dashboard with colorful charts and workflow status cards',
      caption: 'A clear view of the information your team needs.',
      width: 1200,
      height: 675,
    },
    ctaLabel: 'Discuss an analytics need',
  },
  {
    slug: 'ui-ux-and-graphic-design',
    title: 'UI/UX and Graphic Design',
    shortSummary:
      'User interface, user experience, and graphic design support for clearer digital products and brand communication.',
    audience: 'Businesses and product teams improving a site, app, campaign, or customer journey.',
    problem:
      'When layouts, content, and visual language feel disconnected, visitors can struggle to understand what to do next.',
    deliverables: [
      'Review of the audience and experience goals',
      'Page or product interface concepts',
      'Visual assets and graphic direction within the agreed scope',
      'Design files and handoff notes as agreed',
    ],
    timeline: 'Agreed after scope review',
    pricing: { startingFrom: 'Discuss after scope review', quoteLabel: 'Discuss scope' },
    image: {
      webp: '/images/services/service-audit.webp',
      jpg: '/images/services/service-audit.jpg',
      alt: 'Colorful digital design elements arranged into a clear interface concept',
      caption: 'Design that helps a digital experience feel clear and cohesive.',
      width: 960,
      height: 720,
    },
    ctaLabel: 'Discuss a design project',
  },
];

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Share your workflow',
    summary: 'Tell us about the task, the tools involved, and the outcome you want.',
    image: '/images/process/process-audit.webp',
    fallback: '/images/process/process-audit.jpg',
    alt: 'Diagnostic scanner illuminating workflow priorities',
  },
  {
    step: '02',
    title: 'Review the opportunity',
    summary: 'We consider the current process, constraints, and where automation may fit.',
    image: '/images/process/process-audit.webp',
    fallback: '/images/process/process-audit.jpg',
    alt: 'Diagnostic blueprint grid analyzing business processes',
  },
  {
    step: '03',
    title: 'Agree on scope',
    summary: 'If there is a fit, we document the scope, assumptions, delivery plan, and costs.',
    image: '/images/process/process-build.webp',
    fallback: '/images/process/process-build.jpg',
    alt: 'Modular system blocks snapping together cleanly',
  },
  {
    step: '04',
    title: 'Build and review',
    summary: 'The system is developed with review points agreed at the start of the engagement.',
    image: '/images/process/process-build.webp',
    fallback: '/images/process/process-build.jpg',
    alt: 'Glowing circuit traces connecting modular automation blocks',
  },
  {
    step: '05',
    title: 'Testing & Launch',
    summary: 'The agreed workflows are reviewed, documented, and prepared for handover.',
    image: '/images/process/process-launch.webp',
    fallback: '/images/process/process-launch.jpg',
    alt: 'Activation switch and upward cyan pulse waveform representing launch',
  },
  {
    step: '06',
    title: 'Support & Ownership',
    summary: 'Ownership and any ongoing support are set out in the agreed project terms.',
    image: '/images/process/process-support.webp',
    fallback: '/images/process/process-support.jpg',
    alt: 'Protective orbital ring monitoring a live automation core',
  },
];
