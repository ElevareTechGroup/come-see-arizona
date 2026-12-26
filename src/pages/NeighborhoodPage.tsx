import { useParams, Link } from 'react-router-dom';
import SEOHead from '../components/seo/SEOHead';
import { getNeighborhood, getCity, getCounty, getNeighborhoodsByCity, getZipCode, getSchoolDistrict, formatPrice } from '../data/lookups';
import { getMarketAttribution, getCityMarket } from '../data/dynamicLoader';
import { homesForNeighborhood } from '../data/homesSearch';
import { CITY_GUIDES } from '../data/cityGuides';
import { CITY_THINGS } from '../data/cityThings';
import SeeHomesCta from '../components/SeeHomesCta';
import GuideSection from '../components/GuideSection';
import ClosingBand from '../components/ClosingBand';
import { PlaceHero, PlaceOpen, Band, NeighborhoodList, Districts, PlaceNotFound } from '../components/PlaceParts';
import { getNeighborhoodImage } from './exploreImages';
import { list, marketSentences } from './contentGenerator';
import { SCHOOL_DISTRICTS } from '../data/seedingTable';

/** Outings to show under a neighborhood: any in its own ZIP codes first, then those with a picture. */
function outingsFor(citySlug: string, zips: string[]) {
  const cards = CITY_GUIDES[citySlug]?.cards ?? {};
  const rank = (destination: string, name: string) => (zips.some((zip) => destination.includes(zip)) ? 0 : 2) + (cards[name] ? 0 : 1);
  const things = [...(CITY_THINGS[citySlug] ?? [])].sort((a, b) => rank(a.destination, a.name) - rank(b.destination, b.name));
  const pictured = things.filter((thing) => cards[thing.name]);
  // a row of three with pictures, or a row of three without; a mixed row looks broken
  return pictured.length >= 3 ? { items: pictured.slice(0, 3), cards } : { items: things.slice(0, 3), cards: {} };
}

export default function NeighborhoodPage() {
  const { neighborhoodSlug } = useParams<{ neighborhoodSlug: string }>();
  const neighborhood = neighborhoodSlug ? getNeighborhood(neighborhoodSlug) : undefined;
  const city = neighborhood ? getCity(neighborhood.citySlug) : undefined;
  const county = neighborhood ? getCounty(neighborhood.countySlug) : undefined;
  if (!neighborhood || !city || !county) return <PlaceNotFound what="neighborhood" />;

  const { name } = neighborhood;
  const zips = neighborhood.zipCodes.map(getZipCode).filter((zip) => zip !== undefined);
  const located = neighborhood.districts.length > 0;
  const districts = located
    ? SCHOOL_DISTRICTS.filter((d) => neighborhood.districts.includes(d.name))
    : [...new Set(zips.flatMap((zip) => zip.schoolDistrictSlugs))].map(getSchoolDistrict).filter((d) => d !== undefined);
  const others = located
    ? neighborhood.districts.filter((d) => !districts.some((known) => known.name === d))
    : [...new Set(zips.flatMap((zip) => zip.otherDistricts))];
  const zipList = list(neighborhood.zipCodes);
  const districtNote = located
    ? `On the Census map the middle of ${name} is in ${list([...districts.map((d) => d.name), ...others])}${neighborhood.districts.length > 1 ? ', one for the lower grades and one for high school' : ''}. The line may run closer to the edges than you expect, so give the district the exact address and ask which schools it is assigned to.`
    : districts.length + others.length === 1
      ? `This is the only district in ${zipList}. Give it the exact address and ask which schools the house is assigned to.`
      : `Each of these covers some part of ${zipList}, though not necessarily ${name}. Many addresses belong to two districts, one for the lower grades and one for high school, so give each the exact address and ask.`;
  const siblings = getNeighborhoodsByCity(city.slug).filter((n) => n.slug !== neighborhood.slug).slice(0, 6);
  const market = getCityMarket(city.slug);
  const outings = outingsFor(city.slug, neighborhood.zipCodes);

  const crumbs = [
    { name: 'Home', url: '/' },
    { name: 'Explore', url: '/explore' },
    { name: county.name, url: `/explore/county/${county.slug}` },
    { name: city.name, url: `/explore/city/${city.slug}` },
    { name, url: `/explore/neighborhood/${neighborhood.slug}` },
  ];

  return (
    <div>
      <SEOHead
        title={`${name}, ${city.name}: Neighborhood Guide | Come See Arizona`}
        description={neighborhood.description.length > 155 ? neighborhood.description.slice(0, 152).replace(/[\s,]+\S*$/, '') + '...' : neighborhood.description}
        canonical={`/explore/neighborhood/${neighborhood.slug}`}
        schema={{
          '@context': 'https://schema.org',
          '@type': 'Place',
          name,
          description: neighborhood.description,
          containedInPlace: {
            '@type': 'City',
            name: city.name,
            containedInPlace: { '@type': 'AdministrativeArea', name: county.name },
          },
        }}
        breadcrumbs={crumbs}
      />

      <PlaceHero image={getNeighborhoodImage(neighborhood.slug)} alt={`${city.name}, Arizona`} crumbs={crumbs} title={name} tagline={county.slug === city.countySlug ? `${city.name}, ${county.name}` : `Near ${city.name}, in ${county.name}`} />

      <PlaceOpen
        lead={neighborhood.description}
        facts={[
          [neighborhood.zipCodes.length > 1 ? 'ZIP codes' : 'ZIP code', <span className="fact-links">{neighborhood.zipCodes.map((zip) => <Link to={`/explore/zip/${zip}`} key={zip}>{zip}</Link>)}</span>],
          [`Median home price in all of ${city.name}`, formatPrice(city.medianHomePrice)],
        ]}
      >
        <div className="place-story">
          {neighborhood.more.map((text) => <p key={text}>{text}</p>)}
        </div>
      </PlaceOpen>

      <Band title="Homes for sale" tint>
        <div className="city-prose">
          <p>
            {market && marketSentences('all of ' + city.name, market)} We do not publish a median for {name} alone, because we have no figure for it that we can source.
          </p>
          <p>
            A citywide number says little about one street. For a particular house, look at what similar homes nearby have sold for in the last six months, which any agent can pull for you, and see the <Link to={`/housing-market/${city.slug}`}>{city.name} housing report</Link> for the wider picture.
          </p>
        </div>
        <SeeHomesCta href={homesForNeighborhood(neighborhood.zipCodes, city.name)} areaLabel={`ZIP code ${neighborhood.zipCodes[0]}, which includes ${name}`} />
        <p className="story-sources">{getMarketAttribution()}</p>
      </Band>

      {outings.items.length > 0 && (
        <GuideSection id="things-to-do" heading={`Things to do around ${city.name}`} items={outings.items} story={{ features: {}, cards: outings.cards }} flip={false} />
      )}

      <Band title="School districts" tint>
        <Districts districts={districts} others={others} place={name} note={districtNote} />
      </Band>

      {siblings.length > 0 && (
        <Band title={`Other parts of ${city.name}`}>
          <NeighborhoodList items={siblings} />
          <p className="place-more"><Link to={`/explore/city/${city.slug}`}>Read the {city.name} guide</Link></p>
        </Band>
      )}

      <ClosingBand title={`Thinking about ${name}?`} ask={`Ask us what has sold in ${name} recently, and what the numbers on this page leave out.`} />
    </div>
  );
}