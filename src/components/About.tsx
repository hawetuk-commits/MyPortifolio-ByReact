import type { InfoCardItem } from '../types/portfolio';

const infoCards: InfoCardItem[] = [
  { label: 'INSTITUTION', value: 'Jimma University' },
  { label: 'ACADEMIC STATUS', value: '3rd Year Engineering' },
  { label: 'CORE FOCUS', value: 'Full-Stack Development' },
];

function About() {
  return (
    <section id="about" className="section-about">
      <h2>About Me</h2>

      <p className="about-text">
        I&apos;m Hawetu Kibru, a third-year Software Engineering student at Jimma University. I
        enjoy building practical digital solutions, exploring web technologies, and improving my
        programming skills through academic and personal projects.
      </p>

      <div className="information-container">
        {infoCards.map((card) => (
          <div key={card.label} className="info-card">
            <small>{card.label}</small>
            <p>{card.value}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default About;
