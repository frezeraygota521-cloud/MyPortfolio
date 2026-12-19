import { Link } from "react-router";
import { footerLinks } from "../data/portfolioData";

interface FooterProps {
  onOpenContact: () => void;
}

const footerStack = ["React", "TypeScript", "Tailwind CSS", "Vite"];

export default function Footer({ onOpenContact }: FooterProps) {
  return (
    <footer className="footer">
      <div className="footer-top-glow" aria-hidden="true" />
      <div className="footer-content">
        <div className="footer-banner">
          <div className="footer-banner-text">
            <span className="footer-banner-tag">OPEN FOR COLLABORATION</span>
            <h3>Have a project in mind? Let&apos;s build it together.</h3>
          </div>
          <button
            type="button"
            className="footer-cta-btn"
            onClick={onOpenContact}
          >
            Send a Message
          </button>
        </div>

        <div className="footer-grid">
          <div className="footer-brand">
            <Link to="#home" className="footer-logo">
              <img
                src={`${import.meta.env.BASE_URL}favicon.png?v=2`}
                alt="Fresparotech emblem"
                className="footer-logo-icon"
              />
              <div>
                <h3>
                  Frezer<span>.</span>
                </h3>
                <p className="footer-role">Frontend Developer</p>
              </div>
            </Link>

            <p className="footer-bio">
              Building clean, responsive, and modern web experiences with React,
              TypeScript, Tailwind CSS, JavaScript, CSS3, and HTML5.
            </p>

            <div className="footer-stack">
              {footerStack.map((tech) => (
                <span key={tech} className="footer-stack-pill">
                  {tech}
                </span>
              ))}
            </div>

            <div className="footer-status">
              <span className="status-dot" aria-hidden="true" />
              <span>Available for projects &amp; collaborations</span>
            </div>
          </div>

          <div className="footer-column">
            <h4>Quick Links</h4>
            <ul className="footer-links">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <Link to={link.href}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-column">
            <h4>Connect</h4>
            <ul className="footer-contact-list">
              <li>
                <a
                  href="https://mail.google.com/mail/?view=cm&fs=1&to=frezeraygota521@gmail.com"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span className="footer-icon-badge" aria-hidden="true">
                    <svg
                      viewBox="0 0 24 24"
                      width="16"
                      height="16"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <rect x="2" y="4" width="20" height="16" rx="2" />
                      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                    </svg>
                  </span>
                  <span>frezeraygota521@gmail.com</span>
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/frezeraygota521-cloud"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span className="footer-icon-badge" aria-hidden="true">
                    <svg
                      viewBox="0 0 24 24"
                      width="16"
                      height="16"
                      fill="currentColor"
                    >
                      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0 0 22 12.017C22 6.484 17.522 2 12 2z" />
                    </svg>
                  </span>
                  <span>GitHub</span>
                </a>
              </li>
              <li className="footer-location">
                <span className="footer-icon-badge" aria-hidden="true">
                  <svg
                    viewBox="0 0 24 24"
                    width="16"
                    height="16"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                </span>
                <span>Ethiopia</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; 2026 Frezer. Crafted with React &amp; TypeScript.</p>
          <Link to="#home" className="back-to-top">
            Back to Top
          </Link>
        </div>
      </div>
    </footer>
  );
}
