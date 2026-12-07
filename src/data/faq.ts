export interface FaqItem {
  category: 'Services & Process' | 'Pricing & Ownership' | 'Security & Data';
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    category: 'Services & Process',
    question: 'How do we start a project conversation?',
    answer:
      'Share the process you want to improve, the tools involved, and the outcome you have in mind. The team can review the details and discuss a possible next step.',
  },
  {
    category: 'Services & Process',
    question: 'Do we need an internal technology team?',
    answer:
      'That depends on the project and the systems involved. Support, documentation, and handover needs can be discussed as part of the scope.',
  },
  {
    category: 'Services & Process',
    question: 'Can agencies and freelancers work with TechnSyntax?',
    answer:
      'TechnSyntax can discuss AI and digital delivery support for agency or freelancer projects. Roles, branding, and handover arrangements are agreed for each engagement.',
  },
  {
    category: 'Services & Process',
    question: 'How long does a project take?',
    answer:
      'Delivery timing depends on the requirements, connected systems, and review needs. A plan is discussed after the scope has been reviewed.',
  },
  {
    category: 'Pricing & Ownership',
    question: 'How are ownership and access handled?',
    answer:
      'Ownership, access, and handover details are documented in the project terms before work begins.',
  },
  {
    category: 'Pricing & Ownership',
    question: 'How is project pricing agreed?',
    answer:
      'Pricing depends on the requirements and systems involved. Investment and payment details are shared after scope review and agreed before work begins.',
  },
  {
    category: 'Pricing & Ownership',
    question: 'Are third-party tool costs included?',
    answer:
      'Third-party costs depend on the tools and services selected. Any relevant costs are discussed during project scoping.',
  },
  {
    category: 'Security & Data',
    question: 'How are AI workflow risks reviewed?',
    answer:
      'The design can use approved information, defined boundaries, human review, and escalation for sensitive or uncertain actions. AI systems can still make mistakes, so safeguards are considered for each use case.',
  },
  {
    category: 'Security & Data',
    question: 'What happens to messages sent through the website chatbot?',
    answer:
      'Chat messages are processed through the n8n website assistant. It asks for clear permission before sharing contact details and an enquiry with the TechnSyntax team. The browser stores a session ID for chat continuity. See our Privacy Policy for more information.',
  },
];
