function Skills() {
  return (
    <section id="skills" className="section-skill">
      <h2>Technologies I Work With</h2>

      <p className="sectionskill-paragragh">
        A solid technical toolkit honed through practical implementations and coursework.
      </p>

      <div className="skills-container">
        <div className="skills-box">
          <span className="skill-title">Languages</span>

          <div className="skills-list">
            <span>
              <i className="devicon-javascript-plain colored"></i> JavaScript
            </span>
            <span>
              <i className="devicon-python-plain colored"></i> Python
            </span>
            <span>
              <i className="devicon-java-plain colored"></i> Java
            </span>
            <span>
              <i className="devicon-cplusplus-plain colored"></i> C++
            </span>
          </div>
        </div>

        <div className="skills-box">
          <span className="skill-title">Frontend</span>

          <div className="skills-list">
            <span>
              <i className="devicon-html5-plain colored"></i> HTML5
            </span>
            <span>
              <i className="devicon-css3-plain colored"></i> CSS3
            </span>
            <span>
              <i className="devicon-react-original colored"></i> React
            </span>
            <span>
              <i className="devicon-tailwindcss-plain colored"></i> Tailwind CSS
            </span>
          </div>
        </div>

        <div className="skills-box">
          <span className="skill-title">Backend</span>

          <div className="skills-list">
            <span>
              <i className="devicon-nodejs-plain colored"></i> Node.js
            </span>
            <span>
              <i className="devicon-express-original"></i> Express.js
            </span>
            <span>
              <i className="fa-solid fa-network-wired"></i> REST APIs
            </span>
            <span>
              <i className="fa-solid fa-cubes"></i> MVC Patterns
            </span>
          </div>
        </div>

        <div className="skills-box">
          <span className="skill-title">Data &amp; Tools</span>

          <div className="skills-list">
            <span>
              <i className="devicon-mysql-plain colored"></i> MySQL
            </span>
            <span>
              <i className="devicon-postgresql-plain colored"></i> PostgreSQL
            </span>
            <span>
              <i className="devicon-git-plain colored"></i> Git
            </span>
            <span>
              <i className="devicon-github-original"></i> GitHub
            </span>
            <span>
              <i className="devicon-vscode-plain colored"></i> VS Code
            </span>
            <span>
              <i className="fa-solid fa-paper-plane"></i> Postman
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Skills;
