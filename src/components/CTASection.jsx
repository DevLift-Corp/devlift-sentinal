import { useScrollAnimation } from '../hooks/useScrollAnimation';

export default function CTASection() {
  const [contentRef, contentVisible] = useScrollAnimation();
  const [imageRef, imageVisible] = useScrollAnimation();

  return (
    <section className="cta-section" id="cta">
      <div className="cta-section__container">
        {/* Left: CTA content */}
        <div
          ref={contentRef}
          className={`cta-section__content animate-left ${contentVisible ? 'visible' : ''}`}
        >
          <h2 className="cta-section__title">
            Make your
            <br />
            mark in the
            <br />
            digital world
          </h2>
          <a className="cta-section__button" id="cta-work-with-us" href="#contact">
            Work With Us
          </a>

          <p className="cta-section__tagline">ELEVATE. BUILD. SCALE.</p>

          <div className="cta-section__links">
            <a href="mailto:contactdevlift@gmail.com" className="cta-section__link">
              contactdevlift@gmail.com
            </a>
            <a
              href="https://github.com/DevLift-Corp"
              className="cta-section__link"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
            <a
              href="https://devlift-sentinal-psi.vercel.app/"
              className="cta-section__link"
              target="_blank"
              rel="noopener noreferrer"
            >
              Live Site
            </a>
          </div>
        </div>

        {/* Right: Laptop image */}
        <div
          ref={imageRef}
          className={`cta-section__visual animate-right ${imageVisible ? 'visible' : ''}`}
        >
          <img
            src="/images/laptop-mockup.png"
            alt="DevLift portfolio on a laptop"
            className="cta-section__laptop"
            loading="lazy"
          />
          <div className="cta-section__3d-element">
            <img
              src="/images/blue-3d-abstract.png"
              alt=""
              aria-hidden="true"
            />
          </div>
          <div className="cta-section__sphere" />
        </div>
      </div>
    </section>
  );
}
