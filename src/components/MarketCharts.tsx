import type { CSSProperties, ReactNode } from 'react';
import { formatPrice } from '../data/lookups';

/**
 * Price charts for the county, city and market pages. Plain HTML and SVG, so
 * they are in the page from the start and need no chart library. Every chart
 * has a data table under it.
 */

function monthLabel(ym: string): string {
  return new Date(ym + '-15T12:00:00Z').toLocaleDateString('en-US', { month: 'short', timeZone: 'UTC' });
}

function ChartFigure({ title, note, children, table }: {
  title: string;
  note?: string;
  children: ReactNode;
  table: { columns: [string, string]; rows: Array<[string, number]> };
}) {
  return (
    <figure className="market-chart" style={{ margin: 0 }}>
      <figcaption>
        <span className="market-chart-title">{title}</span>
        {note && <span className="market-chart-note">{note}</span>}
      </figcaption>
      {children}
      <details className="market-chart-table">
        <summary>View as data table</summary>
        <table>
          <thead>
            <tr><th scope="col">{table.columns[0]}</th><th scope="col">{table.columns[1]}</th></tr>
          </thead>
          <tbody>
            {table.rows.map(([name, value]) => (
              <tr key={name}><td>{name}</td><td>{formatPrice(value)}</td></tr>
            ))}
          </tbody>
        </table>
      </details>
    </figure>
  );
}

interface BarItem { name: string; value: number; marked?: boolean }

function Bars({ items }: { items: BarItem[] }) {
  const max = Math.max(...items.map(d => d.value));
  return (
    <div className="price-bars" aria-hidden="true">
      {items.map(d => (
        <div className="price-bar" key={d.name}>
          <span className="price-bar-name">{d.name}</span>
          <span className="price-bar-track">
            <span className={d.marked ? 'price-bar-fill marked' : 'price-bar-fill'} style={{ '--share': d.value / max } as CSSProperties} />
            <span className="price-bar-value">{formatPrice(d.value)}</span>
          </span>
        </div>
      ))}
    </div>
  );
}

/** Median price by month. The scale does not start at zero, so both ends are labeled. */
export function PriceTrendChart({ history, entityName, citations }: {
  history: Array<{ month: string; medianHomePrice: number }>;
  entityName: string;
  citations?: string[];
}) {
  if (history.length < 2) return null;
  const values = history.map(p => p.medianHomePrice);
  const min = Math.min(...values), max = Math.max(...values);
  const first = history[0], last = history[history.length - 1];
  const change = (last.medianHomePrice / first.medianHomePrice - 1) * 100;
  const points = values.map((v, i) => `${((i / (values.length - 1)) * 100).toFixed(2)},${(95 - ((v - min) / (max - min || 1)) * 90).toFixed(2)}`).join(' ');

  return (
    <ChartFigure
      title={`${entityName} median sale price, last ${history.length} months`}
      note={`${change >= 0 ? 'Up' : 'Down'} ${Math.abs(change).toFixed(1)}% over the period${citations?.length ? '. Sources linked below the analysis.' : ''}`}
      table={{ columns: ['Month', 'Median sale price'], rows: history.map(p => [p.month, p.medianHomePrice]) }}
    >
      <div className="price-trend" aria-hidden="true">
        <div className="price-trend-scale"><span>{formatPrice(max)}</span><span>{formatPrice(min)}</span></div>
        <svg viewBox="0 0 100 100" preserveAspectRatio="none">
          <polyline points={points} fill="none" stroke="#00666E" strokeWidth="3" vectorEffect="non-scaling-stroke" />
        </svg>
        <div className="price-trend-months">{history.map(p => <span key={p.month}>{monthLabel(p.month)}</span>)}</div>
      </div>
    </ChartFigure>
  );
}

/** Medians for several places, highest first. */
export function MedianBarsChart({ items, title, note, highlight }: {
  items: Array<{ name: string; value: number }>;
  title: string;
  note?: string;
  highlight?: string;
}) {
  const data = [...items].sort((a, b) => b.value - a.value).slice(0, 12);
  if (data.length < 2) return null;
  return (
    <ChartFigure title={title} note={note} table={{ columns: ['Area', 'Median home price'], rows: data.map(d => [d.name, d.value]) }}>
      <Bars items={data.map(d => ({ ...d, marked: d.name === highlight }))} />
    </ChartFigure>
  );
}

/** One place next to its county. */
export function ComparisonChart({ entity, benchmark, title, note }: {
  entity: { name: string; value: number };
  benchmark: { name: string; value: number };
  title: string;
  note?: string;
}) {
  return (
    <ChartFigure title={title} note={note} table={{ columns: ['Area', 'Median home price'], rows: [[entity.name, entity.value], [benchmark.name, benchmark.value]] }}>
      <Bars items={[entity, { ...benchmark, marked: true }]} />
    </ChartFigure>
  );
}
