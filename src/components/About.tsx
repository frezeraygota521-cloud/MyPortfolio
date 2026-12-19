import { useReveal } from "../hooks/useReveal";

export default function About() {
  const { ref, isVisible } = useReveal();

  return (
    <section
      ref={ref}
      className={`about reveal${isVisible ? " active" : ""}`}
      id="about"
    >
      <div className="about-content">
        <p className="section-label">GET TO KNOW ME</p>
        <h2>About Me</h2>

        <p>
          Hello! I&apos;m Frezer, a passionate Frontend Developer who enjoys
          creating clean, modern and user-friendly websites.
        </p>

        <p>
          I am currently improving my skills in HTML, CSS, JavaScript and React.
          My goal is to build beautiful websites and become a professional
          developer.
        </p>
      </div>
    </section>
  );
}
