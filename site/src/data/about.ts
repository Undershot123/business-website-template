// About-page content. Copy lives here — not inlined in the template — so a
// change of wording never touches markup. Everything below is placeholder text
// for the template: it describes what each piece is for, not a real business.

export const about = {
  /** Page statement, used as the About H1. */
  lede: 'A one-line statement of what the business believes.',

  /** Opening paragraphs about the business. */
  intro: [
    'Placeholder paragraph. Say what the business is, where it works, and who it serves. Two or three sentences are enough: a visitor should know by the end whether they are in the right place.',
    'Placeholder paragraph. Say how working with the business begins, in plain words, and what a new customer can expect first.',
  ],

  /** How working together goes — an ordered sequence (numbering is meaningful). */
  steps: [
    {
      title: 'Step One',
      body: 'Placeholder: what happens first, in one sentence.',
    },
    {
      title: 'Step Two',
      body: 'Placeholder: what the customer receives next, in one sentence.',
    },
    {
      title: 'Step Three',
      body: 'Placeholder: how the relationship continues, in one sentence.',
    },
  ],

  /** Founder bio paragraphs (name/role live in site.founder). */
  founderBio: [
    'Placeholder biography. A first paragraph usually covers where the founder worked before, the kind of customers they served, and one or two results they are known for.',
    'A second paragraph covers qualifications and training. Keep it to facts the founder is happy to have checked.',
    'A closing paragraph says why the business exists and who it is for, in the founder’s own words.',
  ],

  /** Proof points. */
  stats: [
    { figure: '00+', label: 'Placeholder figure, described in a few words' },
    { figure: '000+', label: 'Placeholder figure, described in a few words' },
    { figure: '$0M', label: 'Placeholder figure, described in a few words' },
    { figure: 'Label', label: 'Placeholder credential, described in a few words' },
  ],
} as const;
