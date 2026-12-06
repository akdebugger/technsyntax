export interface CaseStudyDemo {
  slug: string;
  isSampleDemo: true;
  title: string;
  audienceTag: string;
  problem: string;
  solution: string;
  sampleResult: string;
  toolsUsed: string[];
  timeline: string;
}

export const CASE_STUDY_DEMOS: CaseStudyDemo[] = [
  {
    slug: 'instant-lead-qualification-and-booking',
    isSampleDemo: true,
    title: '24/7 Website & WhatsApp Lead Qualifier',
    audienceTag: 'Small Business Demo · Sample data',
    problem:
      'Inbound inquiries after business hours waited 12+ hours for a reply, causing warm prospects to book with faster competitors.',
    solution:
      'Built an AI chat and inquiry workflow that answers service questions from approved company docs, captures budget and timeline, logs the lead in Google Sheets/CRM, emails the founder, and offers an instant calendar slot.',
    sampleResult: '[Sample data] Sub-60-second first response and automatic duplicate-free CRM logging. [Add real result]',
    toolsUsed: ['n8n', 'OpenAI / Claude API', 'Google Sheets', 'Cal.com', 'WhatsApp Alerts'],
    timeline: '2 weeks (demo blueprint)',
  },
  {
    slug: 'agency-white-label-reporting-pipeline',
    isSampleDemo: true,
    title: 'Weekly Client Reporting & Inbox Triage',
    audienceTag: 'Agency White-Label Demo · Sample data',
    problem:
      'Account managers spent every Monday morning pulling numbers from 4 platforms into spreadsheets and writing manual update emails.',
    solution:
      'Connected reporting exports into an automated n8n pipeline that summarizes wins and anomalies, drafts client-ready update emails, and pauses for a one-click account manager approval before sending.',
    sampleResult: '[Sample data] Cuts weekly Monday prep from hours of manual copy-paste to a 5-minute review. [Add real result]',
    toolsUsed: ['n8n', 'CRM & Sheet APIs', 'AI Summarizer', 'Slack Approval Gate', 'Gmail / SMTP'],
    timeline: '2–3 weeks (demo blueprint)',
  },
  {
    slug: 'startup-support-and-sop-multi-agent',
    isSampleDemo: true,
    title: 'Multi-Agent Support Triage & Escalation',
    audienceTag: 'Startup Ops Demo · Sample data',
    problem:
      'A lean founding team was pulled out of product work by repetitive "how-to" tickets, billing questions, and onboarding checks.',
    solution:
      'Deployed a two-stage agent setup: an intake agent drafts grounded answers from help docs with source links, while a review rule routes billing, refunds, or low-confidence cases straight to a human with full context.',
    sampleResult: '[Sample data] Keeps founders focused on complex requests while routine tickets get instant drafted replies. [Add real result]',
    toolsUsed: ['Multi-Agent Router', 'Knowledge Base Search', 'Helpdesk Webhook', 'Slack Escalation'],
    timeline: '3–4 weeks (demo blueprint)',
  },
];
