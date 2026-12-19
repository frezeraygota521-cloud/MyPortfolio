import { useState, type CSSProperties, type MouseEvent } from "react";
import { Link } from "react-router";
import profilePhoto from "../assets/profil-photo.jpg";

interface TiltState {
  rotateX: number;
  rotateY: number;
  glareX: number;
  glareY: number;
  active: boolean;
}

type GlareStyle = CSSProperties & {
  "--glare-x": string;
  "--glare-y": string;
};

export default function Hero() {
  const [tilt, setTilt] = useState<TiltState>({
    rotateX: 0,
    rotateY: 0,
    glareX: 50,
    glareY: 30,
    active: false,
  });

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const xRatio = (event.clientX - rect.left) / rect.width;
    const yRatio = (event.clientY - rect.top) / rect.height;

    const rotateY = (xRatio - 0.5) * 10;
    const rotateX = (0.5 - yRatio) * 10;

    setTilt({
      rotateX,
      rotateY,
      glareX: Math.round(xRatio * 100),
      glareY: Math.round(yRatio * 100),
      active: true,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0, glareX: 50, glareY: 30, active: false });
  };

  const cardStyle: GlareStyle = {
    transform: `perspective(900px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)${
      tilt.active ? " scale(1.02)" : ""
    }`,
    "--glare-x": `${tilt.glareX}%`,
    "--glare-y": `${tilt.glareY}%`,
  };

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
          <Link to="#projects" className="primary-btn">
            View My Projects
          </Link>
          <Link to="#contact" className="secondary-btn">
            Contact Me
          </Link>
        </div>
      </div>

      <div
        className={`hero-image${tilt.active ? " is-hovered" : ""}`}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        <div className="hero-image-card" style={cardStyle}>
          <img src={profilePhoto} alt="Frezer" />
          <span className="hero-image-glare" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
