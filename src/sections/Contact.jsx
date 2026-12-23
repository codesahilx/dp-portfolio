import { useState } from 'react';
import { site, hasInstagram } from '../data/site';
import styles from './Contact.module.css';

const FORM_ENDPOINT = 'https://api.web3forms.com/submit';

export default function Contact() {
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error
  const [errorMessage, setErrorMessage] = useState('');

  async function handleSubmit(e) {
    e.preventDefault();
    if (!site.web3formsAccessKey) {
      setStatus('error');
      setErrorMessage('Please reach out on WhatsApp or email instead.');
      return;
    }

    const form = e.currentTarget;
    const data = new FormData(form);
    data.append('access_key', site.web3formsAccessKey);
    data.append('subject', `Enquiry for ${site.name}`);

    setStatus('sending');
    setErrorMessage('');

    try {
      const response = await fetch(FORM_ENDPOINT, { method: 'POST', body: data });
      const result = await response.json();
      if (response.ok && result.success) {
        form.reset();
        setStatus('sent');
      } else {
        setStatus('error');
        setErrorMessage(result.message || 'Could not send your message. Please try WhatsApp or email.');
      }
    } catch {
      setStatus('error');
      setErrorMessage('Could not send your message. Please try WhatsApp or email.');
    }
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
            WhatsApp <span aria-hidden="true">→</span>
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

        <form className={styles.form} onSubmit={handleSubmit}>
          <label className={styles.field}>
            <span>Name</span>
            <input name="name" type="text" required autoComplete="name" />
          </label>

          <label className={styles.field}>
            <span>Email</span>
            <input name="email" type="email" required autoComplete="email" />
          </label>

          <label className={styles.field}>
            <span>Message</span>
            <textarea name="message" rows="4" required />
          </label>

          <div className={styles.actions}>
            <button type="submit" className={styles.submit} disabled={status === 'sending'}>
              {status === 'sending' ? 'Sending…' : 'Send enquiry'}
            </button>
            {status === 'sent' && <p className={styles.sent} role="status">Message sent.</p>}
            {status === 'error' && <p className={styles.error} role="alert">{errorMessage}</p>}
          </div>
        </form>
      </div>
    </section>
  );
}
