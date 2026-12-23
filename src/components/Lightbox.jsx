import { useEffect, useRef, useCallback } from 'react';
import PhotoImage from './PhotoImage';
import styles from './Lightbox.module.css';

export default function Lightbox({ photos, index, onClose, onNavigate }) {
  const dialogRef = useRef(null);
  const touchStart = useRef(null);
  const photo = photos[index];

  const goPrev = useCallback(() => {
    onNavigate((index - 1 + photos.length) % photos.length);
  }, [index, photos.length, onNavigate]);

  const goNext = useCallback(() => {
    onNavigate((index + 1) % photos.length);
  }, [index, photos.length, onNavigate]);

  useEffect(() => {
    const previousFocus = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    dialogRef.current?.focus();

    function onKeyDown(e) {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowLeft') goPrev();
      else if (e.key === 'ArrowRight') goNext();
      else if (e.key === 'Tab' && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll(
          'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])'
        );
        if (focusables.length === 0) {
          e.preventDefault();
          return;
        }
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    }

    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus?.();
    };
  }, [onClose, goPrev, goNext]);

  function onTouchStart(e) {
    touchStart.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
  }

  function onTouchEnd(e) {
    if (!touchStart.current) return;
    const dx = e.changedTouches[0].clientX - touchStart.current.x;
    const dy = e.changedTouches[0].clientY - touchStart.current.y;
    touchStart.current = null;
    // Horizontal swipe only
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.2) {
      if (dx < 0) goNext();
      else goPrev();
    }
  }

  return (
    <div
      className={styles.backdrop}
      role="dialog"
      aria-modal="true"
      aria-label={`${photo.title} — photograph ${index + 1} of ${photos.length}`}
      ref={dialogRef}
      tabIndex={-1}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className={styles.bar}>
        <span className={styles.counter}>
          {String(index + 1).padStart(2, '0')} / {String(photos.length).padStart(2, '0')}
        </span>
        <button type="button" className={styles.close} onClick={onClose} aria-label="Close lightbox">
          Close
        </button>
      </div>

      <div className={styles.stage}>
        <button
          type="button"
          className={`${styles.nav} ${styles.prev}`}
          onClick={goPrev}
          aria-label="Previous photograph"
        >
          <span aria-hidden="true">←</span>
        </button>

        <figure className={styles.figure}>
          <PhotoImage
            key={photo.id}
            photo={photo}
            sizes="(max-width: 700px) 100vw, 85vw"
            className={styles.image}
            eager
          />
          <figcaption className={styles.caption}>
            <span className={styles.title}>{photo.title}</span>
            {photo.location && <span className={styles.location}>{photo.location}</span>}
          </figcaption>
        </figure>

        <button
          type="button"
          className={`${styles.nav} ${styles.next}`}
          onClick={goNext}
          aria-label="Next photograph"
        >
          <span aria-hidden="true">→</span>
        </button>
      </div>
    </div>
  );
}
