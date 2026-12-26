import { findPhoto, licenseUrl, photoPage, photoSrcSet } from '../data/photos';

interface PhotoProps {
  src: string;
  alt?: string;
  className?: string;
  sizes?: string;
  /** Show the place and photographer on the picture. Used on page heroes. */
  credit?: boolean;
  priority?: boolean;
}

/**
 * Renders a picture from the photo library with responsive sizes. The alt text
 * comes from the library, so it always describes what is actually pictured.
 */
export default function Photo({ src, alt, className, sizes = '(max-width: 768px) 100vw, 640px', credit, priority }: PhotoProps) {
  const photo = findPhoto(src);
  const license = photo ? licenseUrl(photo.license) : undefined;
  return (
    <>
      <img
        src={src}
        srcSet={photo ? photoSrcSet(photo) : undefined}
        sizes={photo ? sizes : undefined}
        alt={photo?.place ?? alt ?? ''}
        className={className}
        loading={priority ? undefined : 'lazy'}
        fetchPriority={priority ? 'high' : undefined}
        decoding="async"
      />
      {credit && photo && (
        <p className="photo-credit">
          <span className="photo-credit-place">{photo.place}</span>{' '}
          <a href={photoPage(photo)}>Photo: {photo.credit}</a>
          {license ? <>{', '}<a href={license}>{photo.license}</a></> : <>, {photo.license.toLowerCase()}</>}
        </p>
      )}
    </>
  );
}
