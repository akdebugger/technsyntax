export interface FaqItem {
  category: 'Services & Process' | 'Pricing & Ownership' | 'Security & Data';
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    category: 'Services & Process',
    question: 'What happens on the free introductory call?',
    answer:
      'We spend 20 minutes walking through your current workflow bottlenecks—where leads slip, where staff copy-paste data, or where support slows down. You leave with honest advice on whether automation makes sense right now, with zero pressure to buy.',
  },
  {
    category: 'Services & Process',
    question: 'Do we need an internal tech team to run what you build?',
    answer:
      'No. We build around tools your team already understands, include plain-English documentation and walkthrough videos, and add simple alerts so you always know what ran and when human approval is needed.',
  },
  {
    category: 'Services & Process',
    question: 'Do you work white-label for agencies and freelancers?',
    answer:
      'Yes. Agencies and freelancers regularly partner with us to deliver AI audits, workflow automations, and custom AI agents for their own clients—either behind the scenes under NDA or as a joint delivery partner.',
  },
  {
    category: 'Services & Process',
    question: 'How long does a typical build take?',
    answer:
      'An AI Audit and Roadmap takes 5–7 business days. Most single Workflow Automations launch in 1–3 weeks. Custom AI Apps and Multi-Agent Systems typically take 2–8 weeks with weekly live demos.',
  },
  {
    category: 'Pricing & Ownership',
    question: 'Who owns the workflows, prompts, and data after launch?',
    answer:
      'You do. Once final payment is complete, you own your business data, custom prompts, workflow blueprints, and code. Nothing is locked behind a proprietary TechnSyntax platform.',
  },
  {
    category: 'Pricing & Ownership',
    question: 'How do payments work?',
    answer:
      'Projects start with a clearly scoped proposal and an advance payment to reserve build capacity, followed by milestone or completion payment tied to working demos. Ongoing AI Care runs as a simple monthly retainer with no long-term lock-in.',
  },
  {
    category: 'Pricing & Ownership',
    question: 'Are AI model or hosting costs included?',
    answer:
      'You pay third-party providers (such as OpenAI, Anthropic, or n8n Cloud) directly on your own accounts so you keep full control and pay wholesale API rates without markups. During the Audit, we estimate these monthly costs upfront.',
  },
  {
    category: 'Security & Data',
    question: 'How do you stop AI agents from sending wrong replies or making mistakes?',
    answer:
      'We ground responses in your approved documents, enforce strict instructions never to invent prices or promises, and place human approval gates before sensitive actions such as sending client invoices, issuing refunds, or publishing content.',
  },
  {
    category: 'Security & Data',
    question: 'Where is our data stored when using the website chatbot or automations?',
    answer:
      'Only the details you submit are stored in your designated CRM/sheet and n8n execution logs for lead follow-up, protected by webhook authentication, HTTPS, and minimal retention rules. See our Privacy Policy for details.',
  },
];
