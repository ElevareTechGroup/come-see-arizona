import { Link } from 'react-router-dom';
import Photo from '../components/Photo';
import { photoSrc } from '../data/photos';
import { BASES, STAY_GUIDE, STAY_GUIDE_STORY } from '../data/foodAndLodging';
import SEOHead from '../components/seo/SEOHead';
import PlaceGuide from '../components/PlaceGuide';

const guide = STAY_GUIDE;
const url = 'https://comeseearizona.com/where-to-stay';

const pageSchema = {
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  name: guide.title,
  description: guide.metaDescription,
  url,
};

const placeSchemas = guide.groups.flatMap((group) => group.items).map((item) => ({
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: item.name,
  description: item.detail || STAY_GUIDE_STORY.features[item.name]?.body[0],
  address: item.destination,
}));

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: guide.faqItems.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: { '@type': 'Answer', text: faq.answer },
  })),
};

export default function WhereToStayPage() {
  return (
    <>
      <SEOHead
        title="Where to Stay in Arizona: Resorts, Historic Hotels and Campgrounds | Come See Arizona"
        description={guide.metaDescription}
        canonical="/where-to-stay"
        image={guide.heroImage}
        schema={[pageSchema, ...placeSchemas, faqSchema]}
        breadcrumbs={[
          { name: 'Home', url: '/' },
          { name: guide.name, url: '/where-to-stay' },
        ]}
      />
      <PlaceGuide category={guide} story={STAY_GUIDE_STORY}>
        <section className="bases" id="bases">
          <div className="explore-container">
            <h2 className="feature-heading">Choose a base first</h2>
            <div className="bases-grid">
              {BASES.map((base) => (
                <Link to={base.to} className="guide-card" key={base.name}>
                  <Photo src={photoSrc(base.photo)} alt={base.name} sizes="(max-width: 700px) 100vw, 33vw" />
                  <h3>{base.name}</h3>
                  <p>{base.text}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </PlaceGuide>
    </>
  );
}
