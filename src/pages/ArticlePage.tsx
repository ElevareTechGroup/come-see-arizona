import { useParams, Link } from 'react-router-dom';
import Photo from '../components/Photo';
import StoryPage from '../components/StoryPage';
import NotFound from './NotFound';
import { buildArticleSchema } from '../components/seo/schema';
import { ARTICLES } from '../data/articles';
import { photoSrc } from '../data/photos';

export default function ArticlePage() {
  const { slug = '' } = useParams<{ slug: string }>();
  const article = ARTICLES[slug];
  if (!article) return <NotFound />;

  const url = `/articles/${slug}`;

  return (
    <StoryPage
      story={article}
      url={url}
      parent={{ name: 'Travel Guides', url: '/travel-guides' }}
      schema={buildArticleSchema({
        headline: article.title,
        description: article.lead,
        url,
        image: photoSrc(article.hero),
        datePublished: '2026-01-01',
        dateModified: '2026-12-25',
      })}
    >
      <section className="explore-section">
        <div className="explore-container">
          <h2 className="feature-heading">Read next</h2>
          <div className="guide-grid guide-grid-even">
            {article.related.map((other) => (
              <Link to={`/articles/${other}`} className="guide-card" key={other}>
                <Photo src={photoSrc(ARTICLES[other].hero)} alt={ARTICLES[other].title} sizes="(max-width: 700px) 100vw, 25vw" />
                <h3>{ARTICLES[other].title}</h3>
                <p>{ARTICLES[other].tagline}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </StoryPage>
  );
}
