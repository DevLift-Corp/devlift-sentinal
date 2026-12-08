import { useState } from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';
const ACCESS_KEY =
  import.meta.env.VITE_WEB3FORMS_ACCESS_KEY ||
  'acb4ed74-0efc-461c-b9d0-15b4ee6c0005';
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const EMPTY_FORM = { name: '', email: '', message: '' };

export default function ContactSection() {
  const [leftRef, leftVisible] = useScrollAnimation();
  const [formRef, formVisible] = useScrollAnimation();

  const [formData, setFormData] = useState(EMPTY_FORM);
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const submitting = status === 'submitting';

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (status !== 'idle') {
      setStatus('idle');
      setErrorMessage('');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const name = formData.name.trim();
    const email = formData.email.trim();
    const message = formData.message.trim();

    if (!name || !email || !message) {
      setStatus('error');
      setErrorMessage('Please fill in your name, email address and message.');
      return;
    }

    if (!EMAIL_PATTERN.test(email)) {
      setStatus('error');
      setErrorMessage('Please enter a valid email address.');
      return;
    }

    setStatus('submitting');
    setErrorMessage('');

    try {
      const response = await fetch(WEB3FORMS_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: ACCESS_KEY,
          from_name: 'DevLift Website',
          subject: `New DevLift Inquiry from ${name}`,
          botcheck: '',
          name,
          email,
          message,
        }),
      });

      const result = await response.json().catch(() => ({}));
      if (!response.ok || result.success !== true) {
        throw new Error(result.message || 'Your message could not be delivered.');
      }

      setFormData(EMPTY_FORM);
      setStatus('success');
    } catch (error) {
      setStatus('error');
      setErrorMessage(error.message || 'Something went wrong while sending your message.');
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText('contactdevlift@gmail.com');
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section className="contact-section" id="contact">
      <div className="contact-section__container">
        {/* Left: Heading + Cubes */}
        <div
          ref={leftRef}
          className={`contact-section__left animate-left ${leftVisible ? 'visible' : ''}`}
        >
          <h2 className="contact-section__heading">Contact Us</h2>

          <p className="contact-section__tagline">ELEVATE. BUILD. SCALE.</p>

          <ul className="contact-section__links">
            <li>
              <a href="mailto:contactdevlift@gmail.com" className="contact-section__link">
                contactdevlift@gmail.com
              </a>
            </li>
            <li>
              <a
                href="https://github.com/DevLift-Corp"
                className="contact-section__link"
                target="_blank"
                rel="noopener noreferrer"
              >
                github.com/DevLift-Corp
              </a>
            </li>
          </ul>
        </div>

        {/* Right: Contact Form */}
        <div
          ref={formRef}
          className={`contact-section__right animate-right ${formVisible ? 'visible' : ''}`}
        >
          <form className="contact-form" onSubmit={handleSubmit} id="contact-form" noValidate>
            <h3 className="contact-form__title">Contact Form</h3>

            <div className="contact-form__group">
              <label htmlFor="contact-name" className="contact-form__label">
                Name
              </label>
              <input
                type="text"
                id="contact-name"
                name="name"
                className="contact-form__input"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="contact-form__group">
              <label htmlFor="contact-email" className="contact-form__label">
                Email address
              </label>
              <input
                type="email"
                id="contact-email"
                name="email"
                className="contact-form__input"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="contact-form__group">
              <label htmlFor="contact-message" className="contact-form__label">
                Leave a message
              </label>
              <textarea
                id="contact-message"
                name="message"
                className="contact-form__textarea"
                value={formData.message}
                onChange={handleChange}
                required
              />
            </div>

            <button
              type="submit"
              className="contact-form__submit"
              id="contact-submit"
              disabled={submitting}
              aria-busy={submitting}
            >
              {submitting ? (
                <>
                  <span className="contact-form__spinner" aria-hidden="true" />
                  Sending…
                </>
              ) : (
                'Submit'
              )}
            </button>

            {status === 'success' && (
              <p className="contact-form__status contact-form__status--success" role="status">
                Your message was sent to DevLift. We&apos;ll get back to you soon.
              </p>
            )}

            {status === 'error' && (
              <p className="contact-form__status contact-form__status--error" role="alert">
                {errorMessage}{' '}
                <a href="mailto:contactdevlift@gmail.com">
                  Email contactdevlift@gmail.com instead
                </a>
              </p>
            )}

            <p className="contact-form__note">
              Prefer email?{' '}
              <a className="contact-form__email" href="mailto:contactdevlift@gmail.com">
                contactdevlift@gmail.com
              </a>
              <button type="button" className="contact-form__copy" onClick={handleCopyEmail}>
                {copied ? 'Copied!' : 'Copy'}
              </button>
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
