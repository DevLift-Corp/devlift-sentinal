import { useState } from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

export default function ContactSection() {
  const [leftRef, leftVisible] = useScrollAnimation();
  const [formRef, formVisible] = useScrollAnimation();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [copied, setCopied] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`DevLift enquiry from ${formData.name}`);
    const body = encodeURIComponent(
      `${formData.message}\n\n— ${formData.name}\n${formData.email}`
    );
    window.location.href = `mailto:contactdevlift@gmail.com?subject=${subject}&body=${body}`;
    setFormData({ name: '', email: '', message: '' });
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
          <form className="contact-form" onSubmit={handleSubmit} id="contact-form">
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

            <button type="submit" className="contact-form__submit" id="contact-submit">
              Submit
            </button>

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
