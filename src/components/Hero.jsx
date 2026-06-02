import { useScrollAnimation } from '../hooks/useScrollAnimation';

export default function Hero() {
  const [panelRef, panelVisible] = useScrollAnimation({ threshold: 0.1 });
  const [imageRef, imageVisible] = useScrollAnimation({ threshold: 0.1 });

  return (
    <section className="hero" id="hero">
      <div className="hero__bg-gradient" />

      <div className="hero__container">
        {/* Left: Glass Panel with Content */}
        <div className="hero__content">
          <div
            ref={panelRef}
            className={`hero__glass-panel animate-on-scroll ${panelVisible ? 'visible' : ''}`}
          >
            <h1 className="hero__title">
              Let&apos;s get
              <span className="hero__title-bold">digital</span>
            </h1>
            <p className="hero__subtitle">
              Our new digital marketing packages are here
            </p>
            <button className="hero__cta" id="hero-learn-more">
              Learn More
            </button>
          </div>
        </div>

        {/* Right: Laptop Image + 3D Element */}
        <div className="hero__image-wrapper">
          <div
            ref={imageRef}
            className={`animate-right ${imageVisible ? 'visible' : ''}`}
          >
            <img
              src="/images/laptop-mockup.png"
              alt="DevLift digital marketing portfolio displayed on a laptop"
              className="hero__laptop-image"
              loading="eager"
            />
          </div>
          <div className="hero__3d-element">
            <img
              src="/images/blue-3d-abstract.png"
              alt=""
              aria-hidden="true"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
