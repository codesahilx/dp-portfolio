import { useState } from 'react';
import { galleryPhotos, categories } from '../data/photos';
import PhotoImage from '../components/PhotoImage';
import Lightbox from '../components/Lightbox';
import styles from './Work.module.css';

const VISIBLE_STEP = 9;

export default function Work() {
  const [category, setCategory] = useState('All');
  const [visibleCount, setVisibleCount] = useState(VISIBLE_STEP);
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const filtered = category === 'All'
    ? galleryPhotos
    : galleryPhotos.filter((p) => p.category === category);
  const shown = filtered.slice(0, visibleCount);

  return (
    <section id="work" className={`container ${styles.section}`} aria-labelledby="work-heading">
      <div className={styles.sectionHead}>
        <h2 id="work-heading" className={styles.title}>Work</h2>
        <span className="section-label">
          {String(filtered.length).padStart(2, '0')} photographs
        </span>
      </div>

      <p className={styles.intro}>
        A selection of traditional and candid photographs.
      </p>

      <div className={styles.filters} role="group" aria-label="Filter photographs by category">
        {categories.map((cat) => {
          const active = cat === category;
          return (
            <button
              key={cat}
              type="button"
              className={`${styles.filter} ${active ? styles.active : ''}`}
              aria-pressed={active}
              onClick={() => {
                setCategory(cat);
                setVisibleCount(VISIBLE_STEP);
                setLightboxIndex(null);
              }}
            >
              {cat}
            </button>
          );
        })}
        <span className={styles.count}>
          {String(shown.length).padStart(2, '0')} / {String(filtered.length).padStart(2, '0')}
        </span>
      </div>

      <div className={styles.grid}>
        {shown.map((photo, index) => (
          <figure key={photo.id} className={styles.item}>
            <button
              type="button"
              className={styles.trigger}
              onClick={() => setLightboxIndex(index)}
              aria-label={`Open ${photo.title}, ${photo.location}`}
            >
              <PhotoImage
                photo={photo}
                sizes="(max-width: 640px) 100vw, (max-width: 1000px) 50vw, 25vw"
                className={styles.image}
              />
            </button>
            <figcaption className={styles.caption}>
              <span>{photo.title}</span>
              {photo.location && <span>{photo.location}</span>}
            </figcaption>
          </figure>
        ))}
      </div>

      {filtered.length > shown.length && (
        <div className={styles.more}>
          <button
            type="button"
            className="text-link"
            onClick={() => setVisibleCount((count) => count + VISIBLE_STEP)}
          >
            Load more photos <span className="arrow" aria-hidden="true">→</span>
          </button>
        </div>
      )}

      {lightboxIndex !== null && (
        <Lightbox
          photos={shown}
          index={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onNavigate={setLightboxIndex}
        />
      )}
    </section>
  );
}
