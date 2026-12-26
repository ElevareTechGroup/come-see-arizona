import StoryPage from '../components/StoryPage';
import { TOURIST_INFO } from '../data/infoPages';
import { siteConfig } from '../data/siteConfig';

export default function TouristInfoPage() {
  return (
    <StoryPage
      story={TOURIST_INFO}
      url="/tourist-info"
      schema={{
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        name: TOURIST_INFO.title,
        description: TOURIST_INFO.lead,
        url: `${siteConfig.siteUrl}/tourist-info`,
        publisher: { '@type': 'Organization', name: siteConfig.siteName, url: siteConfig.siteUrl },
      }}
    />
  );
}
