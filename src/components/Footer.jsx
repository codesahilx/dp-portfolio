import { site } from '../data/site';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <small>© {new Date().getFullYear()} {site.name} · {site.location}</small>
      </div>
    </footer>
  );
}
