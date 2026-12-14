import profilePhoto from "../assets/profil-photo.jpg";

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <p className="hero-greeting">HELLO, I&apos;M</p>
        <h1>FREZER</h1>
        <h2>Frontend Developer</h2>

        <p className="hero-description">
          I create clean, modern and responsive websites using HTML, CSS,
          JavaScript and React.
        </p>

        <div className="hero-buttons">
          <a href="#projects" className="primary-btn">
            View My Projects
          </a>
          <a href="#contact" className="secondary-btn">
            Contact Me
          </a>
        </div>
      </div>

      <div className="hero-image">
        <img src={profilePhoto} alt="Frezer" />
      </div>
    </section>
  );
}
