import { Link } from 'react-router-dom';
import { FEW_SALES, formatPriceFull, formatReportMonth } from '../data/marketData';
import type { MarketReportRow } from '../data/housingMarket';

/** Three-month medians by city, with the number of sales behind each one. */
export default function PriceTable({ rows, caption, here }: { rows: MarketReportRow[]; caption: string; here?: string }) {
  return (
    <table className="trail-table place-table price-table">
      <caption>{caption}</caption>
      <thead>
        <tr>
          <th scope="col">City or town</th>
          <th scope="col">Median price</th>
          <th scope="col">Change in a year</th>
          <th scope="col">Homes sold</th>
          <th scope="col">Days to sell</th>
          <th scope="col">Three months to</th>
        </tr>
      </thead>
      <tbody>
        {rows.map(({ slug, name, market }) => (
          <tr key={slug} className={slug === here ? 'place-table-here' : undefined}>
            <th scope="row">{slug === here ? name : <Link to={`/housing-market/${slug}`}>{name}</Link>}</th>
            <td data-label="Median price">{formatPriceFull(market.medianHomePrice)}</td>
            <td data-label="Change in a year">{market.yearOverYearChange ?? (market.homesSold && market.homesSold < FEW_SALES ? 'Too few sales' : 'Not given')}</td>
            <td data-label="Homes sold">{market.homesSold?.toLocaleString('en-US') ?? 'Not given'}</td>
            <td data-label="Days to sell">{market.avgDaysOnMarket ?? 'Not given'}</td>
            <td data-label="Three months to">{market.asOf ? formatReportMonth(market.asOf) : ''}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}