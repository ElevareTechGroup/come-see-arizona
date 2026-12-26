import { useMemo, useState, useSyncExternalStore } from 'react';
import type { CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import { CLIMATE, MONTHS, PLAN, PROPERTY_TAX, TOWNS, vehicleTax } from '../data/movingFacts';
import type { PlanStep } from '../data/movingFacts';
import type { Tool } from '../data/movingGuide';
import { FEW_SALES, formatPriceFull, getCityMarket } from '../data/marketData';
import { getCity } from '../data/lookups';

/** The working parts of the moving guide. Everything is worked out in the reader's browser. */

const COUNTY_NAMES: Record<string, string> = { maricopa: 'Maricopa County', pinal: 'Pinal County', pima: 'Pima County' };

const ROWS = TOWNS.map((town) => {
  const city = getCity(town.slug);
  const market = getCityMarket(town.slug);
  return { ...town, name: city?.name ?? town.slug, county: city?.countySlug ?? '', price: market?.medianHomePrice ?? null, few: Boolean(market?.homesSold && market.homesSold < FEW_SALES) };
});

type Sort = 'minutes' | 'price' | 'tax' | 'name';
const SORTS: [Sort, string][] = [['minutes', 'Shortest commute'], ['price', 'Lowest price'], ['tax', 'Lowest sales tax'], ['name', 'Name']];

function TownTable() {
  const [sort, setSort] = useState<Sort>('minutes');
  const [county, setCounty] = useState('');
  const rows = ROWS.filter((row) => !county || row.county === county).sort((a, b) =>
    sort === 'name' ? a.name.localeCompare(b.name)
      : sort === 'price' ? (a.price ?? Infinity) - (b.price ?? Infinity)
        : sort === 'tax' ? parseFloat(a.salesTax) - parseFloat(b.salesTax)
          : a.minutes - b.minutes);
  return (
    <div className="move-tool">
      <div className="move-controls">
        <div role="group" aria-label="Put first">
          <span>Put first</span>
          {SORTS.map(([key, label]) => <button type="button" key={key} aria-pressed={sort === key} onClick={() => setSort(key)}>{label}</button>)}
        </div>
        <div role="group" aria-label="Show">
          <span>Show</span>
          {[['', 'All three counties'], ...Object.entries(COUNTY_NAMES)].map(([key, label]) => <button type="button" key={key} aria-pressed={county === key} onClick={() => setCounty(key)}>{label}</button>)}
        </div>
      </div>
      <table className="trail-table place-table move-table">
        <caption>Towns compared by price, commute, tax and rail</caption>
        <thead>
          <tr>
            <th scope="col">Town</th>
            <th scope="col">Median price</th>
            <th scope="col">Average commute</th>
            <th scope="col">Work from home</th>
            <th scope="col">Sales tax</th>
            <th scope="col">Grocery tax</th>
            <th scope="col">Rail</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.slug}>
              <th scope="row"><Link to={'/explore/city/' + row.slug}>{row.name}</Link></th>
              <td data-label="Median price">{row.price ? formatPriceFull(row.price) + (row.few ? ', few sales' : '') : 'Not given'}</td>
              <td data-label="Average commute">{Math.round(row.minutes)} minutes</td>
              <td data-label="Work from home">{Math.round(row.fromHome)}%</td>
              <td data-label="Sales tax">{row.salesTax}</td>
              <td data-label="Grocery tax">{row.groceryTax}</td>
              <td data-label="Rail">{row.rail}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const dollars = (n: number) => '$' + Math.round(n).toLocaleString('en-US');

function NumberField({ label, value, onChange, unit, step = 1, max }: { label: string; value: number; onChange: (n: number) => void; unit: '$' | '%'; step?: number; max?: number }) {
  return (
    <label className="move-field">
      <span>{label}</span>
      <span className="move-input">
        {unit === '$' && <i aria-hidden="true">$</i>}
        <input
          type="number" inputMode="decimal" min={0} max={max} step={step}
          value={Number.isNaN(value) ? '' : value}
          onChange={(e) => onChange(e.target.value === '' ? NaN : Math.min(max ?? Infinity, Math.max(0, Number(e.target.value))))}
        />
        {unit === '%' && <i aria-hidden="true">%</i>}
      </span>
    </label>
  );
}

/** Monthly payment on a 30-year fixed loan */
function loanPayment(amount: number, yearlyRate: number): number {
  const r = yearlyRate / 1200;
  return r === 0 ? amount / 360 : (amount * r) / (1 - (1 + r) ** -360);
}

function HouseCost() {
  const priced = useMemo(() => ROWS.filter((row) => row.price).sort((a, b) => a.name.localeCompare(b.name)), []);
  const start = priced.find((row) => row.slug === 'mesa') ?? priced[0];
  const [slug, setSlug] = useState(start.slug);
  const [price, setPrice] = useState(start.price ?? 0);
  const [down, setDown] = useState(20);
  const [rate, setRate] = useState(6.5);
  const [insurance, setInsurance] = useState(1800);
  const [hoa, setHoa] = useState(0);
  const [bills, setBills] = useState(300);

  const town = priced.find((row) => row.slug === slug) ?? start;
  const share = PROPERTY_TAX[town.county] ?? 0;
  const n = (value: number) => (Number.isNaN(value) ? 0 : value);
  const parts: [string, number][] = [
    ['Loan', loanPayment(n(price) * (1 - n(down) / 100), n(rate))],
    ['Property tax', (n(price) * share) / 12],
    ['Insurance', n(insurance) / 12],
    ['HOA dues', n(hoa)],
    ['Power, water, trash', n(bills)],
  ];
  const total = parts.reduce((sum, [, value]) => sum + value, 0);
  const most = Math.max(...parts.map(([, value]) => value), 1);

  return (
    <div className="move-tool move-calc">
      <div className="move-fields">
        <label className="move-field">
          <span>Town</span>
          <select value={slug} onChange={(e) => {
            setSlug(e.target.value);
            setPrice(priced.find((row) => row.slug === e.target.value)?.price ?? price);
          }}>
            {priced.map((row) => <option value={row.slug} key={row.slug}>{row.name}</option>)}
          </select>
        </label>
        <NumberField label="Price of the home" unit="$" step={5000} value={price} onChange={setPrice} />
        <NumberField label="Down payment" unit="%" max={100} value={down} onChange={setDown} />
        <NumberField label="Interest rate, 30 years fixed" unit="%" step={0.125} max={30} value={rate} onChange={setRate} />
        <NumberField label="Home insurance for a year" unit="$" step={100} value={insurance} onChange={setInsurance} />
        <NumberField label="HOA dues each month" unit="$" step={10} value={hoa} onChange={setHoa} />
        <NumberField label="Power, water and trash each month" unit="$" step={10} value={bills} onChange={setBills} />
      </div>
      <div className="move-result">
        <p className="move-total" aria-live="polite"><strong>{dollars(total)}</strong> a month in {town.name}</p>
        <dl>
          {parts.map(([label, value]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd><span className="move-bar" style={{ '--share': value / most } as CSSProperties} /><b>{dollars(value)}</b></dd>
            </div>
          ))}
        </dl>
        <p className="move-note">Property tax is the typical share paid in {COUNTY_NAMES[town.county]}, {(share * 100).toFixed(2)} percent of the price. It leaves out special district charges, and mortgage insurance, which many lenders add when the down payment is below 20 percent.</p>
      </div>
    </div>
  );
}

function CarCost() {
  const [price, setPrice] = useState(40000);
  const base = Number.isNaN(price) ? 0 : price;
  const years = [1, 2, 3, 4, 5, 6].map((year) => ({ year, tax: vehicleTax(base, year) }));
  return (
    <div className="move-tool move-calc">
      <div className="move-fields move-fields-one">
        <NumberField label="Price of the car when it was new" unit="$" step={1000} value={price} onChange={setPrice} />
        <p className="move-note">Use the manufacturer’s base price for the model, before options.</p>
      </div>
      <div className="move-result">
        <p className="move-total" aria-live="polite"><strong>{dollars(years[0].tax)}</strong> in the first year</p>
        <dl>
          {years.map(({ year, tax }) => (
            <div key={year}>
              <dt>Year {year}</dt>
              <dd><span className="move-bar" style={{ '--share': tax / years[0].tax } as CSSProperties} /><b>{dollars(tax)}</b></dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}

const TOP = 110;
const BOTTOM = 10;
const place = (degrees: number) => ((degrees - BOTTOM) / (TOP - BOTTOM)) * 100 + '%';

function ClimateYear() {
  const [name, setName] = useState(CLIMATE[0].name);
  const town = CLIMATE.find((item) => item.name === name) ?? CLIMATE[0];
  return (
    <div className="move-tool">
      <div className="move-controls">
        <div role="group" aria-label="Town">
          {CLIMATE.map((item) => <button type="button" key={item.name} aria-pressed={item.name === name} onClick={() => setName(item.name)}>{item.name}</button>)}
        </div>
      </div>
      <p className="move-climate-note"><span className="move-key" aria-hidden="true" /> Months with an average high of 100 degrees or more. {town.name} gets {town.rain} inches of rain a year. {town.hot === 'None' ? 'It does not reach 100 degrees in an average year.' : town.hot + (town.hot === 'About one' ? ' day' : ' days') + ' a year reach 100 degrees.'}</p>
      <div className="move-climate" aria-hidden="true">
        {MONTHS.map((month, i) => (
          <div key={month}>
            <div className="move-column">
              <span className={town.high[i] >= 100 ? 'move-range move-range-hot' : 'move-range'} style={{ bottom: place(town.low[i]), top: 'calc(100% - ' + place(town.high[i]) + ')' }}>
                <b>{Math.round(town.high[i])}</b>
                <i>{Math.round(town.low[i])}</i>
              </span>
            </div>
            <span className="move-month"><span>{month.slice(0, 1)}</span><span>{month.slice(1, 3)}</span></span>
          </div>
        ))}
      </div>
      <details className="move-details">
        <summary>View as a table</summary>
        <table className="trail-table place-table">
          <caption>Average high and low in {town.name}, degrees Fahrenheit</caption>
          <thead><tr><th scope="col">Month</th><th scope="col">High</th><th scope="col">Low</th></tr></thead>
          <tbody>
            {MONTHS.map((month, i) => <tr key={month}><th scope="row">{month}</th><td data-label="High">{town.high[i]}</td><td data-label="Low">{town.low[i]}</td></tr>)}
          </tbody>
        </table>
      </details>
    </div>
  );
}

/** The plan is kept in the reader's browser and nowhere else. */
const STORE = 'csa-moving-plan';
interface Saved { date: string; skip: string[]; done: string[] }
const EMPTY: Saved = { date: '', skip: [], done: [] };
const listeners = new Set<() => void>();
let unsaved = '';

function readStore(): string {
  try { return window.localStorage.getItem(STORE) ?? unsaved; } catch { return unsaved; }
}
function writeStore(next: Saved) {
  unsaved = JSON.stringify(next);
  try { window.localStorage.setItem(STORE, unsaved); } catch { /* private window: the plan lasts until the page closes */ }
  listeners.forEach((run) => run());
}
function subscribe(run: () => void) {
  listeners.add(run);
  window.addEventListener('storage', run);
  return () => { listeners.delete(run); window.removeEventListener('storage', run); };
}
function parseSaved(text: string): Saved {
  try {
    const value = JSON.parse(text) as Partial<Saved>;
    const list = (x: unknown) => (Array.isArray(x) ? x.filter((item): item is string => typeof item === 'string') : []);
    return { date: /^\d{4}-\d{2}-\d{2}$/.test(value.date ?? '') ? value.date ?? '' : '', skip: list(value.skip), done: list(value.done) };
  } catch { return EMPTY; }
}

const ABOUT_YOU: [NonNullable<PlanStep['only']>, string][] = [
  ['renting', 'Renting'], ['buying', 'Buying a home'], ['car', 'Bringing a car'], ['children', 'School-age children'],
  ['pets', 'Pets'], ['license', 'A licensed profession'], ['medicare', 'Medicare'],
];

function stepDate(moving: string, step: PlanStep): Date | null {
  const time = Date.parse(moving + 'T12:00:00Z');
  if (Number.isNaN(time)) return null;
  if (!step.on) return new Date(time + step.day * 86400000);
  const year = Number(moving.slice(0, 4));
  const fixed = (y: number) => new Date(y + '-' + step.on + 'T12:00:00Z');
  return step.nextYear || fixed(year).getTime() <= time ? fixed(year + 1) : fixed(year);
}

function roughly({ day, when }: PlanStep): string {
  if (when) return when;
  if (day === 0) return 'Moving day';
  if (day === 1) return 'First days';
  const n = Math.abs(day);
  const span = n >= 60 ? Math.round(n / 30) + ' months' : n >= 14 ? Math.round(n / 7) + ' weeks' : '1 week';
  return span + (day < 0 ? ' before' : ' after');
}

function saveCalendar(moving: string, steps: PlanStep[]) {
  const clean = (text: string) => text.replace(/([\\,;])/g, '\\$1');
  const compact = (date: Date) => date.toISOString().slice(0, 10).replace(/-/g, '');
  const stamp = new Date().toISOString().replace(/[-:]|\.\d{3}/g, '');
  const events = steps.flatMap((step, i) => {
    const date = stepDate(moving, step);
    return date ? ['BEGIN:VEVENT', 'UID:' + i + '-' + compact(date) + '@comeseearizona.com', 'DTSTAMP:' + stamp, 'DTSTART;VALUE=DATE:' + compact(date), 'SUMMARY:' + clean(step.title), 'DESCRIPTION:' + clean(step.text), 'END:VEVENT'] : [];
  });
  const file = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Come See Arizona//Moving plan//EN', ...events, 'END:VCALENDAR'].join('\r\n');
  const url = URL.createObjectURL(new Blob([file], { type: 'text/calendar' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = 'moving-to-arizona.ics';
  link.click();
  URL.revokeObjectURL(url);
}

function MovePlan() {
  const text = useSyncExternalStore(subscribe, readStore, () => '');
  const saved = useMemo(() => parseSaved(text), [text]);
  const steps = PLAN.filter((step) => !step.only || !saved.skip.includes(step.only))
    .sort((a, b) => (saved.date ? (stepDate(saved.date, a)?.getTime() ?? 0) - (stepDate(saved.date, b)?.getTime() ?? 0) : a.day - b.day));
  const toggle = (list: string[], item: string) => (list.includes(item) ? list.filter((x) => x !== item) : [...list, item]);
  const finished = steps.filter((step) => saved.done.includes(step.title)).length;
  return (
    <div className="move-tool move-plan">
      <div className="move-setup">
        <label className="move-field move-date">
          <span>The day you expect to move</span>
          <input type="date" value={saved.date} onChange={(e) => writeStore({ ...saved, date: e.target.value })} />
        </label>
        <fieldset>
          <legend>Untick anything that does not apply to you</legend>
          {ABOUT_YOU.map(([key, label]) => (
            <label key={key}>
              <input type="checkbox" checked={!saved.skip.includes(key)} onChange={() => writeStore({ ...saved, skip: toggle(saved.skip, key) })} /> {label}
            </label>
          ))}
        </fieldset>
      </div>
      <p className="move-progress" aria-live="polite">{finished} of {steps.length} steps done</p>
      <ol className="move-steps">
        {steps.map((step) => {
          const date = saved.date ? stepDate(saved.date, step) : null;
          const done = saved.done.includes(step.title);
          return (
            <li key={step.title} className={done ? 'move-done' : undefined}>
              <p className="move-when">
                <strong>{date ? date.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' }) : roughly(step)}</strong>
                {date && !step.on && <span>{roughly(step)}</span>}
              </p>
              <div>
                <label>
                  <input type="checkbox" checked={done} onChange={() => writeStore({ ...saved, done: toggle(saved.done, step.title) })} />
                  <span>{step.title}</span>
                </label>
                <p>{step.text}</p>
              </div>
            </li>
          );
        })}
      </ol>
      <div className="move-actions">
        <button type="button" disabled={!saved.date} onClick={() => saveCalendar(saved.date, steps)}>Add the dates to my calendar</button>
        <button type="button" onClick={() => window.print()}>Print the plan</button>
        {!saved.date && <p>Choose a moving date to use the calendar.</p>}
      </div>
    </div>
  );
}

const TOOLS: Record<Tool, () => React.JSX.Element> = { towns: TownTable, cost: HouseCost, car: CarCost, climate: ClimateYear, plan: MovePlan };

export default function MovingTool({ name }: { name: Tool }) {
  const Part = TOOLS[name];
  return <Part />;
}