import type { Service } from '../types';
import { serviceOrder } from '../config/service-order.js';
import { sortByOrder } from '../utils/sort-by-order.js';

// Structured service + pricing data. This is the ONLY place service content
// lives: components render from it generically. Adding or editing a service is
// a data edit here — no template change.
//
// Everything below is sample data for the blueprint: the services, tier names
// and prices are made up, in round numbers. Between them they exercise every
// shape the components handle: one group or several, group labels, group
// notes, tiers with and without a price, a unit or a scope line.
//
// Prices are stored even though the Services page renders scope-only by
// default (see PricingTier's `showPrice` prop), so revealing prices is a
// one-flag change.

const allServices: Service[] = [
  {
    id: 'bookkeeping',
    title: 'Bookkeeping',
    blurb: 'Monthly bookkeeping that keeps your books accurate, reconciled, and ready for tax time.',
    groups: [
      {
        tiers: [
          {
            name: 'Basic',
            price: '$100',
            unit: 'mo',
            scope: 'Sample tier — reconciliation and two monthly statements',
          },
          {
            name: 'Standard',
            price: '$200',
            unit: 'mo',
            scope: 'Sample tier — adds receivables, payables, and a monthly review call',
          },
          {
            name: 'Premium',
            price: 'from $300',
            unit: 'mo',
            scope: 'Sample tier — management reporting and priority turnaround',
          },
          {
            name: 'Catch-Up',
            scope: 'Behind on your books? Catch-up work is quoted separately — ask us.',
          },
        ],
      },
    ],
  },
  {
    id: 'tax',
    title: 'Tax Preparation',
    blurb: 'Individual and business returns, prepared and filed on time.',
    groups: [
      {
        label: 'Individual',
        tiers: [
          { name: 'Simple Return', price: 'from $100', scope: 'Sample tier — one income source' },
          { name: 'Detailed Return', price: 'from $200' },
        ],
      },
      {
        label: 'Business',
        tiers: [
          { name: 'Small Business Return', price: 'from $400' },
          { name: 'Corporate Return', price: 'from $600' },
        ],
      },
    ],
  },
  {
    id: 'payroll',
    title: 'Payroll',
    blurb: 'Payroll run for you — payments, filings, and a portal for your team.',
    groups: [
      {
        tiers: [
          {
            name: 'Essentials',
            price: '$50/mo + $5 per employee',
            scope: 'Sample tier — payments, filings, employee portal',
          },
          {
            name: 'Full-Service',
            price: '$100/mo + $10 per employee',
            scope: 'Sample tier — adds year-end forms and benefits administration',
          },
          {
            name: 'One-Time Setup',
            price: '$100',
            scope: 'Waived when bundled with a Standard or Premium bookkeeping plan.',
          },
        ],
      },
    ],
  },
  {
    id: 'planning',
    title: 'Financial Planning',
    blurb: 'Planning and guidance for owners who want more from their numbers than a tax return.',
    groups: [
      {
        label: 'Monthly Retainers',
        note: 'Sample note: a line of context that applies to every tier in this group.',
        tiers: [
          {
            name: 'Planning Lite',
            price: '$500',
            unit: 'mo',
            scope: 'Sample tier — a monthly check-in and a short written summary',
          },
          {
            name: 'Planning Plus',
            price: '$1,000',
            unit: 'mo',
            scope: 'Sample tier — adds forecasting and process review',
          },
          {
            name: 'Hourly',
            price: '$100',
            unit: 'hr',
            scope: 'One-off projects outside a monthly retainer',
          },
        ],
      },
      {
        label: 'Individuals',
        tiers: [{ name: 'Planning Session', price: '$200' }],
      },
    ],
  },
  {
    id: 'packages',
    title: 'Packages',
    blurb: 'Prefer one predictable monthly fee? Packages combine services at a bundle rate.',
    groups: [
      {
        label: 'For Businesses',
        note: 'Sample note: what every package in this group also includes.',
        tiers: [
          {
            name: 'Starter Package',
            price: '$250',
            unit: 'mo',
            scope: 'Sample tier — bookkeeping and payroll for a small team',
          },
          {
            name: 'Growth Package',
            price: '$500',
            unit: 'mo',
            scope: 'Sample tier — bookkeeping, payroll, and Planning Lite',
          },
        ],
      },
      {
        label: 'For Individuals',
        tiers: [
          {
            name: 'Individual Package',
            price: '$300',
            unit: 'yr',
            scope: 'Sample tier — one return and one planning session',
          },
        ],
      },
    ],
  },
];

/** Services in display order: the saved order first, the rest as written above. */
export const services: Service[] = sortByOrder(allServices, serviceOrder, (s: Service) => s.id);

/** Convenience lookup for the Services nav dropdown and deep-links. */
export const serviceLinks = services.map((s) => ({
  id: s.id,
  title: s.title,
  href: `/services#${s.id}`,
}));
