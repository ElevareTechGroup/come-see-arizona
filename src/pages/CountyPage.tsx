import { useParams, Link } from 'react-router-dom';
import Photo from '../components/Photo';
import SEOHead from '../components/seo/SEOHead';
import { getCounty, getCitiesByCounty, getDistrictsByCounty, COUNTIES, formatPrice, formatNumber } from '../data/lookups';
import { FEW_SALES, getMarketAttribution, getCityMarket, getCountyMarket } from '../data/dynamicLoader';
import { COUNTY_GUIDES } from '../data/countyGuides';
import { photoSrc } from '../data/photos';
import { PriceTrendChart } from '../components/MarketCharts';
import SeeHomesCta from '../components/SeeHomesCta';
import ClosingBand from '../components/ClosingBand';
import { homesSearchUrl } from '../data/homesSearch';
import { PlaceHero, PlaceOpen, Band, PlaceNotFound } from '../components/PlaceParts';
import { getHeroImage, getCityImage } from './exploreImages';
import { marketSentences } from './contentGenerator';

export default function CountyPage() {
  const { countySlug } = useParams<{ countySlug: string }>();
  const county = countySlug ? getCounty(countySlug) : undefined;
  if (!county) return <PlaceNotFound what="county" />;

  const guide = COUNTY_GUIDES[county.slug];
  const cities = [...getCitiesByCounty(county.slug)].sort((a, b) => b.population - a.population);
  const pictured = cities.slice(0, 3);
  const districts = getDistrictsByCounty(county.slug);
  const market = getCountyMarket(county.slug);
  const byPrice = cities.filter((c) => (getCityMarket(c.slug)?.homesSold ?? FEW_SALES) >= FEW_SALES).sort((a, b) => b.medianHomePrice - a.medianHomePrice);
  const [high, low] = [byPrice[0], byPrice[byPrice.length - 1]];

  const crumbs = [
    { name: 'Home', url: '/' },
    { name: 'Explore', url: '/explore' },
    { name: county.name, url: `/explore/county/${county.slug}` },
  ];

  return (
    <>
      <SEOHead
        title={`${county.name}, Arizona: Cities, Home Prices and Schools | Come See Arizona`}
        description={`A guide to ${county.name}, Arizona: how it is laid out, its ${cities.length} main cities and towns with population and home prices, and its school districts.`}
        canonical={`/explore/county/${county.slug}`}
        schema={{
          '@context': 'https://schema.org',
          '@type': 'AdministrativeArea',
          name: `${county.name}, Arizona`,
          description: guide.lead,
          geo: { '@type': 'GeoCoordinates', latitude: county.lat, longitude: county.lng },
        }}
        breadcrumbs={crumbs}
      />

      <PlaceHero image={getHeroImage(county.slug)} alt={`${county.name}, Arizona`} crumbs={crumbs} title={county.name} tagline={guide.tagline} />

      <PlaceOpen
        lead={guide.lead}
        facts={[
          ['Residents, 2020 Census', formatNumber(county.population)],
          ['Reported median home price', formatPrice(county.medianHomePrice)],
          ['Cities and towns covered here', cities.length],
        ]}
      >
        <nav className="page-menu" aria-label="On this page">
          <a href="#about">How it is laid out</a>
          <a href="#cities">Cities and towns</a>
          <a href="#market">Home prices</a>
          <a href="#schools">School districts</a>
        </nav>
      </PlaceOpen>

      <Band id="about" title="How the county is laid out" tint>
        <div className="city-prose city-prose-flow">
          {guide.about.map((text) => <p key={text}>{text}</p>)}
        </div>
      </Band>

      <Band title="Worth the drive">
        <div className="guide-grid guide-grid-three guide-grid-even">
          {guide.places.map((place) => (
            <Link className="guide-card" to={place.to} key={place.name}>
              <Photo src={photoSrc(place.photo)} alt={place.name} sizes="(max-width: 640px) 100vw, 33vw" />
              <h3>{place.name}</h3>
              <p>{place.detail}</p>
              <span className="card-more">{place.link}</span>
            </Link>
          ))}
        </div>
      </Band>

      <Band id="cities" title="Cities and towns" tint>
        <div className="guide-grid guide-grid-three guide-grid-even">
          {pictured.map((city) => (
            <Link className="guide-card" to={`/explore/city/${city.slug}`} key={city.slug}>
              <Photo src={getCityImage(city.slug)} alt={`${city.name}, Arizona`} sizes="(max-width: 640px) 100vw, 33vw" />
              <h3>{city.name}</h3>
            </Link>
          ))}
        </div>
        <table className="trail-table place-table">
          <caption>Cities and towns in {county.name}, largest first</caption>
          <thead>
            <tr><th scope="col">City or town</th><th scope="col">Residents</th><th scope="col">Median age</th><th scope="col">Median home price</th></tr>
          </thead>
          <tbody>
            {cities.map((city) => (
              <tr key={city.slug}>
                <th scope="row"><Link to={`/explore/city/${city.slug}`}>{city.name}</Link></th>
                <td data-label="Residents">{formatNumber(city.population)}</td>
                <td data-label="Median age">{city.medianAge}</td>
                <td data-label="Median home price">{formatPrice(city.medianHomePrice)}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="story-sources">Population and median age are from the 2020 Census. {getMarketAttribution()}</p>
      </Band>

      <Band id="market" title={`Home prices in ${county.name}`}>
        <div className="city-market">
          <div>
            {market && <p>{marketSentences(county.name, market)}</p>}
            {high && low && (
              <p>
                That one number covers a wide spread. Among the places we follow, reported medians run from {formatPrice(low.medianHomePrice)} in {low.name} to {formatPrice(high.medianHomePrice)} in {high.name}.
              </p>
            )}
            <p><Link to="/housing-market">See prices for all 42 cities</Link></p>
          </div>
          {market?.history && market.history.length >= 3 && <PriceTrendChart history={market.history} entityName={county.name} />}
        </div>
        <SeeHomesCta href={homesSearchUrl()} areaLabel={county.name} />
      </Band>

      <Band id="schools" title="School districts" tint>
        <ul className="city-neighborhoods">
          {districts.map((district) => (
            <li key={district.slug}>
              <Link to={`/explore/school-district/${district.slug}`}>{district.name}</Link>
              <p>{formatNumber(district.studentCount)} students in {district.totalSchools} schools</p>
            </li>
          ))}
        </ul>
      </Band>

      <Band title="The other counties we cover">
        <div className="guide-grid guide-grid-even county-pair">
          {COUNTIES.filter((other) => other.slug !== county.slug).map((other) => (
            <Link className="guide-card" to={`/explore/county/${other.slug}`} key={other.slug}>
              <Photo src={getHeroImage(other.slug)} alt={other.name} sizes="(max-width: 640px) 100vw, 50vw" />
              <h3>{other.name}</h3>
              <p>{COUNTY_GUIDES[other.slug].tagline}</p>
            </Link>
          ))}
        </div>
      </Band>

      <ClosingBand title={`Thinking about ${county.name}?`} ask={`Ask us what has sold in ${county.name} recently, and what the numbers on this page leave out.`} />
    </>
  );
}