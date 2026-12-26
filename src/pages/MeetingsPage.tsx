import StoryPage from '../components/StoryPage';
import { MEETINGS } from '../data/infoPages';
import { siteConfig } from '../data/siteConfig';

export default function MeetingsPage() {
  return (
    <StoryPage
      story={MEETINGS}
      url="/meetings"
      schema={{
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        name: MEETINGS.title,
        description: MEETINGS.lead,
        url: `${siteConfig.siteUrl}/meetings`,
        publisher: { '@type': 'Organization', name: siteConfig.siteName, url: siteConfig.siteUrl },
      }}
    />
  );
}
