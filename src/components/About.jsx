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
        <div className="info-card">
          <small>INSTITUTION</small>
          <p>Jimma University</p>
        </div>

        <div className="info-card">
          <small>ACADEMIC STATUS</small>
          <p>3rd Year Engineering</p>
        </div>

        <div className="info-card">
          <small>CORE FOCUS</small>
          <p>Full-Stack Development</p>
        </div>
      </div>
    </section>
  );
}

export default About;
