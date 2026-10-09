import type { NavItem } from '../types';

// Single source of truth for business facts. No template anywhere should inline
// a name, phone number, email, region, or nav label — it reads from here.
// Changing the phone number is a one-line edit in this file.
//
// Every value below is made up: this is a blueprint, not a real firm's site.
// To use it for a real business, replace the values in this file and in
// src/data/.

export const site = {
  name: 'Example Bookkeeping Co. LLC',
  /** Shorter form for tight spaces (nav wordmark, page titles). */
  shortName: 'Example Bookkeeping Co.',
  /** Initials shown in the nav wordmark and the favicon. */
  monogram: 'EB',
  tagline: 'Clear numbers. Confident decisions.',
  /** Shown in the footer of every page, so no visitor takes the sample firm for a real one. */
  sampleNotice: 'Sample site: the firm, people, prices and policies shown here are made up.',

  contact: {
    /** 555-01xx numbers are reserved for fiction and never ring. */
    phone: '555.010.0142',
    /** E.164-style digits for tel: links. */
    phoneHref: '+15550100142',
    email: 'hello@example.com',

    /** Scheduling link for the "Book a Discovery Call" CTA. */
    bookingUrl: 'https://example.com/book',

    /**
     * Contact-form delivery. The site is static (no mail server), so the form is
     * delivered client-side. `mailto` opens the visitor's own email app pre-filled
     * to `email` — works with zero backend. To send in-page instead, flip `mode`
     * to `web3forms` and paste the access key; the form then POSTs to Web3Forms
     * and the message lands in the firm's inbox without leaving the page. No
     * other code changes needed — the handler branches on `mode`.
     */
    form: {
      mode: 'mailto' as 'mailto' | 'web3forms',
      /** Web3Forms access key tied to the email above. Public, not secret. */
      web3formsAccessKey: '',
      /** Subject line for delivered inquiries. */
      subject: 'New inquiry from the website',
    },
  },

  /**
   * Social profiles. A `url` of null marks a platform as a placeholder — the
   * icon renders but does not link, and is labeled "coming soon" (honest stub),
   * until a real handle is supplied. One linked profile is included so both
   * states are visible.
   */
  social: [
    {
      platform: 'instagram',
      label: 'Instagram',
      url: 'https://example.com/social',
      handle: '@examplebookkeeping',
    },
    { platform: 'facebook', label: 'Facebook', url: null, handle: null },
    { platform: 'twitter', label: 'Twitter', url: null, handle: null },
  ] as const,

  /** Service areas, in display order. */
  regions: ['Region One', 'Region Two', 'Region Three'] as const,

  founder: {
    name: 'Jordan Example',
    role: 'Founder',
    /** Shown in place of a headshot until a real photo is supplied. */
    monogram: 'JE',
  },

  /**
   * Software the founder is certified in. Rendered as plain text chips — NOT
   * the vendors' official certification badges (those are issued per-credential
   * through each vendor's portal and must be sourced separately).
   */
  certifications: [
    'Accounting Platform A',
    'CRM Platform B',
    'ERP Platform C',
    'Bookkeeping Platform D',
  ] as const,

  /** SEO / social-sharing defaults. */
  seo: {
    /** Default meta/OG description when a page doesn't supply its own. */
    defaultDescription:
      'Bookkeeping, tax, payroll, and planning for small businesses across Region One, Region Two, and Region Three. Clear numbers. Confident decisions.',
    /**
     * Static social-card image in /public (absolute URL built at render time),
     * or null when there is none. The blueprint ships without one: add a
     * 1200×630 image to /public and set its path here.
     */
    ogImagePath: null as string | null,
    /** Brand color for the browser UI / theme-color meta. Matches the chrome bar. */
    themeColor: '#1f2a44',
  },

  /** Primary nav. The Services entry carries a dropdown built from services data. */
  nav: [
    { label: 'Home', href: '/' },
    { label: 'Services', href: '/services' },
    { label: 'About', href: '/about' },
    { label: 'Contact', href: '/contact' },
  ] satisfies NavItem[],
} as const;

export type Site = typeof site;
