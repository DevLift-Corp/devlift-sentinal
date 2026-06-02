import { useScrollAnimation } from '../hooks/useScrollAnimation';

export default function PresenceSection() {
  const [leftRef, leftVisible] = useScrollAnimation();
  const [centerRef, centerVisible] = useScrollAnimation();
  const [rightRef, rightVisible] = useScrollAnimation();

  return (
    <section className="presence-section" id="presence">
      <div className="presence-section__container">
        {/* Left image */}
        <div
          ref={leftRef}
          className={`presence-section__image-left animate-left ${leftVisible ? 'visible' : ''}`}
        >
          <img
            src="/images/person-holding-papers.png"
            alt="Business professional holding documents"
            loading="lazy"
          />
        </div>

        {/* Center text */}
        <div
          ref={centerRef}
          className={`presence-section__center animate-on-scroll ${centerVisible ? 'visible' : ''}`}
        >
          <h2 className="presence-section__title">
            Grow your
            <span className="presence-section__title-highlight">presence.</span>
          </h2>
          <p className="presence-section__description">
            We&apos;ll help put your company on the digital map, through websites.
          </p>
        </div>

        {/* Right image */}
        <div
          ref={rightRef}
          className={`presence-section__image-right animate-right ${rightVisible ? 'visible' : ''}`}
        >
          <div className="presence-section__glass-frame">
            <img
              src="/images/woman-speaking.png"
              alt="Professional woman speaking at an event"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
