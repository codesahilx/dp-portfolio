import { site } from '../data/site';
import styles from './Pricing.module.css';

export default function Pricing() {
  return (
    <section id="pricing" className={`container ${styles.section}`} aria-labelledby="pricing-heading">
      <div className={styles.sectionHead}>
        <h2 id="pricing-heading" className={styles.title}>Pricing</h2>
      </div>

      <p className={styles.intro}>
        For event details and availability, get in touch.
      </p>

      <ul className={styles.rows}>
        {site.services.map((service) => (
          <li key={service.name} className={styles.row}>
            <span>{service.name}</span>
            <span className={styles.price}>{service.price}</span>
          </li>
        ))}
      </ul>

      <a
        href={site.contact.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={styles.enquiryLink}
      >
        Ask about your date <span aria-hidden="true">→</span>
      </a>
    </section>
  );
}
