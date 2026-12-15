import { skills } from "../data/portfolioData";
import { useReveal } from "../hooks/useReveal";

const loopGroup = [...skills, ...skills];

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

        <div className="skills-marquee">
          <div className="skills-track">
            {[0, 1].map((groupIndex) => (
              <div
                className="skills-group"
                key={groupIndex}
                aria-hidden={groupIndex === 1}
              >
                {loopGroup.map((skill, idx) => {
                  const isDuplicateInFirstGroup =
                    groupIndex === 0 && idx >= skills.length;
                  return (
                    <div
                      className="skill-card"
                      key={`${groupIndex}-${skill.name}-${idx}`}
                      aria-hidden={isDuplicateInFirstGroup || undefined}
                    >
                      <img
                        src={skill.image}
                        alt={skill.alt}
                        className={
                          skill.name === "React"
                            ? "skill-icon skill-icon-react"
                            : "skill-icon"
                        }
                      />
                      <h3>{skill.name}</h3>
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
