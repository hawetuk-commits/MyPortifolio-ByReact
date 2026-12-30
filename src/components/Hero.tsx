import profileImg from '../assets/images/hawiye.jpg';

function Hero() {
  return (
    <section className="section-introduction">
      <div className="sectionintroduction-leftside">
        <div className="greeting">I&apos;m Hawetu Kibru</div>

        <h1>Software Engineering Student</h1>

        <p className="role">Full-Stack Web Developer &amp; Systems Analyst</p>

        <p className="role-description">
          Passionate about engineering reliable web applications and practical digital solutions
          that bridge technical functionality with purposeful design.
        </p>

        <div className="role-buttons">
          <a href="#projects" className="role-button-one">
            View My Projects &rarr;
          </a>
          <a href="#contact" className="role-button-two">
            Contact Me
          </a>
        </div>
      </div>

      <div className="sectionintroduction-rightside">
        <div className="profile-container">
          <img src={profileImg} alt="Hawetu Kibru" className="profile-img" />

          <div className="profile-bottom">
            <span className="university-name">Jimma University</span>
            <span className="status">B.Sc. In Progress</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
