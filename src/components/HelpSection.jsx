import { useScrollAnimation } from '../hooks/useScrollAnimation';

const cards = [
  {
    title: 'Getting lost in the digital maze?',
    text: "At DevLift, we don't just offer a clear roadmap, we navigate the ins and outs of digital solutions alongside our clients.",
  },
  {
    title: 'Frustrated with cut-and-paste models?',
    text: "Every business is different. That's why we conceptualize digital solution tailor-made for your company and its specific and evolving needs.",
  },
  {
    title: "Feeling like you're left in the dark?",
    text: 'We work with complete transparency, and provide real-time updates through intuitive dashboards and a dedicated team.',
  },
];

export default function HelpSection() {
  const [titleRef, titleVisible] = useScrollAnimation();
  const [card1Ref, card1Visible] = useScrollAnimation();
  const [card2Ref, card2Visible] = useScrollAnimation();
  const [card3Ref, card3Visible] = useScrollAnimation();

  const cardRefs = [
    [card1Ref, card1Visible],
    [card2Ref, card2Visible],
    [card3Ref, card3Visible],
  ];

  return (
    <section className="help-section" id="help">
      <div className="help-section__bg" />

      <h2
        ref={titleRef}
        className={`help-section__title animate-on-scroll ${titleVisible ? 'visible' : ''}`}
      >
        Get a website doesn&apos;t have to be difficult.
        <br />
        <strong>We&apos;re here to help.</strong>
      </h2>

      <div className="help-section__cards">
        {cards.map((card, index) => (
          <div
            key={index}
            ref={cardRefs[index][0]}
            className={`help-card animate-on-scroll ${cardRefs[index][1] ? 'visible' : ''}`}
            style={{ transitionDelay: `${index * 0.15}s` }}
          >
            <h3 className="help-card__title">{card.title}</h3>
            <p className="help-card__text">{card.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
