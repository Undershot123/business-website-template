import type { Service } from '../types';
import { serviceOrder } from '../config/service-order.js';
import { sortByOrder } from '../utils/sort-by-order.js';

// Structured service + pricing data. This is the ONLY place service content
// lives: components render from it generically. Adding or editing a service is
// a data edit here — no template change.
//
// Everything below is placeholder data: the services, tiers and prices stand
// for nothing real. Between them they exercise every shape the components
// handle: one group or several, group labels, group notes, and tiers with and
// without a price, a unit or a scope line.
//
// Prices are stored even though the Services page renders scope-only by
// default (see PricingTier's `showPrice` prop), so revealing prices is a
// one-flag change.

const BLURB = 'Placeholder description of this service, in one or two sentences.';
const SCOPE = 'Placeholder: what this tier includes';

const allServices: Service[] = [
  {
    id: 'service-one',
    title: 'Service One',
    blurb: BLURB,
    groups: [
      {
        tiers: [
          { name: 'Tier A', price: '$100', unit: 'mo', scope: SCOPE },
          { name: 'Tier B', price: '$200', unit: 'mo', scope: SCOPE },
          { name: 'Tier C', price: 'from $300', unit: 'mo', scope: SCOPE },
          { name: 'Tier D', scope: 'Placeholder: a tier with no listed price, quoted on request' },
        ],
      },
    ],
  },
  {
    id: 'service-two',
    title: 'Service Two',
    blurb: BLURB,
    groups: [
      {
        label: 'Group One',
        tiers: [
          { name: 'Tier A', price: 'from $100', scope: SCOPE },
          { name: 'Tier B', price: 'from $200' },
        ],
      },
      {
        label: 'Group Two',
        tiers: [
          { name: 'Tier C', price: 'from $400' },
          { name: 'Tier D', price: 'from $600' },
        ],
      },
    ],
  },
  {
    id: 'service-three',
    title: 'Service Three',
    blurb: BLURB,
    groups: [
      {
        tiers: [
          { name: 'Tier A', price: '$50/mo + $5 per unit', scope: SCOPE },
          { name: 'Tier B', price: '$100/mo + $10 per unit', scope: SCOPE },
          { name: 'One-Time Setup', price: '$100', scope: 'Placeholder: a one-off fee and when it is waived' },
        ],
      },
    ],
  },
  {
    id: 'service-four',
    title: 'Service Four',
    blurb: BLURB,
    groups: [
      {
        label: 'Group One',
        note: 'Placeholder note: a line of context that applies to every tier in this group.',
        tiers: [
          { name: 'Tier A', price: '$500', unit: 'mo', scope: SCOPE },
          { name: 'Tier B', price: '$1,000', unit: 'mo', scope: SCOPE },
          { name: 'Hourly', price: '$100', unit: 'hr', scope: SCOPE },
        ],
      },
      {
        label: 'Group Two',
        tiers: [{ name: 'Single Session', price: '$200' }],
      },
    ],
  },
  {
    id: 'service-five',
    title: 'Service Five',
    blurb: BLURB,
    groups: [
      {
        label: 'Group One',
        note: 'Placeholder note: what every tier in this group also includes.',
        tiers: [
          { name: 'Tier A', price: '$250', unit: 'mo', scope: SCOPE },
          { name: 'Tier B', price: '$500', unit: 'mo', scope: SCOPE },
        ],
      },
      {
        label: 'Group Two',
        tiers: [{ name: 'Tier C', price: '$300', unit: 'yr', scope: SCOPE }],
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
