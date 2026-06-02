import { useScrollAnimation } from '../hooks/useScrollAnimation';

const testimonials = [
  {
    text: 'Their creativity, attention to detail, and ability to bring our vision to life made us feel like we finally had a partner who got it.',
    author: 'Bakoa Blessing, Owner Blessing Shipping Agency',
  },
  {
    text: 'The team at Creative Studio + Lab took our scattered ideas and turned them into a polished, cohesive brand identity.',
    author: 'Achinelle, Founder of Bridge Foundation',
  },
  {
    text: "I've worked with other agencies before, but Creative Studio + Lab delivered fresh, creative concepts that blew us away.",
    author: "Gabriel Shelby, Owner Shely's Ware",
  },
];

export default function TestimonialsSection() {
  const [titleRef, titleVisible] = useScrollAnimation();
  const [gridRef, gridVisible] = useScrollAnimation();

  return (
    <section className="testimonials-section" id="testimonials">
      <div className="testimonials-section__container">
        <h2
          ref={titleRef}
          className={`testimonials-section__title animate-left ${titleVisible ? 'visible' : ''}`}
        >
          What Customers Say
        </h2>

        <div
          ref={gridRef}
          className={`testimonials-section__grid animate-on-scroll ${gridVisible ? 'visible' : ''}`}
        >
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="testimonial-card"
              style={{ transitionDelay: `${index * 0.15}s` }}
            >
              <p className="testimonial-card__text">{testimonial.text}</p>
              <p className="testimonial-card__author">{testimonial.author}</p>
            </div>
          ))}
        </div>

        {/* Decorative glass shapes */}
        <div className="testimonials-section__glass-decor">
          <div className="glass-shape glass-shape--1" />
          <div className="glass-shape glass-shape--2" />
        </div>
      </div>
    </section>
  );
}
