/**
 * Market data refresh.
 *
 * Reads one measure from one source for every county and city: the median sale
 * price of all home types over the latest three months, as stated on Redfin's
 * own "Housing Market" page for the whole place. It asks the Perplexity API to
 * find the page and quote its sentence, then checks the numbers against that
 * sentence before writing src/data/dynamic/marketPrices.json.
 *
 * Earlier versions let each place come from whichever website turned up that
 * week. In December 2026 Tempe went from $490,000 to $580,250 in seven days
 * because the source changed, not the market. Do not go back to mixed sources.
 *
 * POLICY:
 *  - Only redfin.com is searched. Zillow is never a source.
 *  - A figure that fails a check keeps the previous entry. It is never guessed.
 *  - This script only writes the data file. Review the diff before publishing.
 *
 * Usage:
 *   npm run market:refresh                 # everything
 *   npm run market:refresh -- --dry        # look and check, write nothing
 *   npm run market:refresh -- --only tempe,mesa
 *   npm run market:refresh -- --rebase     # skip the comparison with the previous figure
 *
 * Requires PERPLEXITY_API_KEY in .env.local (never a VITE_ variable).
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { CITIES } from '../src/data/cities';
import { COUNTIES } from '../src/data/counties';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT_FILE = path.join(ROOT, 'src/data/dynamic/marketPrices.json');
const ENV_FILE = path.join(ROOT, '.env.local');

if (fs.existsSync(ENV_FILE)) {
  for (const line of fs.readFileSync(ENV_FILE, 'utf8').split('\n')) {
    const m = line.match(/^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)\s*$/);
    if (m && !process.env[m[1]]) process.env[m[1]] = m[2].replace(/^["']|["']$/g, '');
  }
}

const API_KEY = process.env.PERPLEXITY_API_KEY;
const DRY = process.argv.includes('--dry');
const REBASE = process.argv.includes('--rebase');
const onlyArg = process.argv.indexOf('--only');
const ONLY = onlyArg === -1 ? null : new Set(process.argv[onlyArg + 1].split(','));

/** Below this many sales in three months, a yearly change is mostly noise. */
const FEW_SALES = 30;
/** A larger swing than this in a year says more about which homes sold than about prices. */
const MAX_YEAR_CHANGE = 15;
/** Search engines sometimes hold an old copy of a page */
const MAX_AGE_MONTHS = 5;

function monthsAgo(month: string): number {
  const now = new Date();
  return (now.getFullYear() - Number(month.slice(0, 4))) * 12 + now.getMonth() + 1 - Number(month.slice(5));
}

if (!API_KEY) {
  console.error('PERPLEXITY_API_KEY is not set. Add it to .env.local in the project root.');
  process.exit(1);
}

interface Page {
  found: boolean;
  medianSalePrice: number | null;
  yearOverYearPercent: number | null;
  medianDaysOnMarket: number | null;
  pricePerSqFt: number | null;
  homesSold: number | null;
  month: string | null;
  pageUrl: string | null;
  exactWords: string | null;
}

interface Entry {
  medianHomePrice: number;
  pricePerSqFt: number | null;
  avgDaysOnMarket: number | null;
  yearOverYearChange: string | null;
  homesSold: number | null;
  asOf: string;
  citations: string[];
  history?: Array<{ month: string; medianHomePrice: number }>;
}

const NUMBER = { type: ['number', 'null'] };
const TEXT = { type: ['string', 'null'] };
const SCHEMA = {
  type: 'object',
  properties: {
    found: { type: 'boolean' },
    medianSalePrice: NUMBER,
    yearOverYearPercent: NUMBER,
    medianDaysOnMarket: NUMBER,
    pricePerSqFt: NUMBER,
    homesSold: NUMBER,
    month: { ...TEXT, description: 'YYYY-MM, the latest month the figures cover' },
    pageUrl: TEXT,
    exactWords: { ...TEXT, description: 'The sentence on the page that states the median sale price and its change' },
  },
  required: ['found', 'medianSalePrice', 'yearOverYearPercent', 'medianDaysOnMarket', 'pricePerSqFt', 'homesSold', 'month', 'pageUrl', 'exactWords'],
};

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

