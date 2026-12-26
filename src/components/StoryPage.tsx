import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import Photo from './Photo';
import AnswerBlock from './AnswerBlock';
import ClosingBand from './ClosingBand';
import SEOHead from './seo/SEOHead';
import type { Story } from '../data/articles';
import { directionsUrl } from '../data/cityThings';
import { photoSrc } from '../data/photos';

interface StoryPageProps {
  story: Story;
  url: string;
  schema: object;
  /** The page this one belongs under, for the breadcrumb. */
  parent?: { name: string; url: string };
  /** Anything that follows the story, above the closing band. */
  children?: ReactNode;
}

const sectionId = (heading: string) => heading.toLowerCase().replace(/[^a-z0-9]+/g, '-');

/** The magazine layout shared by the articles and the visitor information pages. */
export default function StoryPage({ story, url, schema, parent, children }: StoryPageProps) {
  return (
    <>
      <SEOHead
        title={`${story.title} | Come See Arizona`}
        description={story.lead}
        canonical={url}
        image={photoSrc(story.hero)}
        imageAlt={story.title}
        schema={schema}
        breadcrumbs={[{ name: 'Home', url: '/' }, ...(parent ? [parent] : []), { name: story.name, url }]}
      />

      <article>
        <div className="explore-hero hero-tall hero-bright">
          <div className="explore-hero-bg">
            <Photo src={photoSrc(story.hero, 1920)} alt={story.title} className="card-img" credit priority sizes="(max-width: 900px) 200vw, 100vw" />
          </div>
          <div className="explore-hero-overlay" />
          <div className="explore-hero-content">
            <div className="breadcrumb-hero">
              <Link to="/">Home</Link> &nbsp;&gt;&nbsp; {parent && <><Link to={parent.url}>{parent.name}</Link> &nbsp;&gt;&nbsp; </>}{story.name}
            </div>
            <h1 className="trip-title">{story.title}</h1>
            <p className="hero-subtitle">{story.tagline}</p>
          </div>
        </div>

        <div className="explore-container guide-open">
          <div>
            <AnswerBlock answer={story.lead} />
            <nav className="page-menu" aria-label="On this page">
              {story.sections.map((section) => <a href={'#' + sectionId(section.heading)} key={section.heading}>{section.heading}</a>)}
            </nav>
          </div>
          <dl className="trip-facts">
            {story.facts.map(([label, value]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </div>

        {story.sections.map((section, i) => (
          <section className={'feature article-part ' + (!section.photo ? 'feature-wide feature-plain' : i % 2 === 1 ? 'feature-right' : 'feature-left')} id={sectionId(section.heading)} key={section.heading}>
            {section.photo && (
              <div className="feature-photos">
                <div className="feature-photo">
                  <Photo src={photoSrc(section.photo, 1920)} credit sizes="(max-width: 900px) 100vw, 55vw" />
                </div>
              </div>
            )}
            <div className="feature-text">
              <h2>{section.heading}</h2>
              <div className="feature-body">
                {section.body.map((text) => <p key={text}>{text}</p>)}
              </div>
            </div>
          </section>
        ))}

        {story.stops.length > 0 && (
          <section className="explore-section">
            <div className="explore-container">
              <h2 className="feature-heading">{story.stopsHeading}</h2>
              <ul className={'trip-stops trip-stops-' + story.stops.length}>
                {story.stops.map((stop) => (
                  <li key={stop.name}>
                    <h3>{stop.to ? <Link to={stop.to}>{stop.name}</Link> : stop.name}</h3>
                    <p className="trip-time">{stop.place}</p>
                    <p className="entry-text">{stop.text}</p>
                    <a className="outing-directions" href={directionsUrl(stop.destination)} target="_blank" rel="noopener noreferrer" aria-label={'Directions to ' + stop.name + ' in Google Maps'}>
                      Directions
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        <section className={'explore-section' + (story.stops.length > 0 ? ' alt-bg' : '')}>
          <div className="explore-container">
            <div className="explore-faq-section">
              <h2 className="explore-faq-title">Good to know</h2>
              <div className="before-you-go">
                {story.notes.map((note) => <p key={note}>{note}</p>)}
                {story.stops.length > 0 && (
                  <p className="story-sources">Checked in December 2026. Hours, prices and closures change, so confirm before you leave. Directions open in Google Maps.</p>
                )}
              </div>
            </div>
          </div>
        </section>
      </article>

      {children}

      <ClosingBand />
    </>
  );
}
