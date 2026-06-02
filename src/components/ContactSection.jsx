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

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Form submission logic would go here
    alert('Thank you for your message! We\'ll get back to you soon.');
    setFormData({ name: '', email: '', message: '' });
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
          </form>
        </div>
      </div>
    </section>
  );
}
