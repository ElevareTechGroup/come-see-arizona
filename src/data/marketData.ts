/**
 * City and county market figures from marketPrices.json. Kept apart from the
 * place records so the home page can show prices without loading every city,
 * ZIP code and neighborhood.
 */

import marketPrices from './dynamic/marketPrices.json';

/** Redfin's median for all home types over the three months ending with asOf */
interface DynamicCityPrice {
  medianHomePrice: number;
  pricePerSqFt: number | null;
  avgDaysOnMarket: number | null;
  /** Left empty when few homes sold or the swing says more about which homes sold */
  yearOverYearChange?: string | null;
  homesSold?: number | null;
  asOf?: string;
  citations?: string[];
}

interface DynamicCountyPrice extends DynamicCityPrice {
  history?: Array<{ month: string; medianHomePrice: number }>;
}

const cityPrices = (marketPrices?.cities ?? {}) as Record<string, DynamicCityPrice>;
const countyPrices = (marketPrices?.counties ?? {}) as Record<string, DynamicCountyPrice>;

/** Under this many sales in three months, one expensive house can move the median */
export const FEW_SALES = 30;

const MONTH_NAMES = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

/** Exact dollar figure ("$461,457") for report pages, where precision is the point (site-wide formatPrice abbreviates to $461K). */
export function formatPriceFull(price: number): string {
  return `$${price.toLocaleString('en-US')}`;
}

/** "2026-07-05" or "2026-07" -> "July 2026". Falls back to the raw string. */
export function formatReportMonth(isoDate: string): string {
  const match = /^(\d{4})-(\d{2})/.exec(isoDate);
  if (!match) return isoDate;
  const month = MONTH_NAMES[Number(match[2]) - 1];
  return month ? `${month} ${match[1]}` : isoDate;
}

export function getMarketPricesLastUpdated(): string {
  return marketPrices?.lastUpdated ?? '';
}

// ── Market data accessors ──────────────────────────────────────
// Content generators must pull market metrics (price/sqft, days on market,
// YoY change, market type) ONLY from here. If an entity has no entry, the
// metric is unknown and must be omitted from copy — never approximated.

export function getCountyMarket(slug: string): DynamicCountyPrice | undefined {
  return countyPrices[slug];
}

export function getCityMarket(slug: string): DynamicCityPrice | undefined {
  return cityPrices[slug];
}

/** Every city with a verified market entry, keyed by slug. Drives the /housing-market report pages. */
export function getAllCityMarkets(): Record<string, DynamicCityPrice> {
  return cityPrices;
}

export type { DynamicCityPrice, DynamicCountyPrice };

/** Names of the public sources behind the current marketPrices.json (e.g. ["redfin.com", "realtor.com"]). */
export function getMarketSourceNames(): string[] {
  return ((marketPrices as { sourceNames?: string[] }).sourceNames ?? []);
}

/** Plain statement of where city and county prices come from. */
export function getMarketAttribution(): string {
  const updated = getMarketPricesLastUpdated();
  if (!updated) return '';
  const date = new Date(updated + 'T12:00:00Z').toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
  return 'Home prices are Redfin’s medians for all types of home over three months, collected automatically on ' + date + '. Treat them as approximate.';
}