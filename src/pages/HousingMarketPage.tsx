import { Link } from 'react-router-dom';
import SEOHead from '../components/seo/SEOHead';
import { PriceTrendChart } from '../components/MarketCharts';
import PriceTable from '../components/PriceTable';
import SeeHomesCta from '../components/SeeHomesCta';
import ClosingBand from '../components/ClosingBand';
import { PlaceHero, PlaceOpen, Band } from '../components/PlaceParts';
import { photoSrc } from '../data/photos';
import { homesSearchUrl } from '../data/homesSearch';
import { siteConfig } from '../data/siteConfig';
import { getCountyMarket, getMarketPricesLastUpdated } from '../data/dynamicLoader';
import { COUNTIES } from '../data/lookups';
import { getMetroRows, getReportMonth, withEnoughSales, formatPriceFull, formatReportMonth } from '../data/housingMarket';
import { marketSentences } from './contentGenerator';

const CRUMBS = [{ name: 'Home', url: '/' }, { name: 'Housing Market', url: '/housing-market' }];

export default function HousingMarketPage() {
  const month = getReportMonth();
  const phoenix = getMetroRows('phoenix');
  const tucson = getMetroRows('tucson');
  const maricopa = getCountyMarket('maricopa');
  const count = phoenix.length + tucson.length;
  const [phx, tuc] = [withEnoughSales(phoenix), withEnoughSales(tucson)];
  const middle = phx[Math.floor(phx.length / 2)];
  const from = (rows: typeof phx) => `from ${formatPriceFull(rows[rows.length - 1].market.medianHomePrice)} in ${rows[rows.length - 1].name} to ${formatPriceFull(rows[0].market.medianHomePrice)} in ${rows[0].name}`;
  const lead = `Around Phoenix, median prices run ${from(phx)}, with ${middle.name}, at ${formatPriceFull(middle.market.medianHomePrice)}, near the middle. Around Tucson they run ${from(tuc)}. Both ranges leave out the few towns where fewer than 30 homes sold in three months.`;
  const description = `Reported median home prices for ${count} cities and towns around Phoenix and Tucson, ${month}, with the change over a year, homes sold and days to sell.`;

  return (
    <>
      <SEOHead
        title={`Arizona Home Prices by City, ${month} | Come See Arizona`}
        description={description}
        canonical="/housing-market"
        image={photoSrc('scottsdale')}
        imageAlt="Houses in Scottsdale, Arizona"
        schema={{
          '@context': 'https://schema.org',
          '@type': 'Dataset',
          name: `Reported home prices for ${count} Arizona cities, ${month}`,
          description,
          url: `${siteConfig.siteUrl}/housing-market`,
          dateModified: getMarketPricesLastUpdated(),
          creator: { '@type': 'Organization', name: siteConfig.brokerageName, url: siteConfig.siteUrl },
          spatialCoverage: { '@type': 'Place', name: 'Maricopa, Pinal and Pima counties, Arizona' },
        }}
        breadcrumbs={CRUMBS}
      />

      <PlaceHero image={photoSrc('scottsdale', 1920)} alt="Houses in Scottsdale, Arizona" crumbs={CRUMBS} title="What homes cost in Arizona" tagline={`Reported prices for ${count} cities and towns, ${month}`} />

      <PlaceOpen
        lead={lead}
        facts={maricopa ? [
          ['Maricopa County median', formatPriceFull(maricopa.medianHomePrice)],
          ...(maricopa.yearOverYearChange ? [['Change in a year', maricopa.yearOverYearChange] as [string, string]] : []),
          ...(maricopa.avgDaysOnMarket ? [['Median days to sell', maricopa.avgDaysOnMarket] as [string, number]] : []),
        ] : []}
      >
        <nav className="page-menu" aria-label="On this page">
          <a href="#counties">By county</a>
          <a href="#phoenix">Around Phoenix</a>
          <a href="#tucson">Around Tucson</a>
          <a href="#sources">How to read these numbers</a>
        </nav>
      </PlaceOpen>

      <Band id="counties" title="The three counties" tint>
        <div className="county-prices">
          {COUNTIES.map((county) => {
            const market = getCountyMarket(county.slug);
            return market && (
              <div key={county.slug}>
                <h3><Link to={`/explore/county/${county.slug}`}>{county.name}</Link></h3>
                <p>{marketSentences(county.name, market)}</p>
                {market.history && market.history.length >= 3 && <PriceTrendChart history={market.history} entityName={county.name} />}
              </div>
            );
          })}
        </div>
      </Band>

      <Band id="phoenix" title="Around Phoenix">
        <PriceTable rows={phoenix} caption={`Reported prices in Maricopa and Pinal counties, ${month}`} />
        <SeeHomesCta href={homesSearchUrl()} areaLabel="the Phoenix area" />
      </Band>

      <Band id="tucson" title="Around Tucson" tint>
        <PriceTable rows={tucson} caption={`Reported prices in Pima County, ${month}`} />
      </Band>

      <Band id="sources" title="How to read these numbers">
        <div className="city-prose">
          <p>
            Every figure is Redfin’s median for all types of home sold over three months, so a condominium in Tempe and a ranch house in Mesa are counted the same way in every row. We collect them automatically and last did so in {formatReportMonth(getMarketPricesLastUpdated())}. Some of the smaller towns are a month or two behind the cities, which is why the table says when each period ended.
          </p>
          <p>
            A median is the price in the middle, with half the sales above it and half below. In a town with few sales it can jump because three large houses happened to close, so we leave out the yearly change where fewer than 30 homes sold or where the swing was too large to mean much. If a number here looks wrong to you, <Link to="/contact">tell us</Link> and we will look into it.
          </p>
        </div>
      </Band>

      <ClosingBand title="Thinking about a move?" ask="Tell us which town you have in mind and we will tell you what has sold there recently, and what the numbers on this page leave out." />
    </>
  );
}