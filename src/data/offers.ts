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
      'Ongoing part-time technical leadership: architecture and roadmap decisions, running the engineering team, hiring, and being the technical voice with your investors and biggest customers.',
    time: '1 to 2 days a week. Three months to start, then month to month.',
    outcome:
      'A technical roadmap you can show investors, a team that ships without you in every decision, and a plan for the full-time hire.',
  },
  {
    slug: 'ai-native-audit',
    title: 'AI-native engineering audit',
    situation: "Your engineers have AI tools, but the team isn't shipping much faster",
    description:
      'I look at how your team builds today (tooling, workflow, code review, testing, deploys) and leave you with a plan for getting more out of Cursor, Claude Code and agentic workflows. If you want, I help you roll it out.',
    time: 'Two weeks, fixed scope. Rollout help is separate and optional.',
    outcome:
      'A written plan, ranked by effort and payoff, covering what to change in tooling, tests, review and deploys.',
  },
  {
    slug: 'hiring',
    title: 'Hiring and engineer assessments',
    situation: "You're hiring engineers and aren't sure how to judge them",
    description:
      'I design your engineering hiring loop and leveling, or run independent, evidence-based assessments of candidates and existing engineers through code review, live working sessions and a written rubric.',
    time: 'One to two weeks to design a loop. Assessments are priced per engineer.',
    outcome:
      'A hiring loop, levels and scorecards your team can run without me, or a written assessment with the evidence behind it.',
  },
  {
    slug: 'due-diligence',
    title: 'Technical due diligence',
    situation: "You're investing in or buying a software company",
    description:
      "For investors and acquirers: a fast, independent read on a company's codebase, architecture, team and technical risk.",
    time: 'About one week from getting access.',
    outcome:
      'A written report on code, architecture, team and risk, and a call to go through it.',
  },
  {
    slug: 'soc-2',
    title: 'SOC 2 readiness and engineering partnership',
    situation: 'An enterprise customer is asking for SOC 2',
    description:
      "I partner with your team to get there without slowing product work: gap assessment, building the controls into how engineering already works, and support through the audit. I've taken a company through SOC 2 Type II and ISO 27001 certification and annual re-certification.",
    time: 'A few hours a week through the audit, usually several months.',
    outcome:
      'Controls that live in how your engineers already work, and evidence your auditor can use.',
  },
];
