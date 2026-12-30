import type { SkillCategory } from '../types/portfolio';

const skillCategories: SkillCategory[] = [
  {
    title: 'Languages',
    skills: [
      { name: 'JavaScript', iconClass: 'devicon-javascript-plain colored' },
      { name: 'Python', iconClass: 'devicon-python-plain colored' },
      { name: 'Java', iconClass: 'devicon-java-plain colored' },
      { name: 'C++', iconClass: 'devicon-cplusplus-plain colored' },
    ],
  },
  {
    title: 'Frontend',
    skills: [
      { name: 'HTML5', iconClass: 'devicon-html5-plain colored' },
      { name: 'CSS3', iconClass: 'devicon-css3-plain colored' },
      { name: 'React', iconClass: 'devicon-react-original colored' },
      { name: 'Tailwind CSS', iconClass: 'devicon-tailwindcss-plain colored' },
    ],
  },
  {
    title: 'Backend',
    skills: [
      { name: 'Node.js', iconClass: 'devicon-nodejs-plain colored' },
      { name: 'Express.js', iconClass: 'devicon-express-original' },
      { name: 'REST APIs', iconClass: 'fa-solid fa-network-wired' },
      { name: 'MVC Patterns', iconClass: 'fa-solid fa-cubes' },
    ],
  },
  {
    title: 'Data & Tools',
    skills: [
      { name: 'MySQL', iconClass: 'devicon-mysql-plain colored' },
      { name: 'PostgreSQL', iconClass: 'devicon-postgresql-plain colored' },
      { name: 'Git', iconClass: 'devicon-git-plain colored' },
      { name: 'GitHub', iconClass: 'devicon-github-original' },
      { name: 'VS Code', iconClass: 'devicon-vscode-plain colored' },
      { name: 'Postman', iconClass: 'fa-solid fa-paper-plane' },
    ],
  },
];

function Skills() {
  return (
    <section id="skills" className="section-skill">
      <h2>Technologies I Work With</h2>

      <p className="sectionskill-paragragh">
        A solid technical toolkit honed through practical implementations and coursework.
      </p>

      <div className="skills-container">
        {skillCategories.map((category) => (
          <div key={category.title} className="skills-box">
            <span className="skill-title">{category.title}</span>

            <div className="skills-list">
              {category.skills.map((skill) => (
                <span key={skill.name}>
                  <i className={skill.iconClass}></i> {skill.name}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;
