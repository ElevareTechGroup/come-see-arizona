import { useState } from 'react';
import { Link } from 'react-router-dom';
import Photo from '../components/Photo';
import SEOHead from '../components/seo/SEOHead';
import ClosingBand from '../components/ClosingBand';
import { PlaceHero, Band } from '../components/PlaceParts';
import AnswerBlock from '../components/AnswerBlock';
import { ZIP_CODES, SCHOOL_DISTRICTS } from '../data/seedingTable';
import { COUNTIES, CITIES, NEIGHBORHOODS, searchAll, formatNumber, formatPrice } from '../data/lookups';
import { getMarketAttribution } from '../data/dynamicLoader';
import { COUNTY_GUIDES } from '../data/countyGuides';
import { getHeroImage } from './exploreImages';

const PATHS: Record<string, string> = { county: 'county', city: 'city', neighborhood: 'neighborhood', zip: 'zip', 'school-district': 'school-district' };

const byName = (a: { name: string }, b: { name: string }) => a.name.localeCompare(b.name);
const CITIES_AZ = [...CITIES].sort(byName);

const CRUMBS = [{ name: 'Home', url: '/' }, { name: 'Explore', url: '/explore' }];

function PlaceSearch() {
  const [query, setQuery] = useState('');
  const results = searchAll(query);
  return (
    <div className="trail-filter place-search">
      <p><label htmlFor="place-search">Look up a place</label></p>
      <input id="place-search" type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="A town, neighborhood, ZIP code or district" autoComplete="off" />
      <div aria-live="polite">
        {query.trim() !== '' && results.length === 0 && <p className="trail-count">Nothing here matches that. Try a ZIP code or the nearest town.</p>}
        {results.length > 0 && (
          <ul>
            {results.slice(0, 8).map((result) => (
              <li key={result.type + result.slug}>
                <Link to={`/explore/${PATHS[result.type]}/${result.slug}`}>{result.name}</Link>
                <span>{result.subtitle}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default function ExplorePage() {
  return (
    <>
      <SEOHead
        title="Arizona Communities: Cities, Neighborhoods and ZIP Codes | Come See Arizona"
        description={`Guides to ${CITIES.length} cities and towns around Phoenix and Tucson, with ${NEIGHBORHOODS.length} neighborhoods, ${new Set(ZIP_CODES.map((z) => z.zip)).size} ZIP codes and ${SCHOOL_DISTRICTS.length} school districts.`}
        canonical="/explore"
        schema={{ '@context': 'https://schema.org', '@type': 'CollectionPage', name: 'Arizona Communities', url: 'https://comeseearizona.com/explore' }}
        breadcrumbs={CRUMBS}
      />

      <PlaceHero image={getHeroImage('maricopa')} alt="Downtown Phoenix" crumbs={CRUMBS} title="Where people live in Arizona" tagline={`${CITIES.length} cities and towns around Phoenix and Tucson`} />

      <div className="explore-container guide-open">
        <div>
          <AnswerBlock answer="Four out of five Arizonans live in one of three counties, Maricopa, Pinal and Pima, which run in a line from the far side of Phoenix down past Tucson. These pages cover the towns in them one at a time: what each is like, how it came about, what houses are reported to cost, and what to look into before you buy one." />
          <nav className="page-menu" aria-label="On this page">
            <a href="#counties">Counties</a>
            <a href="#cities">Cities and towns</a>
            <a href="#neighborhoods">Neighborhoods</a>
            <a href="#zips">ZIP codes</a>
            <a href="#schools">School districts</a>
          </nav>
        </div>
        <PlaceSearch />
      </div>

      <Band id="counties" title="Start with the county" tint>
        <div className="guide-grid guide-grid-three guide-grid-even">
          {COUNTIES.map((county) => (
            <Link className="guide-card" to={`/explore/county/${county.slug}`} key={county.slug}>
              <Photo src={getHeroImage(county.slug)} alt={county.name} sizes="(max-width: 640px) 100vw, 33vw" />
              <h3>{county.name}</h3>
              <p>{COUNTY_GUIDES[county.slug].tagline}. {formatNumber(county.population)} residents, with a reported median home price of {formatPrice(county.medianHomePrice)}.</p>
            </Link>
          ))}
        </div>
      </Band>

      <Band id="cities" title="Cities and towns">
        {COUNTIES.map((county) => (
          <div className="place-group" key={county.slug}>
            <h3>{county.name}</h3>
            <ul className="place-index">
              {CITIES_AZ.filter((city) => city.countySlug === county.slug).map((city) => (
                <li key={city.slug}>
                  <Link to={`/explore/city/${city.slug}`}>{city.name}</Link>
                  <span>{formatNumber(city.population)} residents, {formatPrice(city.medianHomePrice)}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
        <p className="story-sources">Residents are from the 2020 Census, and the price beside each is the reported median. {getMarketAttribution()}</p>
      </Band>

      <Band id="neighborhoods" title="Neighborhoods" tint>
        <div className="place-columns">
          {CITIES_AZ.map((city) => {
            const items = NEIGHBORHOODS.filter((n) => n.citySlug === city.slug).sort(byName);
            return items.length > 0 && (
              <div key={city.slug}>
                <h3>{city.name}</h3>
                <ul>{items.map((n) => <li key={n.slug}><Link to={`/explore/neighborhood/${n.slug}`}>{n.name}</Link></li>)}</ul>
              </div>
            );
          })}
        </div>
      </Band>

      <Band id="zips" title="ZIP codes">
        <div className="place-columns place-columns-zips">
          {CITIES_AZ.map((city) => {
            const items = ZIP_CODES.filter((z) => z.citySlug === city.slug).sort((a, b) => a.zip.localeCompare(b.zip));
            return items.length > 0 && (
              <div key={city.slug}>
                <h3>{city.name}</h3>
                <ul>{items.map((z) => <li key={z.zip}><Link to={`/explore/zip/${z.zip}`}>{z.zip}</Link></li>)}</ul>
              </div>
            );
          })}
        </div>
      </Band>

      <Band id="schools" title="School districts" tint>
        {COUNTIES.map((county) => (
          <div className="place-group" key={county.slug}>
            <h3>{county.name}</h3>
            <ul className="place-index">
              {SCHOOL_DISTRICTS.filter((d) => d.countySlug === county.slug).sort(byName).map((d) => (
                <li key={d.slug}>
                  <Link to={`/explore/school-district/${d.slug}`}>{d.name.replace(/ School District/, '')}</Link>
                  <span>{formatNumber(d.studentCount)} students</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </Band>

      <ClosingBand title="Thinking about a move?" ask="Tell us which town you have in mind and we will tell you what has sold there recently, and what the numbers on this page leave out." />
    </>
  );
}