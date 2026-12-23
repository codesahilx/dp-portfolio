import { site, hasInstagram } from '../data/site';
import { aboutPortrait } from '../data/photos';
import PhotoImage from '../components/PhotoImage';
import styles from './Hero.module.css';

export default function Hero() {
  const [firstName, lastName] = site.name.split(' ');

  return (
    <section className={styles.hero} aria-label="Introduction">
      <div className={`container ${styles.heroInner}`}>
        <div className={styles.introText}>
          <div className={styles.nameBlock}>
            <p className={styles.eyebrow}>Malad East · Mumbai</p>
            <h1 className={styles.name}>
              <span>{firstName}</span>
              <span>{lastName}</span>
            </h1>
            <p className={styles.tagline}>{site.tagline}</p>
            <div className={styles.links}>
              <a href="#work" className={styles.secondaryLink}>
                View work <span className="arrow" aria-hidden="true">→</span>
              </a>
              <a
                href={site.contact.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.primaryLink}
              >
                Enquire on WhatsApp <span className="arrow" aria-hidden="true">→</span>
              </a>
            </div>
          </div>

          <ul className={styles.details}>
            {hasInstagram && (
              <li>
                <span className={styles.detailLabel}>Instagram</span>
                <a
                  href={site.contact.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {site.contact.instagramHandle}
                </a>
              </li>
            )}
            <li>
              <span className={styles.detailLabel}>WhatsApp</span>
              <a
                href={site.contact.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                {site.contact.phoneDisplay}
              </a>
            </li>
          </ul>
        </div>

        <figure className={styles.portrait}>
          <PhotoImage
            photo={aboutPortrait}
            sizes="(max-width: 800px) 72vw, 45vw"
            eager
            className={styles.portraitImg}
          />
        </figure>
      </div>
    </section>
  );
}
