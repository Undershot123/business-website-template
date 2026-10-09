// Shared content/prop contracts. These interfaces are the "declared inputs"
// every component renders against — the compiler enforces them at build time,
// so a data-file typo fails the build instead of silently shipping.

/** A single pricing/scope tier within a service (e.g. "Starter Plan"). */
export interface PricingTierData {
  /** Display name of the tier, e.g. "Growth Plan". */
  name: string;
  /**
   * Price captured verbatim from the source Services & Pricing Menu, e.g.
   * "$650", "from $275", "$75". Optional: some tiers are quote-only.
   * NOTE: whether this renders publicly is controlled by PricingTier's
   * `showPrice` prop — the value lives here regardless so the data stays
   * source-accurate.
   */
  price?: string;
  /** Billing unit that qualifies the price, e.g. "mo", "yr", "employee". */
  unit?: string;
  /**
   * Plain-language scope of what the tier includes. Optional: some line items
   * in the source menu are just a name + price with no further scope text.
   */
  scope?: string;
  /** Optional caveat/footnote, e.g. "waived when bundled with Growth plan". */
  note?: string;
}

/** A group of related tiers within a service (e.g. Tax → "Individual & 1099"). */
export interface TierGroup {
  /** Optional heading for the group; omit for services with a single flat list. */
  label?: string;
  tiers: PricingTierData[];
  /** Optional footnote that applies to the whole group. */
  note?: string;
}

/** A top-level service offering rendered by ServiceCard and the Services page. */
export interface Service {
  /** URL-safe slug, matching the prototype's routing keys, e.g. "accounting". */
  id: string;
  /** Display title, e.g. "Accounting Services". */
  title: string;
  /** One-sentence summary used on cards and section intros. */
  blurb: string;
  /** One or more tier groups. Single-group services use one entry, no label. */
  groups: TierGroup[];
}

/** A primary navigation entry. */
export interface NavItem {
  label: string;
  href: string;
}
