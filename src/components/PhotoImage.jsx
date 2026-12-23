import { getImageSources } from '../data/photos';

export default function PhotoImage({
  photo,
  sizes = '100vw',
  eager = false,
  className,
}) {
  const { avifSet, webpSet, fallback } = getImageSources(photo);
  const isPlaceholder = photo.file.endsWith('.svg');

  const img = (
    <img
      src={fallback}
      alt={photo.alt}
      width={photo.width}
      height={photo.height}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      fetchPriority={eager ? 'high' : undefined}
      sizes={sizes}
      className={className}
    />
  );

  if (isPlaceholder) return img;

  return (
    <picture>
      <source type="image/avif" srcSet={avifSet} sizes={sizes} />
      <source type="image/webp" srcSet={webpSet} sizes={sizes} />
      {img}
    </picture>
  );
}
