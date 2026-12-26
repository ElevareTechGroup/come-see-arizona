import { useParams, Link } from 'react-router-dom';
import SEOHead from '../components/seo/SEOHead';
import { getSchoolDistrict, getCity, getCounty, getZipCodesByCity, formatNumber } from '../data/lookups';
import { SCHOOL_SOURCE, SCHOOL_GRADES_URL } from '../data/officialSources';
import ClosingBand from '../components/ClosingBand';
import { PlaceHero, PlaceOpen, Band, PlaceNotFound } from '../components/PlaceParts';
import { getHeroImage, getCityImage } from './exploreImages';
import { list } from './contentGenerator';
import type { SchoolDistrict } from '../data/types';

/** Arizona splits some areas between an elementary and a high school district. */
function gradesNote(district: SchoolDistrict): string {
  if (/elementary through high school/.test(district.description)) {
    return 'It is a unified district, which means one board runs everything from kindergarten to twelfth grade. In many other parts of Arizona those years are split between two districts, each with its own board, budget and taxes.';
  }
  if (/Union High/.test(district.name)) {
    return 'It is a high school district. The elementary and middle schools in the same neighborhoods belong to other districts, each with its own board, so an address here has two sets of schools to look up and two school taxes on the property bill.';
  }
  return 'It runs elementary and middle schools only. After eighth grade students move to a separate high school district with its own board, so an address here has two sets of schools to look up and two school taxes on the property bill.';
}

export default function SchoolDistrictPage() {
  const { districtSlug } = useParams<{ districtSlug: string }>();
  const district = districtSlug ? getSchoolDistrict(districtSlug) : undefined;
  const county = district ? getCounty(district.countySlug) : undefined;
  if (!district || !county) return <PlaceNotFound what="school district" />;

  // the city with the largest share of its ZIP codes in the district comes first
  const share = (slug: string) => {
    const zips = getZipCodesByCity(slug);
    return zips.filter((zip) => district.zipCodes.includes(zip.zip)).length / (zips.length || 1);
  };
  const cities = district.citySlugs.map(getCity).filter((city) => city !== undefined).sort((a, b) => share(b.slug) - share(a.slug));
  const { name } = district;
  const where = cities.length > 0 ? 'parts of ' + list(cities.map((city) => city.name)) : county.name;
  const lead = `${name} had ${formatNumber(district.studentCount)} students in ${district.totalSchools} schools in the 2024-25 school year. It serves ${where}.`;

  const crumbs = [
    { name: 'Home', url: '/' },
    { name: 'Explore', url: '/explore' },
    { name: county.name, url: `/explore/county/${county.slug}` },
    { name, url: `/explore/school-district/${district.slug}` },
  ];

  return (
    <div>
      <SEOHead
        title={`${name}: Schools, Enrollment and Area Served | Come See Arizona`}
        description={`${name} has ${formatNumber(district.studentCount)} students in ${district.totalSchools} schools. See its largest schools, the ZIP codes it reaches and how enrollment works.`}
        canonical={`/explore/school-district/${district.slug}`}
        schema={{
          '@context': 'https://schema.org',
          '@type': 'EducationalOrganization',
          name,
          description: lead,
          address: { '@type': 'PostalAddress', addressRegion: 'AZ', addressCountry: 'US' },
          areaServed: cities.map((city) => ({ '@type': 'City', name: city.name })),
        }}
        breadcrumbs={crumbs}
      />

      <PlaceHero image={cities[0] ? getCityImage(cities[0].slug) : getHeroImage(county.slug)} alt={`${cities[0]?.name ?? county.name}, Arizona`} crumbs={crumbs} title={name} tagline={county.name} />

      <PlaceOpen
        lead={lead}
        facts={[
          ['Students, 2024-25', formatNumber(district.studentCount)],
          ['Schools', district.totalSchools],
          ['Average school', `${formatNumber(Math.round(district.studentCount / district.totalSchools / 10) * 10)} students`],
        ]}
      >
        <div className="place-story">
          <p>{gradesNote(district)}</p>
        </div>
      </PlaceOpen>

      <Band title="The largest schools" tint>
        <div className="city-reference">
          <table className="trail-table place-table">
          <caption>Largest schools in {name} by enrollment, 2024-25</caption>
          <thead>
            <tr><th scope="col">School</th><th scope="col">Students</th></tr>
          </thead>
          <tbody>
            {district.largestSchools.map((school) => (
              <tr key={school.name}><th scope="row">{school.name}</th><td data-label="Students">{formatNumber(school.students)}</td></tr>
            ))}
          </tbody>
          </table>
          <div>
            <p>
              Arizona lets a student apply to a public school outside the home boundary, in the same district or another, when there is room. This is called open enrollment. Popular schools fill early, usually in the fall before, so ask the district for its dates as soon as you know you are moving.
            </p>
            <p>We list enrollment and leave quality to the state, which publishes a letter grade for each school in its <a className="text-link" href={SCHOOL_GRADES_URL} target="_blank" rel="noopener noreferrer">school report cards</a>.</p>
            <p className="story-sources">{SCHOOL_SOURCE}</p>
          </div>
        </div>
      </Band>

      <Band title="Where it reaches">
        <div className="city-reference">
          <div>
            <h3>Cities and towns</h3>
            <ul className="city-districts">
              {cities.map((city) => (
                <li key={city.slug}>
                  <Link to={`/explore/city/${city.slug}`}>{city.name}</Link>
                  <span>{formatNumber(city.population)} residents</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3>ZIP codes</h3>
            <div className="city-zips">
              {district.zipCodes.map((zip) => <Link key={zip} to={`/explore/zip/${zip}`} className="explore-pill">{zip}</Link>)}
            </div>
            <p className="place-note">The district covers some part of each of these, and seldom all of it. Only the district can confirm which schools an address is assigned to.</p>
          </div>
        </div>
      </Band>

      <ClosingBand />
    </div>
  );
}