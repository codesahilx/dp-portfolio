import { site, hasInstagram } from '../data/site';
import styles from './Contact.module.css';

export default function Contact() {
  function handleSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const body = [
      `Name: ${data.get('name')}`,
      `Email: ${data.get('email')}`,
      '',
      String(data.get('message') || ''),
    ].join('\n');
    const subject = `Photography enquiry — ${site.name}`;

    window.location.href = `mailto:${site.contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  return (
    <section id="contact" className={`container ${styles.section}`} aria-labelledby="contact-heading">
      <div className={styles.sectionHead}>
        <h2 id="contact-heading" className={styles.title}>Contact</h2>
      </div>

      <div className={styles.columns}>
        <div className={styles.direct}>
          <a
            href={site.contact.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.whatsapp}
          >
            Message on WhatsApp <span aria-hidden="true">→</span>
          </a>
          <a href={`mailto:${site.contact.email}`} className={styles.item}>
            {site.contact.email}
          </a>
          <span className={styles.item}>{site.contact.phoneDisplay}</span>
          {hasInstagram && (
            <a href={site.contact.instagram} target="_blank" rel="noopener noreferrer" className={styles.item}>
              {site.contact.instagramHandle}
            </a>
          )}
          <span className={styles.item}>{site.address}</span>
        </div>

        <form className={styles.form} onSubmit={handleSubmit} aria-describedby="email-form-note">
          <p className={styles.formNote} id="email-form-note">
            Share a few details and your email app will open with a message draft.
          </p>

          <label className={styles.field}>
            <span>Name</span>
            <input name="name" type="text" placeholder="Your name" required autoComplete="name" />
          </label>

          <label className={styles.field}>
            <span>Email</span>
            <input
              name="email"
              type="email"
              placeholder="you@example.com"
              required
              autoComplete="email"
              spellCheck={false}
            />
          </label>

          <label className={styles.field}>
            <span>Message</span>
            <textarea
              name="message"
              rows="4"
              placeholder="Tell Dinesh what you have in mind…"
              required
            />
          </label>

          <button type="submit" className={styles.submit}>Open email draft</button>
        </form>
      </div>
    </section>
  );
}
