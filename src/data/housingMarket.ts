/**
 * Assembles the /housing-market report pages from the reported market data.
 *
 * Every number on these pages comes from marketPrices.json (via
 * dynamicLoader) joined to the static city records for names and county
 * grouping. Nothing here computes new market statistics; missing fields
 * are omitted, never approximated.
 */

import { getAllCityMarkets, getCityMarket, getCountyMarket, getMarketPricesLastUpdated } from './dynamicLoader';
import type { DynamicCityPrice } from './dynamicLoader';
import { FEW_SALES, formatReportMonth } from './marketData';
import { getCity, getCounty } from './lookups';

export { formatPriceFull, formatReportMonth } from './marketData';

export interface MarketReportRow {
  slug: string;
  name: string;
  countySlug: string;
  countyName: string;
  market: DynamicCityPrice;
}

/** The report's display month, from the data file's lastUpdated stamp. */
export function getReportMonth(): string {
  return formatReportMonth(getMarketPricesLastUpdated());
}

/** All cities with a reported price, joined to their static records. */
export function getMarketReportRows(): MarketReportRow[] {
  const rows: MarketReportRow[] = [];
  for (const [slug, market] of Object.entries(getAllCityMarkets())) {
    const city = getCity(slug);
    if (!city) continue;
    const county = getCounty(city.countySlug);
    rows.push({
      slug,
      name: city.name,
      countySlug: city.countySlug,
      countyName: county?.name ?? city.countySlug,
      market,
    });
  }
  return rows.sort((a, b) => b.market.medianHomePrice - a.market.medianHomePrice);
}

/** Phoenix metro = Maricopa and Pinal county cities; Tucson metro = Pima. */
export function getMetroRows(metro: 'phoenix' | 'tucson'): MarketReportRow[] {
  const counties = metro === 'phoenix' ? ['maricopa', 'pinal'] : ['pima'];
  return getMarketReportRows().filter((r) => counties.includes(r.countySlug));
}

/** Rows with enough sales behind them to name as the highest or lowest */
export function withEnoughSales(rows: MarketReportRow[]): MarketReportRow[] {
  return rows.filter((r) => !r.market.homesSold || r.market.homesSold >= FEW_SALES);
}

export function getReportRow(slug: string): MarketReportRow | undefined {
  const market = getCityMarket(slug);
  if (!market) return undefined;
  const city = getCity(slug);
  if (!city) return undefined;
  const county = getCounty(city.countySlug);
  return {
    slug,
    name: city.name,
    countySlug: city.countySlug,
    countyName: county?.name ?? city.countySlug,
    market,
  };
}

/** Other report cities in the same county, for the nearby-markets section. */
export function getCountyPeers(slug: string): MarketReportRow[] {
  const row = getReportRow(slug);
  if (!row) return [];
  return getMarketReportRows().filter((r) => r.countySlug === row.countySlug && r.slug !== slug);
}

export { getCountyMarket };