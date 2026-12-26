import StoryPage from '../components/StoryPage';
import { ABOUT } from '../data/infoPages';
import { siteConfig } from '../data/siteConfig';

export default function AboutArizonaTourismPage() {
  return (
    <StoryPage
      story={ABOUT}
      url="/about-arizona-tourism"
      schema={{
        '@context': 'https://schema.org',
        '@type': 'AboutPage',
        name: ABOUT.title,
        description: ABOUT.lead,
        url: `${siteConfig.siteUrl}/about-arizona-tourism`,
        publisher: { '@type': 'Organization', name: siteConfig.siteName, url: siteConfig.siteUrl },
      }}
    />
  );
}
