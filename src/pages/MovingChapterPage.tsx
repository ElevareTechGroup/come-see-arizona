import { Link, useParams } from 'react-router-dom';
import SEOHead from '../components/seo/SEOHead';
import Photo from '../components/Photo';
import ClosingBand from '../components/ClosingBand';
import RichText from '../components/RichText';
import MovingTool from '../components/MovingTools';
import GuideTableView from '../components/GuideTableView';
import { PlaceHero, PlaceOpen, Band } from '../components/PlaceParts';
import { findPhoto, photoSrc } from '../data/photos';
import { CHAPTERS, getChapter } from '../data/movingGuide';
import type { GuidePart } from '../data/movingGuide';
import { CHECKED } from '../data/movingFacts';
import { siteConfig } from '../data/siteConfig';
import NotFound from './NotFound';

function Prose({ text }: { text: string[] }) {
  if (text.length === 0) return null;
  return (
    <div className={text.length === 1 ? 'move-intro' : 'city-prose city-prose-flow'}>
      {text.map((paragraph) => <p key={paragraph.slice(0, 40)}><RichText text={paragraph} /></p>)}
    </div>
  );
}

function Part({ part, tint }: { part: GuidePart; tint: boolean }) {
  return (
    <Band id={part.id} title={part.heading} tint={tint}>
      <Prose text={part.body} />
      {part.tool && <MovingTool name={part.tool} />}
      {part.table && <GuideTableView table={part.table} />}
      {part.after && <div className="move-after"><Prose text={part.after} /></div>}
      <p className="story-sources">
        Checked {CHECKED}. Sources:{' '}
        {part.sources.map(([name, url], i) => (
          <span key={name}>{i > 0 && '; '}{url ? <a href={url}>{name}</a> : name}</span>
        ))}.
      </p>
    </Band>
  );
}

export default function MovingChapterPage() {
  const { chapter: slug } = useParams();
  const chapter = getChapter(slug);
  if (!chapter) return <NotFound />;

  const canonical = '/moving-to-arizona/' + chapter.slug;
  const crumbs = [{ name: 'Home', url: '/' }, { name: 'Moving to Arizona', url: '/moving-to-arizona' }, { name: chapter.name, url: canonical }];
  const at = CHAPTERS.indexOf(chapter);
  const next = [1, 2, 3].map((step) => CHAPTERS[(at + step) % CHAPTERS.length]);
  const alt = findPhoto(photoSrc(chapter.photo))?.place ?? chapter.title;

  return (
    <>
      <SEOHead
        title={chapter.title + (/arizona/i.test(chapter.title) ? '' : ' in Arizona') + ' | Come See Arizona'}
        description={chapter.description}
        canonical={canonical}
        image={photoSrc(chapter.photo)}
        imageAlt={alt}
        schema={{
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: chapter.title,
          description: chapter.description,
          url: siteConfig.siteUrl + canonical,
          dateModified: '2026-12-26',
          author: { '@type': 'Organization', name: siteConfig.brokerageName },
          publisher: { '@type': 'Organization', name: siteConfig.brokerageName, url: siteConfig.siteUrl },
          isPartOf: { '@type': 'CollectionPage', name: 'Moving to Arizona', url: siteConfig.siteUrl + '/moving-to-arizona' },
        }}
        breadcrumbs={crumbs}
      />

      <PlaceHero image={photoSrc(chapter.photo, 1920)} alt={alt} crumbs={crumbs} title={chapter.title} tagline={chapter.tagline} />

      <PlaceOpen lead={chapter.lead} facts={chapter.facts}>
        <nav className="page-menu" aria-label="On this page">
          {chapter.parts.map((part) => <a href={'#' + part.id} key={part.id}>{part.nav}</a>)}
        </nav>
      </PlaceOpen>

      {chapter.parts.map((part, i) => <Part part={part} tint={i % 2 === 0} key={part.id} />)}

      <Band title="More of the guide" tint={chapter.parts.length % 2 === 0}>
        <div className="guide-grid guide-grid-three guide-grid-even">
          {next.map((other) => (
            <Link to={'/moving-to-arizona/' + other.slug} className="guide-card" key={other.slug}>
              <Photo src={photoSrc(other.photo)} sizes="(max-width: 700px) 100vw, 33vw" />
              <h3>{other.title}</h3>
              <p>{other.card}</p>
            </Link>
          ))}
        </div>
        <p className="place-more"><Link to="/moving-to-arizona">All six chapters</Link></p>
      </Band>

      <ClosingBand title={chapter.closing.title} ask={chapter.closing.ask} />
    </>
  );
}
