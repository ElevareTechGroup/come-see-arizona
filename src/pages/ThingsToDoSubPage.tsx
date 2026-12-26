import { useParams, Link } from 'react-router-dom';
import SEOHead from '../components/seo/SEOHead';
import PlaceGuide from '../components/PlaceGuide';
import { THINGS_TO_DO_CATEGORIES } from '../data/thingsToDo';
import { GUIDE_STORIES } from '../data/guideStories';
import type { ThingsToDoCategory, StatewideThing } from '../data/thingsToDo';

export default function ThingsToDoSubPage() {
  const { categorySlug } = useParams<{ categorySlug: string }>();
  const category: ThingsToDoCategory | undefined = THINGS_TO_DO_CATEGORIES.find(
    (c) => c.slug === categorySlug
  );

  if (!category) {
    return (
      <div style={{ textAlign: 'left', padding: '80px 20px' }}>
        <h1>Category Not Found</h1>
        <p>The category you are looking for does not exist.</p>
        <Link to="/things-to-do" style={{ color: 'var(--color-primary)', fontWeight: 600 }}>
          &larr; Back to Things to Do
        </Link>
      </div>
    );
  }

  // Schema: CollectionPage
  const collectionSchema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: category.title,
    description: category.metaDescription,
    url: `https://comeseearizona.com/things-to-do/${category.slug}`,
  };

  // Schema: one TouristAttraction per place on the page
  const listingSchemas = category.groups.flatMap((g) => g.items).map((item: StatewideThing) => ({
    '@context': 'https://schema.org',
    '@type': 'TouristAttraction',
    name: item.name,
    description: item.detail,
    address: item.destination,
  }));

  // Schema: FAQPage
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: category.faqItems.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };

  return (
    <>
      <SEOHead
        title={`${category.title} | Come See Arizona`}
        description={category.metaDescription}
        canonical={`/things-to-do/${category.slug}`}
        schema={[collectionSchema, ...listingSchemas, ...(category.faqItems.length > 0 ? [faqSchema] : [])]}
        breadcrumbs={[
          { name: 'Home', url: '/' },
          { name: 'Things to Do', url: '/things-to-do' },
          { name: category.name, url: `/things-to-do/${category.slug}` },
        ]}
      />

      <PlaceGuide category={category} story={GUIDE_STORIES[category.slug]} parent={{ name: 'Things to Do', url: '/things-to-do' }} />
    </>
  );
}
