import Photo from '../components/Photo';
import { useParams, Link } from 'react-router-dom';
import SEOHead from '../components/seo/SEOHead';
import { getCity, getCounty, getNeighborhoodsByCity, getZipCodesByCity, getDistrictsByCity, getNearbyCities, formatPrice, formatNumber } from '../data/lookups';
import { getCityImage, getHeroImage } from './exploreImages';
import { generateCityMarketAnalysis, generateCityFaqs } from './contentGenerator';
import AnswerBlock from '../components/AnswerBlock';
import { getMarketAttribution, getCityMarket, getCountyMarket } from '../data/dynamicLoader';
import { ComparisonChart } from '../components/MarketCharts';
import SeeHomesCta from '../components/SeeHomesCta';
import CityStory from '../components/CityStory';
import { CITY_STORIES } from '../data/cityStories';
import { CITY_THINGS } from '../data/cityThings';
import { CITY_GUIDES } from '../data/cityGuides';
import GuideSection from '../components/GuideSection';
import { homesForCity } from '../data/homesSearch';

import { DISTRICT_SOURCE } from '../data/officialSources';

export default function CityPage() {
  const { citySlug } = useParams<{ citySlug: string }>();

  const city = citySlug ? getCity(citySlug) : undefined;
  const county = city ? getCounty(city.countySlug) : undefined;
  const neighborhoods = citySlug ? getNeighborhoodsByCity(citySlug) : [];
  const zipCodes = citySlug ? getZipCodesByCity(citySlug) : [];
  const districts = citySlug ? getDistrictsByCity(citySlug) : [];
  const nearbyCities = citySlug ? getNearbyCities(citySlug, 6) : [];

  const things = (citySlug && CITY_THINGS[citySlug]) || [];

  if (!city || !county) {
    return (
      <div className="explore-hero" style={{ minHeight: '100vh' }}>
        <div className="explore-hero-bg">
          <Photo src={getHeroImage('explore')} alt="Arizona landscape" credit priority sizes="(max-width: 900px) 200vw, 100vw" />
        </div>
        <div className="explore-hero-overlay" />
        <div className="explore-hero-content" style={{ textAlign: 'left' }}>
          <h1>City Not Found</h1>
          <p className="hero-subtitle" style={{ marginBottom: '32px' }}>
            Sorry, we could not find information about this city. It may have been removed or the URL may be incorrect.
          </p>
          <Link
            to="/explore"
            style={{
              display: 'inline-block',
              background: 'var(--color-primary)',
              color: 'white',
              fontWeight: 600,
              padding: '14px 32px',
              borderRadius: 3,
              transition: 'opacity 0.2s',
            }}
          >
            Explore All Arizona Cities
          </Link>
        </div>
      </div>
    );
  }

  const guide = CITY_GUIDES[city.slug];
  const { name } = city;
  const marketParagraphs = generateCityMarketAnalysis(city, county);
  const story = CITY_STORIES[city.slug];
  const expandedFaqs = [...(story?.faqs ?? []), ...generateCityFaqs(city, districts)];

  const seoDescription = guide.lead.length > 155 ? guide.lead.slice(0, 155).replace(/\s+\S*$/, '') + '...' : guide.lead;


  const placeSchema = {
    '@context': 'https://schema.org',
    '@type': 'Place',
    name: `${city.name}, Arizona`,
    description: guide.lead,
    geo: {
      '@type': 'GeoCoordinates',
      latitude: city.lat,
      longitude: city.lng,
    },
    containedInPlace: {
      '@type': 'AdministrativeArea',
      name: `${county.name}, Arizona`,
    },
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: expandedFaqs.map(item => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };

  return (
    <div>
      <SEOHead
        title={`${city.name}, Arizona: Neighborhoods, Home Prices and Things to Do | Come See Arizona`}
        description={seoDescription}
        canonical={`/explore/city/${city.slug}`}
        schema={[placeSchema, faqSchema]}
        breadcrumbs={[
          { name: 'Home', url: '/' },
          { name: 'Explore', url: '/explore' },
          { name: `${county.name}`, url: `/explore/county/${county.slug}` },
          { name: city.name, url: `/explore/city/${city.slug}` },
        ]}
      />

      <section className="explore-hero hero-tall hero-bright">
        <div className="explore-hero-bg">
          <Photo src={getCityImage(city.slug)} alt={`${city.name}, Arizona`} className="card-img" credit priority sizes="(max-width: 900px) 200vw, 100vw" />
        </div>
        <div className="explore-hero-overlay" />
        <div className="explore-hero-content">
          <nav className="breadcrumb-hero" aria-label="Breadcrumb">
            <Link to="/">Home</Link> &rsaquo; <Link to="/explore">Explore</Link> &rsaquo;{' '}
            <Link to={`/explore/county/${county.slug}`}>{county.name}</Link> &rsaquo; {city.name}
          </nav>
          <h1>{name}, Arizona</h1>
          <p className="hero-subtitle">{guide.tagline}</p>
        </div>
      </section>

      <div className="explore-container guide-open">
        <div>
          <AnswerBlock answer={guide.lead} />
          <nav className="page-menu" aria-label="On this page">
            {things.length > 0 && <a href="#things-to-do">Things to do</a>}
            {story && <a href="#areas">Areas</a>}
            {story && <a href="#before-you-buy">Before you buy</a>}
            <a href="#about">History</a>
            <a href="#market">Home prices</a>
            {neighborhoods.length > 0 && <a href="#neighborhoods">Neighborhoods</a>}
            <a href="#schools">Schools and ZIP codes</a>
          </nav>
        </div>
        <dl className="city-facts">
          <div>
            <dt>Reported median home price</dt>
            <dd>{formatPrice(city.medianHomePrice)}</dd>
          </div>
          <div>
            <dt>Residents, 2020 Census</dt>
            <dd>{formatNumber(city.population)}</dd>
          </div>
          <div>
            <dt>Median age, 2020 Census</dt>
            <dd>{city.medianAge}</dd>
          </div>
        </dl>
      </div>

      {things.length > 0 && (
        <>
          <GuideSection
            id="things-to-do"
            heading={`What to do in and around ${name}`}
            items={things}
            story={{ features: { [guide.feature.name]: guide.feature }, cards: guide.cards }}
            flip={false}
          />
          <div className="explore-container">
            <p className="story-sources">Checked in December 2026. Hours, seasons and dates change, so confirm before you drive. Directions open in Google Maps.</p>
          </div>
        </>
      )}

      {story && <CityStory story={story} />}

      <section className="city-band" id="about">
        <div className="explore-container">
          <h2>How {name} came to be</h2>
          <div className="city-prose">
            {guide.about.map((text) => <p key={text}>{text}</p>)}
          </div>
        </div>
      </section>

      <section className="city-band city-band-tint" id="market">
        <div className="explore-container">
          <h2>Home prices in {name}</h2>
          <div className="city-market">
            <div>
              {marketParagraphs.map((text) => <p key={text}>{text}</p>)}
              <p><Link to={`/housing-market/${city.slug}`}>See the full {city.name} housing report</Link></p>
            </div>
            <ComparisonChart
              title={`${city.name} vs. ${county.name}`}
              note="Reported median home prices."
              entity={{ name: city.name, value: getCityMarket(city.slug)?.medianHomePrice ?? city.medianHomePrice }}
              benchmark={{ name: `${county.name} median`, value: getCountyMarket(county.slug)?.medianHomePrice ?? county.medianHomePrice }}
            />
          </div>
          <SeeHomesCta href={homesForCity(city.name)} areaLabel={`${city.name}, Arizona`} />
          <p className="story-sources">{getMarketAttribution()}</p>
        </div>
      </section>

      {neighborhoods.length > 0 && (
        <section className="city-band" id="neighborhoods">
          <div className="explore-container">
            <h2>Neighborhoods in {name}</h2>
            <ul className={'city-neighborhoods' + (neighborhoods.length < 3 ? ' city-neighborhoods-few' : '')}>
              {neighborhoods.map((neighborhood) => (
                <li key={neighborhood.slug}>
                  <Link to={`/explore/neighborhood/${neighborhood.slug}`}>{neighborhood.name}</Link>
                  <p>{neighborhood.description || `ZIP ${neighborhood.zipCodes.join(', ')}`}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section className="city-band city-band-tint" id="schools">
        <div className="explore-container">
          <h2>Schools and ZIP codes</h2>
          <div className="city-reference">
            <div>
              <h3>School districts</h3>
              <ul className="city-districts">
                {districts.map((district) => (
                  <li key={district.slug}>
                    <Link to={`/explore/school-district/${district.slug}`}>{district.name}</Link>
                    <span>{formatNumber(district.studentCount)} students, {district.totalSchools} schools</span>
                  </li>
                ))}
              </ul>
              {city.otherDistricts.length > 0 && (
                <p>{districts.length > 0 ? 'Smaller parts of the area are served by ' : 'The area is served by '}{city.otherDistricts.join(', ')}.</p>
              )}
              <p className="story-sources">{DISTRICT_SOURCE} Confirm the school for an address with the district.</p>
            </div>
            {zipCodes.length > 0 && (
              <div>
                <h3>ZIP codes</h3>
                <div className="city-zips">
                  {zipCodes.map((zip) => <Link key={zip.zip} to={`/explore/zip/${zip.zip}`} className="explore-pill">{zip.zip}</Link>)}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {nearbyCities.length > 0 && (
        <section className="city-band">
          <div className="explore-container">
            <h2>Nearby</h2>
            <div className="city-nearby">
              {nearbyCities.map(nearby => (
                <Link
                  key={nearby.slug}
                  to={`/explore/city/${nearby.slug}`}
                  className="explore-image-card city-card"
                >
                  <Photo src={getCityImage(nearby.slug)} alt={nearby.name} className="card-img" />
                  <div className="card-gradient" />
                  <div className="card-body">
                    <h3>{nearby.name}</h3>
                    <div className="card-stats">
                      <span>Pop. {formatNumber(nearby.population)}</span>
                      <span>{formatPrice(nearby.medianHomePrice)}</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="city-band city-band-tint" id="questions">
        <div className="explore-container">
          <div className="city-questions">
            <h2>Questions about {name}</h2>
            {expandedFaqs.map((faq) => (
              <details key={faq.question} className="explore-faq">
                <summary>
                  {faq.question}
                  <span className="faq-icon">+</span>
                </summary>
                <div className="faq-answer">{faq.answer}</div>
              </details>
            ))}
          </div>
        </div>
      </section>

      <div className="story-closing closing-split">
        <div className="explore-container">
          <h2>{story?.closing.title ?? `Thinking about ${name}?`}</h2>
          <p>
            {story && story.closing.text + ' '}This guide is published by Incyte Realty, led by Designated Broker and Owner Frank Vazquez, who has personally sold 2,688 homes across the Valley.{!story && ` Ask us what has sold in ${name} recently, and what the numbers on this page leave out.`}
          </p>
          <Link to="/contact" className="closing-button">Ask Incyte Realty</Link>
        </div>
      </div>
    </div>
  );
}