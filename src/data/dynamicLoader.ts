/**
 * Dynamic Data Merge Layer
 *
 * Overlays dynamic JSON data (updated by autonomous agents) onto the static
 * TypeScript data at build time. If a dynamic file is missing or malformed,
 * the static data is returned unchanged.
 */

import { COUNTIES, CITIES, NEIGHBORHOODS } from './seedingTable';
import type { County, City, Neighborhood } from './types';

import { getCityMarket, getCountyMarket } from './marketData';


// ── Merged getters ──────────────────────────────────────────────────────

export function getMergedCounty(slug: string): (County & { pricePerSqFt?: number; avgDaysOnMarket?: number; inventoryLevel?: string; marketTrend?: string; yearOverYearChange?: string }) | undefined {
  const county = COUNTIES.find(c => c.slug === slug);
  if (!county) return undefined;
  const dynamic = getCountyMarket(slug);
  if (!dynamic) return county;
  return {
    ...county,
    medianHomePrice: dynamic.medianHomePrice,
    pricePerSqFt: dynamic.pricePerSqFt ?? undefined,
    avgDaysOnMarket: dynamic.avgDaysOnMarket ?? undefined,
    inventoryLevel: dynamic.inventoryLevel,
    marketTrend: dynamic.marketTrend,
    yearOverYearChange: dynamic.yearOverYearChange ?? undefined,
  };
}

export function getMergedCity(slug: string): (City & { pricePerSqFt?: number; avgDaysOnMarket?: number; marketType?: string }) | undefined {
  const city = CITIES.find(c => c.slug === slug);
  if (!city) return undefined;
  const dynamic = getCityMarket(slug);
  if (!dynamic) return city;
  return {
    ...city,
    medianHomePrice: dynamic.medianHomePrice,
    pricePerSqFt: dynamic.pricePerSqFt ?? undefined,
    avgDaysOnMarket: dynamic.avgDaysOnMarket ?? undefined,
    marketType: dynamic.marketType,
  };
}

export function getMergedNeighborhood(slug: string): Neighborhood | undefined {
  return NEIGHBORHOODS.find(n => n.slug === slug);
}

export * from './marketData';
