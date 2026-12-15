import { Link } from "react-router";
import { projects } from "../data/portfolioData";
import { useReveal } from "../hooks/useReveal";

export default function Projects() {
  const { ref, isVisible } = useReveal();

  return (
    <section
      ref={ref}
      className={`projects reveal${isVisible ? " active" : ""}`}
      id="projects"
    >
      <div className="projects-content">
        <p className="section-label">MY RECENT WORK</p>
        <h2>My Projects</h2>
        <p className="projects-description">
          Here are some projects I have been working on.
        </p>

        <div className="projects-list">
          {projects.map((project) => (
            <div className="project-card" key={project.label}>
              <div className="project-image">
                <span>{project.label}</span>
              </div>

              <div className="project-info">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <Link to={project.href} className="project-link">
                  {project.linkText}
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
