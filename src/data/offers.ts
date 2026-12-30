// Services, shared by the homepage (situation) and /consulting (everything).

export interface Offer {
  slug: string;
  title: string;
  /** The reader's situation, in their terms. Heads the service wherever it is listed. */
  situation: string;
  description: string;
  /** How much time it takes and how long it runs. */
  time: string;
  /** What the client has at the end. */
  outcome: string;
}

export const offers: Offer[] = [
  {
    slug: 'fractional-cto',
    title: 'Fractional CTO',
    situation: 'You need a senior technical leader, but not a full-time one yet',
    description:
      'I run your engineering team part-time: architecture, roadmap, hiring, and answering technical questions from investors and your biggest customers.',
    time: '1 to 2 days a week. Three months to start, then month to month.',
    outcome:
      "A roadmap you can show investors, a team that doesn't need you in every decision, and a plan for the full-time hire.",
  },
  {
    slug: 'ai-native-audit',
    title: 'AI-native engineering audit',
    situation: "Your engineers have AI tools, but the team isn't shipping much faster",
    description:
      'I look at how your team writes, tests, reviews and deploys code today, and where Cursor, Claude Code and agentic workflows would speed it up.',
    time: 'Two weeks, fixed scope. Help with the rollout is separate.',
    outcome:
      'A written list of what to change, ranked by effort and payoff.',
  },
  {
    slug: 'hiring',
    title: 'Hiring and engineer assessments',
    situation: "You're hiring engineers and aren't sure how to judge them",
    description:
      'I design how you interview and level engineers. Or I assess candidates and current engineers for you, using code review, live working sessions and a written rubric.',
    time: 'One to two weeks to design an interview loop. Assessments are priced per engineer.',
    outcome:
      'An interview loop, levels and scorecards your team can run without me, or a written assessment of each engineer.',
  },
  {
    slug: 'due-diligence',
    title: 'Technical due diligence',
    situation: "You're investing in or buying a software company",
    description:
      "I look at the company's code, architecture and team, and tell you what the technical risks are before you commit.",
    time: 'About one week from getting access.',
    outcome:
      'A written report, and a call to go through it.',
  },
  {
    slug: 'soc-2',
    title: 'SOC 2 readiness',
    situation: 'An enterprise customer is asking for SOC 2',
    description:
      'I find the gaps, build the controls into how your engineers already work, and stay through the audit. I took ManageXR through SOC 2 Type II and ISO 27001, and through the renewals each year.',
    time: 'A few hours a week through the audit, usually several months.',
    outcome:
      'Working controls, and the evidence your auditor will ask for.',
  },
];
