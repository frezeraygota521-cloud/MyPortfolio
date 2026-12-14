import { skills } from "../data/portfolioData";
import { useReveal } from "../hooks/useReveal";

export default function Skills() {
  const { ref, isVisible } = useReveal();

  return (
    <section
      ref={ref}
      className={`skills reveal${isVisible ? " active" : ""}`}
      id="skills"
    >
      <div className="skills-content">
        <div className="skills-header">
          <p className="section-label">MY EXPERTISE</p>
          <h2>My Skills</h2>
          <p className="skills-description">
            Technologies I use to build and improve websites.
          </p>
        </div>

        <div className="skills-list">
          {skills.map((skill) => (
            <div className="skill-card" key={skill.name}>
              <img src={skill.image} alt={skill.alt} />
              <h3>{skill.name}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
