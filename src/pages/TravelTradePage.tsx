import StoryPage from '../components/StoryPage';
import { TRAVEL_TRADE } from '../data/infoPages';
import { siteConfig } from '../data/siteConfig';

export default function TravelTradePage() {
  return (
    <StoryPage
      story={TRAVEL_TRADE}
      url="/travel-trade"
      schema={{
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        name: TRAVEL_TRADE.title,
        description: TRAVEL_TRADE.lead,
        url: `${siteConfig.siteUrl}/travel-trade`,
        publisher: { '@type': 'Organization', name: siteConfig.siteName, url: siteConfig.siteUrl },
      }}
    />
  );
}
