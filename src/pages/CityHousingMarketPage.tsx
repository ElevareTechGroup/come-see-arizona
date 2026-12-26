import { useParams, Link } from 'react-router-dom';
import SEOHead from '../components/seo/SEOHead';
import PriceTable from '../components/PriceTable';
import { ComparisonChart } from '../components/MarketCharts';
import SeeHomesCta from '../components/SeeHomesCta';
import ClosingBand from '../components/ClosingBand';
import { PlaceHero, PlaceOpen, Band, PlaceNotFound } from '../components/PlaceParts';
import { homesForCity } from '../data/homesSearch';
import { siteConfig } from '../data/siteConfig';
import { getCity, getCounty, getNearbyCities } from '../data/lookups';
import { getCountyMarket, getMarketAttribution, getMarketPricesLastUpdated } from '../data/dynamicLoader';
import { getReportRow, getReportMonth, formatReportMonth, formatPriceFull } from '../data/housingMarket';
import { getCityImage } from './exploreImages';
import { againstCounty, marketSentences } from './contentGenerator';

export default function CityHousingMarketPage() {
  const { citySlug } = useParams<{ citySlug: string }>();
  const row = citySlug ? getReportRow(citySlug) : undefined;
  const city = citySlug ? getCity(citySlug) : undefined;
  const county = city ? getCounty(city.countySlug) : undefined;
  if (!row || !city || !county) return <PlaceNotFound what="price report" />;

  const { name, market } = row;
  const month = formatReportMonth(market.asOf ?? getMarketPricesLastUpdated());
  const countyMarket = getCountyMarket(county.slug);
  const comparison = againstCounty(city, county);
  const lead = marketSentences(name, market) + (comparison ? ` The median is ${comparison}.` : '');
  const nearby = [row, ...getNearbyCities(city.slug, 6).map((c) => getReportRow(c.slug)).filter((r) => r !== undefined)]
    .sort((a, b) => b.market.medianHomePrice - a.market.medianHomePrice);

  const crumbs = [
    { name: 'Home', url: '/' },
    { name: 'Housing Market', url: '/housing-market' },
    { name, url: `/housing-market/${row.slug}` },
  ];

  return (
    <>
      <SEOHead
        title={`${name}, Arizona Home Prices, ${month} | Come See Arizona`}
        description={`The reported median home price in ${name}, Arizona is ${formatPriceFull(market.medianHomePrice)} for ${month}. Compare it with ${county.name} and the towns nearby.`}
        canonical={`/housing-market/${row.slug}`}
        image={getCityImage(row.slug)}
        imageAlt={`${name}, Arizona`}
        schema={{
          '@context': 'https://schema.org',
          '@type': 'Report',
          headline: `${name}, Arizona Home Prices, ${month}`,
          url: `${siteConfig.siteUrl}/housing-market/${row.slug}`,
          dateModified: getMarketPricesLastUpdated(),
          about: { '@type': 'City', name: `${name}, Arizona` },
          author: { '@type': 'Organization', name: siteConfig.brokerageName },
          publisher: { '@type': 'Organization', name: siteConfig.siteName, url: siteConfig.siteUrl },
        }}
        breadcrumbs={crumbs}
      />

      <PlaceHero image={getCityImage(row.slug)} alt={`${name}, Arizona`} crumbs={crumbs} title={`Home prices in ${name}`} tagline={`Reported figures, updated ${getReportMonth()}`} />

      <PlaceOpen
        lead={lead}
        facts={[
          [`Median price, ${month}`, formatPriceFull(market.medianHomePrice)],
          ...(market.yearOverYearChange ? [['Change in a year', market.yearOverYearChange] as [string, string]] : []),
          ...(market.pricePerSqFt ? [['Price per square foot', '$' + market.pricePerSqFt] as [string, string]] : []),
          ...(market.avgDaysOnMarket ? [['Average days to sell', market.avgDaysOnMarket] as [string, number]] : []),
        ]}
      />

      <Band title={`${name} and its neighbors`} tint>
        <PriceTable rows={nearby} caption={`Reported prices in and near ${name}`} here={row.slug} />
        <p className="story-sources">{getMarketAttribution()}</p>
      </Band>

      <Band title="Before you lean on the median">
        <div className="city-market">
          <div>
            <p>
              Half of the homes sold for more than the median and half for less, and the figure mixes condominiums with houses and new construction with old. When more large houses sell in a month it rises, even if no single home is worth a dollar more than it was.
            </p>
            <p>
              The <Link to={`/explore/city/${row.slug}`}>{name} guide</Link> describes the different parts of town and what to look into before you buy, and the <Link to="/housing-market">full table</Link> has all 42 places we follow.
            </p>
          </div>
          {countyMarket && (
            <ComparisonChart
              title={`${name} and ${county.name}`}
              note="Reported median home prices."
              entity={{ name, value: market.medianHomePrice }}
              benchmark={{ name: `${county.name} median`, value: countyMarket.medianHomePrice }}
            />
          )}
        </div>
        <SeeHomesCta href={homesForCity(name)} areaLabel={`${name}, Arizona`} />
      </Band>

      <ClosingBand title={`Thinking about ${name}?`} ask={`Ask us what has sold in ${name} recently, and what the numbers on this page leave out.`} />
    </>
  );
}