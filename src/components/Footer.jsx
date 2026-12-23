import { site, hasInstagram } from '../data/site';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <small>© {new Date().getFullYear()} {site.name} · {site.location}</small>
        <nav className={styles.links} aria-label="Social links">
          {hasInstagram && (
            <a href={site.contact.instagram} target="_blank" rel="noopener noreferrer">
              Instagram
            </a>
          )}
          <a href={site.contact.whatsappUrl} target="_blank" rel="noopener noreferrer">
            WhatsApp
          </a>
        </nav>
      </div>
    </footer>
  );
}
