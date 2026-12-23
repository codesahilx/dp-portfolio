import { site } from '../data/site';
import styles from './Pricing.module.css';

export default function Pricing() {
  return (
    <section id="pricing" className={`container ${styles.section}`} aria-labelledby="pricing-heading">
      <div className={styles.sectionHead}>
        <h2 id="pricing-heading" className={styles.title}>Pricing</h2>
      </div>

      <ul className={styles.rows}>
        {site.services.map((service) => (
          <li key={service.name} className={styles.row}>
            <span>{service.name}</span>
            <span className={styles.price}>{service.price}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