async function readPage(place: string, kind: 'city' | 'county'): Promise<Page> {
  const res = await fetch('https://api.perplexity.ai/chat/completions', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${API_KEY}` },
    body: JSON.stringify({
      model: 'sonar-pro',
      temperature: 0,
      max_tokens: 700,
      search_domain_filter: ['redfin.com'],
      web_search_options: { search_context_size: 'high' },
      response_format: { type: 'json_schema', json_schema: { schema: SCHEMA } },
      messages: [
        { role: 'system', content: 'Report only what the Redfin housing market page itself states. Never estimate. If the page for the whole place is not among your sources, set found to false and every figure to null.' },
        { role: 'user', content: `Open the Redfin "Housing Market" page for the whole ${kind === 'county' ? 'county' : 'city or place'} of ${place}, Arizona (redfin.com/${kind}/.../AZ/.../housing-market), all home types. Report the latest median sale price, its year over year change, median days on market, median sale price per square foot, homes sold, and the month. Do not use a neighborhood page, ZIP code page, listing page or list prices.` },
      ],
    }),
  });
  if (!res.ok) throw new Error(`API ${res.status}`);
  const data = await res.json() as { choices: Array<{ message: { content: string } }> };
  return JSON.parse(data.choices[0]?.message?.content ?? '{}') as Page;
}

/** Reads "$451K" or "$4.4M" or "$459,667" */
function dollars(text: string): number | null {
  const m = /\$([\d,.]+)\s*([KM])?/i.exec(text);
  if (!m) return null;
  return Number(m[1].replace(/,/g, '')) * ({ K: 1e3, M: 1e6 }[(m[2] ?? '').toUpperCase()] ?? 1);
}

function problemsWith(place: string, kind: 'city' | 'county', p: Page, previous?: Entry): string[] {
  const problems: string[] = [];
  if (!p.found || !p.medianSalePrice) return ['page not found'];
  const words = p.exactWords ?? '';
  const quoted = dollars(words);
  if (!new RegExp(`redfin\\.com/${kind}/\\d+/AZ/[^/]+/housing-market`).test(p.pageUrl ?? '')) problems.push('not a citywide or countywide page');
  if (!words.includes(place)) problems.push('the quoted sentence does not name the place');
  // Redfin rounds to $451K or $4.4M in the sentence
  const rounding = quoted && quoted >= 1e6 ? 50_500 : 1_000;
  if (!quoted || Math.abs(quoted - p.medianSalePrice) > rounding) problems.push('price does not match the quoted sentence');
  if (p.yearOverYearPercent !== null && p.yearOverYearPercent !== 0) {
    const m = /\b(up|down)\s+([\d.]+)%/i.exec(words);
    const stated = m ? Number(m[2]) * (m[1].toLowerCase() === 'down' ? -1 : 1) : null;
    if (stated === null || Math.abs(stated - p.yearOverYearPercent) > 0.11) problems.push('change does not match the quoted sentence');
  }
  if (!/^\d{4}-\d{2}$/.test(p.month ?? '')) problems.push('no month');
  else if (monthsAgo(p.month!) > MAX_AGE_MONTHS) problems.push(`page copy is from ${p.month}`);
  else if (previous?.citations?.[0]?.includes('/housing-market') && p.month! < previous.asOf) problems.push(`older than the ${previous.asOf} figure we have`);
  if (!REBASE && previous && Math.abs(p.medianSalePrice / previous.medianHomePrice - 1) > 0.25 && (p.homesSold ?? 0) >= FEW_SALES) problems.push(`moved more than 25% from ${previous.medianHomePrice}`);
  return problems;
}

async function research(place: string, kind: 'city' | 'county', previous?: Entry): Promise<Entry | null> {
  let last = '';
  for (let attempt = 1; attempt <= 4; attempt++) {
    try {
      const p = await readPage(place, kind);
      const problems = problemsWith(place, kind, p, previous);
      if (problems.length === 0) {
        const change = p.yearOverYearPercent;
        const steady = change !== null && Math.abs(change) <= MAX_YEAR_CHANGE && (p.homesSold === null || p.homesSold >= FEW_SALES);
        const inRange = (n: number | null, low: number, high: number) => (n !== null && n >= low && n <= high ? Math.round(n) : null);
        return {
          medianHomePrice: Math.round(p.medianSalePrice!),
          pricePerSqFt: inRange(p.pricePerSqFt, 80, 1500),
          avgDaysOnMarket: inRange(p.medianDaysOnMarket, 3, 365),
          yearOverYearChange: steady ? `${change > 0 ? '+' : ''}${change}%` : null,
          homesSold: p.homesSold,
          asOf: p.month!,
          citations: [p.pageUrl!],
        };
      }
      last = problems.join('; ');
    } catch (err) {
      last = err instanceof Error ? err.message : String(err);
    }
    await wait(4000 * attempt);
  }
  console.warn(`  KEPT PREVIOUS ${place}: ${last}`);
  return null;
}

async function main() {
  const previous = JSON.parse(fs.readFileSync(OUT_FILE, 'utf8')) as { method?: string; counties: Record<string, Entry>; cities: Record<string, Entry> };
  const counties: Record<string, Entry> = { ...previous.counties };
  const cities: Record<string, Entry> = { ...previous.cities };
  const kept: string[] = [];

  const jobs = [
    ...COUNTIES.map((c) => ({ slug: c.slug, place: c.name.replace(/ County$/, '') + ' County', kind: 'county' as const, into: counties })),
    ...CITIES.map((c) => ({ slug: c.slug, place: c.name, kind: 'city' as const, into: cities })),
  ].filter((job) => !ONLY || ONLY.has(job.slug));
  const total = jobs.length;

  await Promise.all([0, 1].map(async () => {
    for (let job = jobs.shift(); job; job = jobs.shift()) {
      const before = job.into[job.slug];
      const entry = await research(job.place, job.kind, before);
      if (!entry) { kept.push(job.slug); continue; }
      if (job.kind === 'county') {
        // The trend line only ever holds figures from this one source
        const past = (before?.citations?.[0]?.includes('/housing-market') ? before.history : undefined) ?? [];
        entry.history = [...past.filter((h) => h.month !== entry.asOf), { month: entry.asOf, medianHomePrice: entry.medianHomePrice }]
          .sort((a, b) => a.month.localeCompare(b.month)).slice(-24);
      }
      console.log(`${job.slug}: ${before?.medianHomePrice ?? 'none'} -> ${entry.medianHomePrice} (${entry.yearOverYearChange ?? 'no change given'}, ${entry.homesSold ?? '?'} sales, ${entry.asOf})`);
      job.into[job.slug] = entry;
    }
  }));

  console.log(`\nUpdated ${total - kept.length} of ${total}.${kept.length ? ' Kept previous: ' + kept.join(', ') : ''}`);
  if (DRY) return;
  fs.writeFileSync(OUT_FILE, JSON.stringify({
    lastUpdated: new Date().toISOString().slice(0, 10),
    method: 'Median sale price, all home types, latest three months, from the Redfin housing market page for each place (scripts/market-refresh.ts).',
    sourceNames: ['redfin.com'],
    counties,
    cities,
  }, null, 2) + '\n');
  console.log('Wrote ' + OUT_FILE);
}

main().catch((err) => { console.error(err); process.exit(1); });