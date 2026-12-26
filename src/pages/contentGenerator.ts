/**
 * Sentences built from the data files for the community pages.
 *
 * HARD RULE: state only what the data files hold. No templated opinions, no
 * buyer profiles, and no price for a neighborhood or ZIP code, because this
 * project has no source for one. City and county prices come from
 * marketPrices.json, which holds Redfin's three-month medians, collected
 * automatically. Name the source and never call them "verified".
 */

import type { County, City, SchoolDistrict } from '../data/types';
import { formatNumber } from '../data/lookups';
import { FEW_SALES, getCountyMarket, getCityMarket, formatPriceFull, formatReportMonth } from '../data/marketData';

interface Faq { question: string; answer: string }
interface Market { medianHomePrice: number; pricePerSqFt: number | null; avgDaysOnMarket: number | null; yearOverYearChange?: string | null; homesSold?: number | null; asOf?: string }

export function list(items: string[]): string {
  if (items.length < 2) return items[0] ?? '';
  return items.slice(0, -1).join(', ') + ' and ' + items[items.length - 1];
}

/** "2.4% lower than a year earlier", or nothing when the change is unknown */
export function yearChange(market: Pick<Market, 'yearOverYearChange'>): string {
  const change = Number.parseFloat((market.yearOverYearChange ?? '').replace('%', ''));
  if (Number.isNaN(change)) return '';
  return change === 0 ? 'unchanged from a year earlier' : Math.abs(change) + '% ' + (change > 0 ? 'higher' : 'lower') + ' than a year earlier';
}

/** What the figures say about one place, as a paragraph. */
export function marketSentences(place: string, market: Market): string {
  const change = yearChange(market);
  const sentences = [
    'The median home price in ' + place + (market.asOf ? ' over the three months to ' + formatReportMonth(market.asOf) : '') + ' was ' + formatPriceFull(market.medianHomePrice) + (change ? ', ' + change : '') + ', according to Redfin.',
  ];
  const { pricePerSqFt, avgDaysOnMarket, homesSold } = market;
  if (pricePerSqFt && avgDaysOnMarket) sentences.push('Homes sold for about $' + pricePerSqFt + ' a square foot and took a median of ' + avgDaysOnMarket + ' days to do it.');
  else if (pricePerSqFt) sentences.push('That works out to about $' + pricePerSqFt + ' a square foot.');
  else if (avgDaysOnMarket) sentences.push('Homes took a median of ' + avgDaysOnMarket + ' days to sell.');
  if (homesSold && homesSold < FEW_SALES) sentences.push('Only ' + homesSold + ' homes sold in that time, so a single expensive house can move the figure a long way.');
  return sentences.join(' ');
}

/** "about 12% above the Maricopa County median of $479,000" */
export function againstCounty(city: City, county: County): string {
  const market = getCityMarket(city.slug);
  const countyMarket = getCountyMarket(county.slug);
  if (!market || !countyMarket) return '';
  const diff = Math.round((market.medianHomePrice / countyMarket.medianHomePrice - 1) * 100);
  const benchmark = 'the ' + county.name + ' median of ' + formatPriceFull(countyMarket.medianHomePrice);
  return diff === 0 ? 'about the same as ' + benchmark : 'about ' + Math.abs(diff) + '% ' + (diff > 0 ? 'above ' : 'below ') + benchmark;
}

export function generateCityMarketAnalysis(city: City, county: County): string[] {
  const market = getCityMarket(city.slug);
  if (!market) return ['We do not have a sourced median price for ' + city.name + ' yet.'];
  const comparison = againstCounty(city, county);
  return [marketSentences(city.name, market), ...(comparison ? ['That is ' + comparison + '.'] : [])];
}

export function generateCityFaqs(city: City, districts: SchoolDistrict[]): Faq[] {
  const market = getCityMarket(city.slug);
  const faqs: Faq[] = [];
  if (market) faqs.push({ question: 'What is the median home price in ' + city.name + '?', answer: marketSentences(city.name, { ...market, pricePerSqFt: null, avgDaysOnMarket: null }) });
  if (market?.avgDaysOnMarket) faqs.push({ question: 'How long do homes take to sell in ' + city.name + '?', answer: 'The median was ' + market.avgDaysOnMarket + ' days on the market' + (market.asOf ? ' over the three months to ' + formatReportMonth(market.asOf) : '') + ', according to Redfin.' });
  if (districts.length + city.otherDistricts.length > 0) faqs.push({ question: 'What school districts serve ' + city.name + '?', answer: list([...districts.map((d) => d.name), ...city.otherDistricts]) + '. Boundaries change, so confirm the assigned school for an address with the district.' });
  return faqs;
}

const DOWNTOWNS = [
  { name: 'downtown Phoenix', lat: 33.4484, lng: -112.074 },
  { name: 'downtown Tucson', lat: 32.2217, lng: -110.9698 },
];
const COMPASS = ['north', 'northeast', 'east', 'southeast', 'south', 'southwest', 'west', 'northwest'];

/** Distance and direction from the nearer of the two downtowns, in a straight line. */
export function whereFrom(lat: number, lng: number): string {
  const [nearest] = DOWNTOWNS.map((town) => {
    const north = (lat - town.lat) * 69.0;
    const east = (lng - town.lng) * 69.17 * Math.cos((lat * Math.PI) / 180);
    return { name: town.name, miles: Math.hypot(north, east), angle: (Math.atan2(east, north) * 180) / Math.PI };
  }).sort((a, b) => a.miles - b.miles);
  if (nearest.miles < 2) return 'close to ' + nearest.name;
  return 'about ' + Math.round(nearest.miles) + ' miles ' + COMPASS[Math.round(((nearest.angle + 360) % 360) / 45) % 8] + ' of ' + nearest.name;
}

export function residentsAndHomes(population: number, homes: number): string {
  return formatNumber(population) + ' people and ' + formatNumber(homes) + ' homes';
}