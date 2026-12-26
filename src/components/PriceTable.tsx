import { Link } from 'react-router-dom';
import { formatPriceFull, formatReportMonth } from '../data/marketData';
import type { MarketReportRow } from '../data/housingMarket';

/** Reported prices by city. "Not found" marks a figure the search did not turn up. */
export default function PriceTable({ rows, caption, here }: { rows: MarketReportRow[]; caption: string; here?: string }) {
  return (
    <table className="trail-table place-table price-table">
      <caption>{caption}</caption>
      <thead>
        <tr>
          <th scope="col">City or town</th>
          <th scope="col">Median price</th>
          <th scope="col">Change in a year</th>
          <th scope="col">Per square foot</th>
          <th scope="col">Days to sell</th>
          <th scope="col">Month</th>
        </tr>
      </thead>
      <tbody>
        {rows.map(({ slug, name, market }) => (
          <tr key={slug} className={slug === here ? 'place-table-here' : undefined}>
            <th scope="row">{slug === here ? name : <Link to={`/housing-market/${slug}`}>{name}</Link>}</th>
            <td data-label="Median price">{formatPriceFull(market.medianHomePrice)}</td>
            <td data-label="Change in a year">{market.yearOverYearChange ?? 'Not found'}</td>
            <td data-label="Per square foot">{market.pricePerSqFt ? '$' + market.pricePerSqFt : 'Not found'}</td>
            <td data-label="Days to sell">{market.avgDaysOnMarket ?? 'Not found'}</td>
            <td data-label="Month">{market.asOf ? formatReportMonth(market.asOf) : ''}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
