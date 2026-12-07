export interface CaseStudyDemo {
  slug: string;
  isSampleDemo: true;
  title: string;
  audienceTag: string;
  context: string;
  workflow: string;
  designGoal: string;
  integrations: string[];
}

export const CASE_STUDY_DEMOS: CaseStudyDemo[] = [
  {
    slug: 'instant-lead-qualification-and-booking',
    isSampleDemo: true,
    title: 'Website enquiry assistant',
    audienceTag: 'Small business · Illustrative workflow',
    context:
      'A team receives recurring questions about its services and wants a clearer way to route project enquiries.',
    workflow:
      'A website assistant answers from approved business information, asks focused scoping questions, and offers a human handoff when needed. Contact details are shared only after the visitor agrees.',
    designGoal:
      'Make it easier to understand an enquiry and pass it to the right person with context.',
    integrations: ['Website chat', 'n8n', 'CRM or spreadsheet'],
  },
  {
    slug: 'agency-white-label-reporting-pipeline',
    isSampleDemo: true,
    title: 'Reporting and inbox triage',
    audienceTag: 'Agency operations · Illustrative workflow',
    context:
      'An agency brings together recurring updates from several systems and needs a consistent review step before sharing them.',
    workflow:
      'A workflow collects approved data, prepares a draft summary, and routes it to a team member for review before it is sent.',
    designGoal:
      'Give the team a repeatable reporting process while keeping people in control of client-facing updates.',
    integrations: ['Reporting sources', 'Email', 'Human review'],
  },
  {
    slug: 'startup-support-and-sop-multi-agent',
    isSampleDemo: true,
    title: 'Support triage with human escalation',
    audienceTag: 'Startup operations · Illustrative workflow',
    context:
      'A growing support queue may include routine questions alongside requests that need a person to make a decision.',
    workflow:
      'An assistant uses approved help content to draft a response and routes uncertain or sensitive cases to a team member.',
    designGoal:
      'Create a clear first pass for routine requests and a visible path for human review.',
    integrations: ['Help content', 'Support inbox', 'Human review'],
  },
];
