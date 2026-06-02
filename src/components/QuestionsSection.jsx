import { useState } from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const faqData = [
  {
    question: 'What is your website design process?',
    answer: 'We start with discovery and wireframing, followed by modern visual design. Then, we build the platform using React and Vite, adding high-fidelity animations, and finally optimize for SEO and performance before launch.',
  },
  {
    question: 'Are the websites mobile responsive?',
    answer: 'Yes, absolutely! Every website we build is fully optimized to look stunning and function seamlessly on all screens, from mobile phones to high-resolution desktops.',
  },
  {
    question: 'Can you integrate custom APIs?',
    answer: 'Yes, API integration is one of our core services. We connect your frontend seamlessly with third-party software, custom databases, payment gateways, and SaaS tools.',
  },
  {
    question: 'How do we get started?',
    answer: "Simply scroll down to 'Contact Us' or click on 'Work With Us' and fill out the form. Our team will review your requirements and reach out within 24 hours to schedule a kickoff session.",
  },
];

export default function QuestionsSection() {
  const [visualRef, visualVisible] = useScrollAnimation();
  const [infoRef, infoVisible] = useScrollAnimation();
  const [activeFaqIndex, setActiveFaqIndex] = useState(null);

  const toggleFaq = (index) => {
    setActiveFaqIndex(activeFaqIndex === index ? null : index);
  };

  return (
    <section className="questions-section" id="faq">
      <div className="questions-section__container">
        {/* Left: Grid visual in glass panel */}
        <div
          ref={visualRef}
          className={`questions-section__visual animate-left ${visualVisible ? 'visible' : ''}`}
        >
          <div className="questions-section__glass-panel">
            <div className="css-grid-3d">
              {[...Array(9)].map((_, i) => (
                <div key={i} className="css-grid-3d__cell" />
              ))}
            </div>
          </div>
        </div>

        {/* Right: Contact info & FAQ Accordion */}
        <div
          ref={infoRef}
          className={`questions-section__info animate-right ${infoVisible ? 'visible' : ''}`}
        >
          <h2 className="questions-section__title">Questions & FAQs</h2>

          {/* Accordion Panel */}
          <div className="faq-accordion">
            {faqData.map((item, index) => (
              <div
                key={index}
                className={`faq-item ${activeFaqIndex === index ? 'faq-item--active' : ''}`}
              >
                <button
                  className="faq-item__question"
                  onClick={() => toggleFaq(index)}
                  aria-expanded={activeFaqIndex === index}
                >
                  <span>{item.question}</span>
                  <span className="faq-item__icon-wrapper" aria-hidden="true">
                    <span className="faq-item__icon-line faq-item__icon-line--h"></span>
                    <span className="faq-item__icon-line faq-item__icon-line--v"></span>
                  </span>
                </button>
                <div className="faq-item__answer">
                  <p>{item.answer}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="questions-section__contact-list">
            {/* Location */}
            <div className="contact-item">
              <div className="contact-item__icon">
                <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/>
                </svg>
              </div>
              <div className="contact-item__text">
                logbessou, Douala,
                <br />
                hello@reallydevlift.com
              </div>
            </div>

            {/* WhatsApp */}
            <div className="contact-item">
              <div className="contact-item__icon">
                <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M6.62 10.79c1.44 2.83 3.76 5.15 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
                </svg>
              </div>
              <div className="contact-item__text">237-679-53-62-67</div>
            </div>

            {/* Facebook */}
            <div className="contact-item">
              <div className="contact-item__icon">
                <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c5.05-.5 9-4.76 9-9.95z"/>
                </svg>
              </div>
              <div className="contact-item__text">DevLift</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
