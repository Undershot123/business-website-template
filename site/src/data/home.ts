// Home-page "Why us" value points. Sample copy for the blueprint; it follows
// the positioning in src/data/about.ts so the two pages never disagree.

export const home = {
  whyUsHeading: 'Big-firm rigor, without the big-firm overhead',
  whyUs: [
    {
      title: 'One firm, every number',
      body: 'Books, tax, payroll, and financial strategy under one dependable point of contact — instead of a separate vendor for each piece.',
    },
    {
      title: 'Scoped to you, not a package',
      body: 'Every engagement starts with a conversation, and the scope and price are built around your situation.',
    },
    {
      title: 'Experience you can check',
      body: 'A sample value point: say what the firm has done before and how a client can verify it.',
    },
    {
      title: 'One named contact',
      body: 'Regular reporting and a direct line to the person doing the work — not a rotating team.',
    },
  ],
} as const;
