import { useParams, Link } from 'react-router-dom';
import SEOHead from '../components/seo/SEOHead';
import { getZipCode, getCity, getCounty, getNeighborhoodsByZip, getDistrictsByZip, getZipCodesByCity, formatPrice, formatNumber } from '../data/lookups';
import { getMarketAttribution, getCityMarket } from '../data/dynamicLoader';
import { homesForZip } from '../data/homesSearch';
import SeeHomesCta from '../components/SeeHomesCta';
import ClosingBand from '../components/ClosingBand';
import { PlaceHero, PlaceOpen, Band, NeighborhoodList, Districts, PlaceNotFound } from '../components/PlaceParts';
import { getCityImage } from './exploreImages';
import { marketSentences, residentsAndHomes, whereFrom } from './contentGenerator';
import type { ZipCode } from '../data/types';

function leadFor(zip: ZipCode, cityName: string, countyName: string): string {
  if (zip.population === null || zip.homes === null || zip.squareMiles === null || zip.lat === null || zip.lng === null) {
    return `ZIP code ${zip.zip} is a ${cityName} mailing address in ${countyName}. The Census Bureau publishes no population for it, which usually means the number belongs to post office boxes or to a single large institution.`;
  }
  return `ZIP code ${zip.zip} has a ${cityName} mailing address and is in ${countyName}, ${whereFrom(zip.lat, zip.lng)} in a straight line. It covers ${formatNumber(zip.squareMiles)} square miles, and the 2020 Census counted ${residentsAndHomes(zip.population, zip.homes)} there.`;
}

export default function ZipCodePage() {
  const { zipCode } = useParams<{ zipCode: string }>();
  const zip = zipCode ? getZipCode(zipCode) : undefined;
  const city = zip ? getCity(zip.citySlug) : undefined;
  const county = zip ? getCounty(zip.countySlug) : undefined;
  if (!zip || !city || !county) return <PlaceNotFound what="ZIP code" />;

  const neighborhoods = getNeighborhoodsByZip(zip.zip);
  const cityZips = getZipCodesByCity(city.slug).filter((z) => z.population !== null).sort((a, b) => (b.population ?? 0) - (a.population ?? 0));
  // a big city has too many to list, so show the closest ones
  const nearest = (z: ZipCode) => Math.hypot((z.lat ?? 0) - (zip.lat ?? 0), ((z.lng ?? 0) - (zip.lng ?? 0)) * 0.84);
  const crowded = cityZips.length > 10 && zip.lat !== null;
  const compared = crowded ? [...cityZips].sort((a, b) => nearest(a) - nearest(b)).slice(0, 9).sort((a, b) => (b.population ?? 0) - (a.population ?? 0)) : cityZips;
  const market = getCityMarket(city.slug);
  const lead = leadFor(zip, city.name, county.name);

  const crumbs = [
    { name: 'Home', url: '/' },
    { name: 'Explore', url: '/explore' },
    { name: county.name, url: `/explore/county/${county.slug}` },
    { name: city.name, url: `/explore/city/${city.slug}` },
    { name: zip.zip, url: `/explore/zip/${zip.zip}` },
  ];

  return (
    <div>
      <SEOHead
        title={`${zip.zip} ZIP Code in ${city.name}, Arizona: Neighborhoods and Schools | Come See Arizona`}
        description={`Where ${zip.zip} is, how many people live there, the neighborhoods and school districts in it, and how it compares with the rest of ${city.name}, Arizona.`}
        canonical={`/explore/zip/${zip.zip}`}
        schema={{
          '@context': 'https://schema.org',
          '@type': 'Place',
          name: `ZIP code ${zip.zip}`,
          description: lead,
          address: { '@type': 'PostalAddress', postalCode: zip.zip, addressLocality: city.name, addressRegion: 'AZ', addressCountry: 'US' },
          ...(zip.lat !== null && { geo: { '@type': 'GeoCoordinates', latitude: zip.lat, longitude: zip.lng } }),
        }}
        breadcrumbs={crumbs}
      />

      <PlaceHero image={getCityImage(city.slug)} alt={`${city.name}, Arizona`} crumbs={crumbs} title={`ZIP code ${zip.zip}`} tagline={`${city.name}, ${county.name}`} />

      <PlaceOpen
        lead={lead}
        facts={[
          ...(zip.population !== null ? [['Residents, 2020 Census', formatNumber(zip.population)] as [string, string]] : []),
          ...(zip.homes !== null ? [['Homes, 2020 Census', formatNumber(zip.homes)] as [string, string]] : []),
          [`Median home price in all of ${city.name}`, formatPrice(city.medianHomePrice)],
        ]}
      >
        <div className="place-story">
          <p>
            ZIP codes were drawn to get the mail delivered, and they pay little attention to city limits. Part of {zip.zip} may be in a neighboring town or on county land, which affects taxes, utilities and who answers a call to the police. The county assessor’s site will tell you which it is for any address.
          </p>
        </div>
      </PlaceOpen>

      {neighborhoods.length > 0 && (
        <Band title={`Neighborhoods in ${zip.zip}`} tint>
          <NeighborhoodList items={neighborhoods} />
        </Band>
      )}

      {cityZips.length > 1 && (
        <Band title={crowded ? `${zip.zip} and the ZIP codes closest to it` : zip.population === null ? `ZIP codes in ${city.name}` : `${zip.zip} beside the rest of ${city.name}`}>
          <table className="trail-table place-table">
            <caption>ZIP codes with a {city.name} address, 2020 Census</caption>
            <thead>
              <tr><th scope="col">ZIP code</th><th scope="col">Residents</th><th scope="col">Homes</th><th scope="col">Square miles</th></tr>
            </thead>
            <tbody>
              {compared.map((z) => (
                <tr key={z.zip} className={z.zip === zip.zip ? 'place-table-here' : undefined}>
                  <th scope="row">{z.zip === zip.zip ? z.zip : <Link to={`/explore/zip/${z.zip}`}>{z.zip}</Link>}</th>
                  <td data-label="Residents">{formatNumber(z.population ?? 0)}</td>
                  <td data-label="Homes">{formatNumber(z.homes ?? 0)}</td>
                  <td data-label="Square miles">{formatNumber(z.squareMiles ?? 0)}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="story-sources">Counts and land area are from the Census Bureau, for its 2020 map of ZIP code areas.{crowded && <> <Link to="/explore#zips">All {city.name} ZIP codes</Link></>}</p>
        </Band>
      )}

      <Band title="Homes for sale" tint>
        <div className="city-prose">
          <p>{market && marketSentences('all of ' + city.name, market)} We do not publish a median for {zip.zip} alone, because we have no figure for it that we can source.</p>
          <p>The <Link to={`/housing-market/${city.slug}`}>{city.name} housing report</Link> compares the city with its neighbors, and the <Link to={`/explore/city/${city.slug}`}>{city.name} guide</Link> covers what there is to do, how the city is laid out and what to look into before you buy.</p>
        </div>
        <SeeHomesCta href={homesForZip(zip.zip)} areaLabel={`ZIP code ${zip.zip}`} />
        <p className="story-sources">{getMarketAttribution()}</p>
      </Band>

      <Band title="School districts">
        <Districts districts={getDistrictsByZip(zip.zip)} others={zip.otherDistricts} place={zip.zip} />
      </Band>

      <ClosingBand title={`Thinking about ${zip.zip}?`} ask={`Ask us what has sold in ${zip.zip} recently, and what the numbers on this page leave out.`} />
    </div>
  );
}