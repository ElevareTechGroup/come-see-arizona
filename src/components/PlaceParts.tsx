import { Fragment } from 'react';
import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import Photo from './Photo';
import AnswerBlock from './AnswerBlock';
import { formatNumber } from '../data/lookups';
import type { Neighborhood, SchoolDistrict } from '../data/types';
import { DISTRICT_SOURCE, SCHOOL_GRADES_URL } from '../data/officialSources';

/** Pieces shared by the county, neighborhood, ZIP code, school district and market pages. */

export interface Crumb { name: string; url: string }

export function PlaceHero({ image, alt, crumbs, title, tagline }: { image: string; alt: string; crumbs: Crumb[]; title: string; tagline: string }) {
  return (
    <section className="explore-hero hero-tall hero-bright">
      <div className="explore-hero-bg">
        <Photo src={image} alt={alt} className="card-img" credit priority sizes="(max-width: 900px) 200vw, 100vw" />
      </div>
      <div className="explore-hero-overlay" />
      <div className="explore-hero-content">
        <nav className="breadcrumb-hero" aria-label="Breadcrumb">
          {crumbs.map((crumb, i) => (
            <Fragment key={crumb.url}>
              {i > 0 && <> &rsaquo; </>}
              {i < crumbs.length - 1 ? <Link to={crumb.url}>{crumb.name}</Link> : crumb.name}
            </Fragment>
          ))}
        </nav>
        <h1>{title}</h1>
        <p className="hero-subtitle">{tagline}</p>
      </div>
    </section>
  );
}

/** Opening paragraph on the left, the figures on the right. */
export function PlaceOpen({ lead, facts, children }: { lead: string; facts: [string, ReactNode][]; children?: ReactNode }) {
  return (
    <div className="explore-container guide-open">
      <div>
        <AnswerBlock answer={lead} />
        {children}
      </div>
      <dl className="city-facts">
        {facts.map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

export function Band({ id, title, tint, children }: { id?: string; title: string; tint?: boolean; children: ReactNode }) {
  return (
    <section className={'city-band' + (tint ? ' city-band-tint' : '')} id={id}>
      <div className="explore-container">
        <h2>{title}</h2>
        {children}
      </div>
    </section>
  );
}

export function NeighborhoodList({ items }: { items: Neighborhood[] }) {
  return (
    <ul className={'city-neighborhoods' + (items.length < 3 || items.length === 4 ? ' city-neighborhoods-few' : '')}>
      {items.map((item) => (
        <li key={item.slug}>
          <Link to={`/explore/neighborhood/${item.slug}`}>{item.name}</Link>
          <p>{item.description}</p>
        </li>
      ))}
    </ul>
  );
}

/** Districts for an address in this place, with a page for the ones we cover. */
export function Districts({ districts, others, place, note }: { districts: SchoolDistrict[]; others: string[]; place: string; note?: string }) {
  return (
    <div className="city-reference">
      <div>
        <ul className="city-districts">
          {districts.map((district) => (
            <li key={district.slug}>
              <Link to={`/explore/school-district/${district.slug}`}>{district.name}</Link>
              <span>{formatNumber(district.studentCount)} students, {district.totalSchools} schools</span>
            </li>
          ))}
          {others.map((name) => <li key={name}><span>{name}</span></li>)}
        </ul>
      </div>
      <div>
        <p>
          {note ?? (districts.length + others.length === 0
            ? `The Census map shows no school district for ${place}, which has no residential area of its own.`
            : `A district listed here covers some part of ${place}, and seldom all of it. The line can run down the middle of a street, so give the district the exact address and ask which schools it is assigned to.`)}
        </p>
        <p>The state publishes a letter grade for each school in its <a className="text-link" href={SCHOOL_GRADES_URL} target="_blank" rel="noopener noreferrer">school report cards</a>.</p>
        <p className="story-sources">{DISTRICT_SOURCE}</p>
      </div>
    </div>
  );
}

export function PlaceNotFound({ what }: { what: string }) {
  return (
    <div className="explore-container place-missing">
      <h1>We could not find that {what}</h1>
      <p>The address may have changed, or it may never have had a page here. Every place we cover is listed on the communities page.</p>
      <Link to="/explore" className="closing-button">See all communities</Link>
    </div>
  );
}