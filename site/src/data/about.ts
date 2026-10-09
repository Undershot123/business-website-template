// About-page content. Copy lives here — not inlined in the template — so a
// change of wording never touches markup. Everything below is sample text for
// the blueprint: the firm, the founder, the figures and the credentials are
// made up.

export const about = {
  /** Page statement, used as the About H1. */
  lede: 'Numbers should tell you something you can act on.',

  /** Opening paragraphs about the firm. */
  intro: [
    'Example Advisory Group LLC is an accounting and advisory practice serving Region One, Region Two, and Region Three. The firm gives individuals, independent professionals, and small businesses one dependable point of contact for their books, taxes, payroll, and financial strategy — instead of a separate vendor for each piece.',
    'Every engagement starts the same way: a conversation about where the business stands today and where it should go next. The numbers follow from there.',
  ],

  /** How an engagement works — an ordered sequence (numbering is meaningful). */
  steps: [
    {
      title: 'Discovery Call',
      body: 'We talk through your business, your books, and where things stand.',
    },
    {
      title: 'Custom Plan & Quote',
      body: 'You get a scope and price built around your situation, not a flat package.',
    },
    {
      title: 'Ongoing Partnership',
      body: 'Regular reporting and one named contact — not a rotating team.',
    },
  ],

  /** Founder bio paragraphs (name/role live in site.founder). */
  founderBio: [
    'This is sample biography text. A first paragraph usually covers where the founder worked before starting the firm, the kind of clients they served, and one or two results they are known for.',
    'A second paragraph covers licences, degrees, and current study. Keep it to facts the founder is happy to have checked.',
    'A closing paragraph says why the firm exists and who it is for, in the founder’s own words.',
  ],

  /** Credential proof points. */
  stats: [
    { figure: '10+', label: 'Sample figure: years in practice' },
    { figure: '200+', label: 'Sample figure: clients served' },
    { figure: '$5M', label: 'Sample figure: a headline result' },
    { figure: 'Licensed', label: 'Sample credential, described in one line' },
  ],
} as const;
