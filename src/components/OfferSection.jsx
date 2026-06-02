import { useScrollAnimation } from '../hooks/useScrollAnimation';

const services = [
  'Website Building',
  'API Integration',
  'Mobile Development',
  'SEO',
];

export default function OfferSection() {
  const [titleRef, titleVisible] = useScrollAnimation();
  const [servicesRef, servicesVisible] = useScrollAnimation();
  const [imageRef, imageVisible] = useScrollAnimation();

  return (
    <section className="offer-section" id="services">
      <div className="offer-section__container">
        <h2
          ref={titleRef}
          className={`offer-section__title animate-left ${titleVisible ? 'visible' : ''}`}
        >
          What we offer
        </h2>

        <div className="offer-section__content">
          {/* Service buttons */}
          <div
            ref={servicesRef}
            className={`offer-section__services animate-left ${servicesVisible ? 'visible' : ''}`}
          >
            {services.map((service, index) => (
              <button
                key={index}
                className="service-btn"
                style={{ transitionDelay: `${index * 0.1}s` }}
                id={`service-${service.toLowerCase().replace(/\s+/g, '-')}`}
              >
                {service}
              </button>
            ))}
          </div>

          {/* Tablet image */}
          <div
            ref={imageRef}
            className={`offer-section__visual animate-right ${imageVisible ? 'visible' : ''}`}
          >
            <img
              src="/images/tablet-website.png"
              alt="Tablet showing a website design by DevLift"
              className="offer-section__tablet"
              loading="lazy"
            />
            <div className="offer-section__3d-decor">
              <img
                src="/images/blue-3d-abstract.png"
                alt=""
                aria-hidden="true"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
