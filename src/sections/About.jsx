import { site } from '../data/site';
import styles from './About.module.css';

const gear = [
  { label: 'Camera', items: ['Canon EOS R6'] },
  { label: 'Lenses', items: ['RF 85mm f/1.4', 'RF 50mm f/1.8', 'RF 35mm f/1.4', 'EF 24-70mm f/2.8'] },
  { label: 'Lighting', items: ['Godox AD200 Pro', 'Octabox', 'Godox Flash', 'LCR', 'Simpex g20 led light'] },
];

export default function About() {
  return (
    <section id="about" className={`container ${styles.section}`} aria-labelledby="about-heading">
      <div className={styles.sectionHead}>
        <h2 id="about-heading" className={styles.title}>About</h2>
      </div>

      <div className={styles.columns}>
        <div className={styles.story}>
          {site.about.map((line, i) => (
            <p key={i} className={styles.line}>{line}</p>
          ))}
        </div>

        <div className={styles.gear}>
          <h3 className={styles.gearTitle}>Gear</h3>
          <p className={styles.gearNote}>Owns his camera and lighting setup.</p>
          <ul className={styles.gearList}>
            {gear.map((group) => (
              <li key={group.label} className={styles.gearRow}>
                <span className={styles.gearLabel}>{group.label}</span>
                <span className={styles.gearItems}>{group.items.join(', ')}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
