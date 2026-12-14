import { useReveal } from "../hooks/useReveal";

export default function Education() {
  const { ref, isVisible } = useReveal();

  return (
    <section
      ref={ref}
      className={`education reveal${isVisible ? " active" : ""}`}
      id="education"
    >
      <div className="education-content">
        <p className="section-label">MY BACKGROUND</p>
        <h2>Education</h2>

        <div className="education-card">
          <h3>Information Technology</h3>
          <p>Welkite University</p>
          <span>Backend Technology</span>
        </div>
      </div>
    </section>
  );
}
