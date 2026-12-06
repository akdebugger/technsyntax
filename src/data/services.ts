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
    startingFrom: string; // [DECIDE] Confirm pricing if using option (a)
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
      'A focused discovery call and written action plan showing what to automate first, with estimated hours saved and payback.',
    audience: 'Founders, agency owners, and small business operators unsure where AI saves real money first.',
    problem:
      'Teams waste months trying random AI tools without knowing which manual bottlenecks actually drain staff hours or lose leads.',
    deliverables: [
      '45-minute workflow and bottleneck review call',
      'Written roadmap ranking your top 3–5 automation opportunities by ROI',
      'Estimated hours saved, tool stack options, and fixed build quote',
      'Data privacy and human-approval checklist for each workflow',
    ],
    timeline: '5–7 business days',
    pricing: {
      startingFrom: 'Starting from $490 [DECIDE]',
      quoteLabel: 'Request a quote',
    },
    image: {
      webp: '/images/services/service-audit.webp',
      jpg: '/images/services/service-audit.jpg',
      alt: 'Abstract dark navy blueprint prism scanning connected workflow nodes to highlight automation priorities',
      caption: 'Pinpoints the highest-payback workflows before you write a line of code.',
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
    audience: 'Small businesses, startups, and agencies losing hours to copy-paste admin work and slow lead follow-up.',
    problem:
      'Leads go cold waiting for manual replies, invoices slip through cracks, and weekly reports take hours of spreadsheet cleanup.',
    deliverables: [
      'End-to-end automated workflows connecting your email, CRM, forms, sheets, and billing tools',
      'Human-in-the-loop approval alerts for sensitive actions or high-value quotes',
      'Error handling, retry alerts, and clear run logs',
      'Walkthrough video and handoff documentation so your team stays in control',
    ],
    timeline: '1–3 weeks',
    pricing: {
      startingFrom: 'Starting from $1,200 [DECIDE]',
      quoteLabel: 'Request a quote',
    },
    image: {
      webp: '/images/services/service-workflow.webp',
      jpg: '/images/services/service-workflow.jpg',
      alt: 'Abstract synchronized geometric gears and glowing blue data packets moving cleanly through a checkpoint gate',
      caption: 'Replies to new leads in under a minute and keeps your CRM up to date.',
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
      'Generic chat tools do not know your pricing, policies, or customer history—and cannot update your database or booking calendar.',
    deliverables: [
      'Custom AI agent or web app connected securely to your documents, knowledge base, and APIs',
      'Role-based access, source citations, and guardrails against made-up answers',
      'Live integration with your CRM, helpdesk, Slack/Teams, or WhatsApp',
      'Full source code, prompt library, and ownership transfer',
    ],
    timeline: '2–5 weeks',
    pricing: {
      startingFrom: 'Starting from $2,500 [DECIDE]',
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
      'Role-split agent architecture (intake, planner, tool executor, reviewer)',
      'Structured handoffs, audit trails, and Slack/email/UI approval gates',
      'Fallback rules and cost caps so runs stay predictable',
      'Live demo milestones every week until production launch',
    ],
    timeline: '4–8 weeks',
    pricing: {
      startingFrom: 'Starting from $4,500 [DECIDE]',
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
      'Proactive monitoring, fast bug fixes, prompt tuning, and steady monthly workflow additions as your business grows.',
    audience: 'Teams running live AI automations who want reliability without hiring a full-time AI engineer.',
    problem:
      'APIs change, models update, and new team needs pop up every month—without maintenance, yesterday’s automation quietly breaks.',
    deliverables: [
      '24/7 error alerts and workflow health monitoring',
      'Priority fixes when connected apps or AI models update',
      'Monthly bucket of build hours for new automations and improvements',
      'Monthly summary report of runs, time saved, and token costs',
    ],
    timeline: 'Monthly rolling retainer',
    pricing: {
      startingFrom: 'Starting from $850 / month [DECIDE]',
      quoteLabel: 'Request a quote',
    },
    image: {
      webp: '/images/services/service-care.webp',
      jpg: '/images/services/service-care.jpg',
      alt: 'Protective translucent shield and steady cyan pulse wave monitoring an active automation core',
      caption: 'Keeps your live workflows healthy, accurate, and improving every month.',
      width: 960,
      height: 720,
    },
    ctaLabel: 'Discuss monthly care',
  },
  {
    slug: 'training-and-workshops',
    title: 'Training and Workshops',
    shortSummary:
      'Practical live sessions for your team—plus upcoming self-paced recorded courses—focused on everyday business wins.',
    audience: 'Small business teams, startup operators, and agency staff who want practical AI habits without tech jargon.',
    problem:
      'Buying AI seats does nothing if half the team is unsure how to use them safely or consistently in daily work.',
    deliverables: [
      'Live remote workshop tailored to your team’s real workflows',
      'Prompt playbooks, SOP templates, and safety rules your staff can reuse immediately',
      'Q&A clinic on team-specific tasks (sales, ops, reporting, support)',
      'Session recording and checklist for onboarding future hires',
    ],
    timeline: 'Half-day to 2-week team sprint',
    pricing: {
      startingFrom: 'Starting from $750 / session [DECIDE]',
      quoteLabel: 'Request a quote',
    },
    image: {
      webp: '/images/services/service-training.webp',
      jpg: '/images/services/service-training.jpg',
      alt: 'Glowing layered holographic knowledge cards radiating cyan light beams from a presentation stage',
      caption: 'Equips your whole team to use AI safely and save hours every week.',
      width: 960,
      height: 720,
    },
    ctaLabel: 'Book a team workshop',
  },
];

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Free Call',
    summary: 'A 20-minute chat about where your team loses time or leads—no sales pressure.',
    image: '/images/process/process-audit.webp',
    fallback: '/images/process/process-audit.jpg',
    alt: 'Diagnostic scanner illuminating workflow priorities',
  },
  {
    step: '02',
    title: 'AI Audit',
    summary: 'We map your tools and deliver a clear roadmap showing what to automate first.',
    image: '/images/process/process-audit.webp',
    fallback: '/images/process/process-audit.jpg',
    alt: 'Diagnostic blueprint grid analyzing business processes',
  },
  {
    step: '03',
    title: 'Proposal & Advance',
    summary: 'You get a fixed scope, timeline, and clear milestone payment before build starts.',
    image: '/images/process/process-build.webp',
    fallback: '/images/process/process-build.jpg',
    alt: 'Modular system blocks snapping together cleanly',
  },
  {
    step: '04',
    title: 'Build with Weekly Demos',
    summary: 'We build in clean increments and show working progress on video calls every week.',
    image: '/images/process/process-build.webp',
    fallback: '/images/process/process-build.jpg',
    alt: 'Glowing circuit traces connecting modular automation blocks',
  },
  {
    step: '05',
    title: 'Testing & Launch',
    summary: 'We test edge cases, set up approval alerts, train your team, and go live.',
    image: '/images/process/process-launch.webp',
    fallback: '/images/process/process-launch.jpg',
    alt: 'Activation switch and upward cyan pulse waveform representing launch',
  },
  {
    step: '06',
    title: 'Support & Ownership',
    summary: 'You own your data and the final system—plus optional Ongoing AI Care if you want us on call.',
    image: '/images/process/process-support.webp',
    fallback: '/images/process/process-support.jpg',
    alt: 'Protective orbital ring monitoring a live automation core',
  },
];
