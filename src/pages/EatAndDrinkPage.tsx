import { BIB_GOURMAND, EAT_GUIDE, EAT_GUIDE_STORY, MICHELIN_RECOMMENDED } from '../data/foodAndLodging';
import SEOHead from '../components/seo/SEOHead';
import PlaceGuide from '../components/PlaceGuide';

const guide = EAT_GUIDE;
const url = 'https://comeseearizona.com/eat-and-drink';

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
  description: item.detail || EAT_GUIDE_STORY.features[item.name]?.body[0],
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

export default function EatAndDrinkPage() {
  return (
    <>
      <SEOHead
        title="Where to Eat in Arizona: Phoenix, Tucson and Beyond | Come See Arizona"
        description={guide.metaDescription}
        canonical="/eat-and-drink"
        image={guide.heroImage}
        schema={[pageSchema, ...placeSchemas, faqSchema]}
        breadcrumbs={[
          { name: 'Home', url: '/' },
          { name: guide.name, url: '/eat-and-drink' },
        ]}
      />
      <PlaceGuide category={guide} story={EAT_GUIDE_STORY}>
        <section className="michelin" aria-labelledby="michelin-heading">
          <div className="explore-container">
            <div className="michelin-intro">
              <h2 className="feature-heading" id="michelin-heading">Nineteen restaurants Michelin noticed</h2>
              <p>
                In August 2026 Michelin published its first guide to the Southwest. No restaurant in Arizona was given a star, but seven received a Bib Gourmand, the award for very good food at a fair price, which was more than any other state in the guide. Twelve others were recommended. The inspectors left out Tucson entirely, a decision that nobody who has eaten there will understand.
              </p>
            </div>
            <h3>Bib Gourmand</h3>
            <ul className="michelin-bib">
              {BIB_GOURMAND.map((r) => (
                <li key={r.name}>
                  <strong>{r.name}</strong>
                  <span>{r.place}</span>
                  <p>{r.text}</p>
                </li>
              ))}
            </ul>
            <h3>Recommended</h3>
            <dl className="michelin-more">
              {MICHELIN_RECOMMENDED.map((group) => (
                <div key={group.place}>
                  <dt>{group.place}</dt>
                  <dd>{group.names.join(', ')}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      </PlaceGuide>
    </>
  );
}
