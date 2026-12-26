import SEOHead from '../components/seo/SEOHead';
import { PHOTOS, licenseUrl, photoPage } from '../data/photos';

const photos = Object.values(PHOTOS).sort((a, b) => a.place.localeCompare(b.place));

export default function PhotoCreditsPage() {
  return (
    <main className="credits-page">
      <SEOHead
        title="Photo Credits | Come See Arizona"
        description="Who took the photographs on Come See Arizona, where each one was taken and the license it is shared under."
        canonical="/photo-credits"
        breadcrumbs={[{ name: 'Home', url: '/' }, { name: 'Photo Credits', url: '/photo-credits' }]}
      />
      <h1>Photo credits</h1>
      <p>
        Every photograph on this site is a real picture of the place it names. Nearly all
        come from Wikimedia Commons, where photographers and public agencies share their work, and one
        comes from Flickr. We resized them,
        and some are cropped to fit the page. Thank you to everyone listed here.
      </p>
      <ul>
        {photos.map(photo => {
          const license = licenseUrl(photo.license);
          return (
            <li key={photo.path + photo.place}>
              <a href={photoPage(photo)}>{photo.place}</a>
              <span>{photo.credit}</span>
              {license ? <a href={license}>{photo.license}</a> : <span>{photo.license}</span>}
            </li>
          );
        })}
      </ul>
    </main>
  );
}
