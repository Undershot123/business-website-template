import { site } from '../config/site';

// Legal policy content, surfaced from the footer as popup modals (no routes).
// Copy lives here — not inlined in the template — per the parameterization
// standard shared with about.ts. Business facts (name, email, phone) are read
// from site.ts so they never drift.
//
// Sample text for the blueprint: plain-language policies written around how
// this site handles data (no cookies, no analytics, a mailto form). It is NOT
// attorney-reviewed. A real business has its own policies reviewed before
// launch, and revisits the Privacy Policy's form-delivery section if the
// contact form is switched from mailto to Web3Forms (see
// site.contact.form.mode).

/** Single effective/last-updated date shown at the foot of every policy. */
export const legalEffectiveDate = 'January 2026 (sample text)';

export interface LegalSection {
  heading: string;
  body: string[];
}

export interface LegalPolicy {
  /** URL-free identifier; used for the dialog id and trigger hook. */
  slug: 'privacy' | 'terms' | 'disclaimer' | 'cookies';
  /** Footer link text. */
  label: string;
  /** Dialog heading. */
  title: string;
  sections: LegalSection[];
}

/** Order here is the order the links appear in the footer. */
export const policies: LegalPolicy[] = [
  {
    slug: 'privacy',
    label: 'Privacy Policy',
    title: 'Privacy Policy',
    sections: [
      {
        heading: 'Overview',
        body: [
          `This Privacy Policy explains how ${site.name} (“we,” “us,” or “the Firm”) handles information collected through this website. We keep data collection to the minimum needed to respond to you, and we do not sell your information.`,
        ],
      },
      {
        heading: 'Information we collect',
        body: [
          'The only information this website collects is what you choose to send us through the contact form: your name, email address, an optional phone number, and your message. We do not use analytics, advertising trackers, or cookies to collect information about your visit.',
        ],
      },
      {
        heading: 'How the contact form is delivered',
        body: [
          'Today, submitting the contact form opens a pre-filled message in your own email application, which you then send directly to us — your details are not routed through any third party in the process.',
          'If we later enable in-page submission, the form’s contents are transmitted through a reputable third-party form-delivery provider for the sole purpose of reaching our inbox; this notice will be updated to name that provider before the change takes effect.',
        ],
      },
      {
        heading: 'How we use your information',
        body: [
          'We use the information you submit only to respond to your inquiry, provide the information or services you request, and follow up about a potential engagement. We do not sell, rent, or share it for others’ marketing.',
        ],
      },
      {
        heading: 'Retention',
        body: [
          'We keep inquiry information only as long as needed to respond to you and to meet any recordkeeping or legal obligations, after which it is deleted or archived.',
        ],
      },
      {
        heading: 'Your choices',
        body: [
          `You can contact us instead of using the form by emailing ${site.contact.email} or calling ${site.contact.phone}. To ask what information we hold about you, or to request its correction or deletion, email us at ${site.contact.email}.`,
        ],
      },
      {
        heading: 'Children’s privacy',
        body: [
          'This website is intended for a general business audience and is not directed to children. We do not knowingly collect information from children.',
        ],
      },
      {
        heading: 'Changes and contact',
        body: [
          `We may update this Privacy Policy from time to time; the effective date below reflects the latest version. Questions? Email ${site.contact.email}.`,
        ],
      },
    ],
  },
  {
    slug: 'terms',
    label: 'Terms of Use',
    title: 'Terms of Use',
    sections: [
      {
        heading: 'Acceptance of these terms',
        body: [
          'By accessing or using this website, you agree to these Terms of Use. If you do not agree, please do not use the site.',
        ],
      },
      {
        heading: 'Use of the site',
        body: [
          'This website is provided for general informational purposes. You agree to use it lawfully and not to misuse it, interfere with its operation, or attempt to access it in any unauthorized way.',
        ],
      },
      {
        heading: 'Intellectual property',
        body: [
          `The content on this site — text, graphics, logos, and design — is owned by ${site.name} or its licensors and is protected by applicable law. You may not copy, reproduce, or redistribute it without our permission, except for personal, non-commercial reference.`,
        ],
      },
      {
        heading: 'No warranty',
        body: [
          'The site and its content are provided “as is” and “as available,” without warranties of any kind, whether express or implied. We do not warrant that the site will be uninterrupted, error-free, or free of harmful components.',
        ],
      },
      {
        heading: 'Limitation of liability',
        body: [
          `To the fullest extent permitted by law, ${site.name} is not liable for any indirect, incidental, or consequential damages arising from your use of, or inability to use, this website.`,
        ],
      },
      {
        heading: 'External links',
        body: [
          'This site may link to third-party websites, such as our social media profiles. We are not responsible for the content or practices of those sites, and a link does not imply our endorsement.',
        ],
      },
      {
        heading: 'Governing law',
        body: [
          'These terms are governed by the laws of the jurisdiction where the firm is registered, without regard to its conflict-of-laws rules.',
        ],
      },
      {
        heading: 'Changes and contact',
        body: [
          `We may revise these terms from time to time; continued use of the site means you accept the current version. Questions? Email ${site.contact.email}.`,
        ],
      },
    ],
  },
  {
    slug: 'disclaimer',
    label: 'Disclaimer',
    title: 'Disclaimer',
    sections: [
      {
        heading: 'General information only',
        body: [
          `The information on this website is provided by ${site.name} for general informational purposes only. It is not, and should not be relied upon as, accounting, tax, financial, legal, or other professional advice for your specific situation.`,
        ],
      },
      {
        heading: 'No professional relationship',
        body: [
          'Using this website, submitting the contact form, or otherwise communicating with us does not, by itself, create a client, advisory, or other professional relationship. Such a relationship is formed only through a signed engagement agreement.',
        ],
      },
      {
        heading: 'Consult a professional',
        body: [
          'Every situation is different. Before acting on anything you read here, consult a qualified professional who can review your specific facts and circumstances.',
        ],
      },
      {
        heading: 'No guarantees',
        body: [
          'Any examples of results, credentials, or experience described on this site are provided for illustration and do not guarantee any particular outcome for your matter.',
        ],
      },
      {
        heading: 'Getting started',
        body: [
          `To discuss becoming a client, email ${site.contact.email} or call ${site.contact.phone} to begin a formal engagement.`,
        ],
      },
    ],
  },
  {
    slug: 'cookies',
    label: 'Cookie Notice',
    title: 'Cookie Notice',
    sections: [
      {
        heading: 'This site does not use cookies',
        body: [
          'This website does not set cookies. We do not use analytics, advertising, or tracking cookies, and we do not build a profile of your visit.',
        ],
      },
      {
        heading: 'No third-party trackers',
        body: [
          'The site loads no third-party analytics, advertising, or social-tracking scripts, and it uses your device’s built-in fonts rather than externally hosted ones — so no cookies are set on our behalf as you browse.',
        ],
      },
      {
        heading: 'If this changes',
        body: [
          'If we add any feature in the future that uses cookies or similar technologies, we will update this notice — and, where required, ask for your consent — before doing so.',
        ],
      },
    ],
  },
];
