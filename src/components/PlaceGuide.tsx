import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import Photo from './Photo';
import AnswerBlock from './AnswerBlock';
import ClosingBand from './ClosingBand';
import GuideSection from './GuideSection';
import { THINGS_TO_DO_CATEGORIES } from '../data/thingsToDo';
import { GUIDE_INTROS } from '../data/statewideStories';
import type { GuideStory } from '../data/guideStories';
import type { ThingsToDoCategory } from '../data/thingsToDo';

const sectionId = (heading: string) => heading.toLowerCase().replace(/[^a-z0-9]+/g, '-');

interface PlaceGuideProps {
  category: ThingsToDoCategory;
  story: GuideStory;
  /** the page above this one, for the breadcrumb */
  parent?: { name: string; url: string };
  /** extra sections, shown before the list of places */
  children?: ReactNode;
}

/** The shared page for a statewide guide: opening, places by group, advice, more guides. */
export default function PlaceGuide({ category, story, parent, children }: PlaceGuideProps) {
  return (
    <>
      {/* Hero Section */}
      <div className="explore-hero hero-tall hero-bright">
        <div className="explore-hero-bg">
          <Photo src={category.heroImage} alt={category.title} className="card-img" credit priority sizes="(max-width: 900px) 200vw, 100vw" />
        </div>
        <div className="explore-hero-overlay" />
        <div className="explore-hero-content">
          <div className="breadcrumb-hero">
            <Link to="/">Home</Link> &nbsp;&gt;&nbsp; {parent && <><Link to={parent.url}>{parent.name}</Link> &nbsp;&gt;&nbsp; </>}{category.name}
          </div>
          <h1>{category.title}</h1>
          <p className="hero-subtitle">{category.tagline}</p>
        </div>
      </div>

      <div className="explore-container guide-open">
        <AnswerBlock answer={category.answer} />
        <nav aria-label="On this page">
          {category.groups.map((group) => (
            <a href={'#' + sectionId(group.heading)} key={group.heading}>
              <strong>{group.heading}</strong>
              <span>{group.items.slice(0, 3).map((item) => item.name.replace('Spring training at ', '')).join(', ')}{group.items.length > 3 ? ' and ' + (group.items.length - 3) + ' more' : ''}</span>
            </a>
          ))}
        </nav>
      </div>

      {children}

      {category.groups.map((group, i) => (
        <GuideSection key={group.heading} id={sectionId(group.heading)} heading={group.heading} items={group.items} story={story} flip={i % 2 === 1} />
      ))}
      <div className="explore-container">
        <p className="story-sources guide-checked">Checked in December 2026. Hours, seasons, prices and dates change, so confirm before you drive. Directions open in Google Maps.</p>
      </div>

      {/* FAQ Section */}
      {category.faqItems.length > 0 && (
        <div className="explore-section alt-bg">
          <div className="explore-container">
            <div className="explore-faq-section">
              <h2 className="explore-faq-title">Before you go</h2>
              <div className="before-you-go">
                {category.intro.map((text) => <p key={text}>{text}</p>)}
              </div>
              {category.faqItems.map((faq, i) => (
                <details className="explore-faq" key={i}>
                  <summary>
                    {faq.question}
                    <span className="faq-icon">+</span>
                  </summary>
                  <div className="faq-answer">{faq.answer}</div>
                </details>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Other guides */}
      <div className="explore-section">
        <div className="explore-container">
          <h2 className="feature-heading">Keep exploring</h2>
          <div className="guide-grid guide-grid-even">
            {[...category.relatedCategories, ...GUIDE_INTROS.map((g) => g.slug)]
              .filter((slug, i, all) => slug !== category.slug && all.indexOf(slug) === i)
              .slice(0, 4)
              .map((slug) => {
                const related = THINGS_TO_DO_CATEGORIES.find((c) => c.slug === slug);
                return related && (
                  <Link to={`/things-to-do/${slug}`} className="guide-card" key={slug}>
                    <Photo src={related.heroImage} alt={related.name} sizes="(max-width: 700px) 100vw, 25vw" />
                    <h3>{related.name}</h3>
                    <p>{GUIDE_INTROS.find((g) => g.slug === slug)?.text}</p>
                  </Link>
                );
              })}
          </div>
        </div>
      </div>

      <ClosingBand />
    </>
  );
}
