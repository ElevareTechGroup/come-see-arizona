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
import { getCountyMarket, getMarketPricesLastUpdated, getMarketSourceNames } from '../data/dynamicLoader';
import { COUNTIES } from '../data/lookups';
import { getMetroRows, getReportMonth, formatPriceFull, formatReportMonth } from '../data/housingMarket';
import { list, marketSentences } from './contentGenerator';

const CRUMBS = [{ name: 'Home', url: '/' }, { name: 'Housing Market', url: '/housing-market' }];

export default function HousingMarketPage() {
  const month = getReportMonth();
  const phoenix = getMetroRows('phoenix');
  const tucson = getMetroRows('tucson');
  const maricopa = getCountyMarket('maricopa');
  const middle = phoenix[Math.floor(phoenix.length / 2)];
  const count = phoenix.length + tucson.length;
  const lead = `Reported medians in the ${phoenix.length} Phoenix area cities and towns we follow run from ${formatPriceFull(phoenix[phoenix.length - 1].market.medianHomePrice)} in ${phoenix[phoenix.length - 1].name} to ${formatPriceFull(phoenix[0].market.medianHomePrice)} in ${phoenix[0].name}, with ${middle.name}, at ${formatPriceFull(middle.market.medianHomePrice)}, near the middle. Around Tucson they run from ${formatPriceFull(tucson[tucson.length - 1].market.medianHomePrice)} in ${tucson[tucson.length - 1].name} to ${formatPriceFull(tucson[0].market.medianHomePrice)} in ${tucson[0].name}.`;
  const description = `Reported median home prices for ${count} cities and towns around Phoenix and Tucson, ${month}, with the change over a year, price per square foot and days to sell.`;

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
          ...(maricopa.avgDaysOnMarket ? [['Average days to sell', maricopa.avgDaysOnMarket] as [string, number]] : []),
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
            An automated search collects these figures from public pages such as {list(getMarketSourceNames().slice(0, 3))}, most recently in {formatReportMonth(getMarketPricesLastUpdated())}. Nobody has checked them by hand, sites count sales in different ways, and a few towns have only an older figure, which is why the table gives the month. Where the search found nothing, it says so.
          </p>
          <p>
            A median is the price in the middle, with half the sales above it and half below. In a town with few sales it can jump from one month to the next because three large houses happened to close, so give more weight to the big cities’ changes than to the small ones’. If a number here looks wrong to you, <Link to="/contact">tell us</Link> and we will look into it.
          </p>
        </div>
      </Band>

      <ClosingBand title="Thinking about a move?" ask="Tell us which town you have in mind and we will tell you what has sold there recently, and what the numbers on this page leave out." />
    </>
  );
}