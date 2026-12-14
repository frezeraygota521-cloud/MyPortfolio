import { useState } from "react";
import { navLinks } from "../data/portfolioData";
import brandLogo from "../assets/fresparotech-logo.png";

export default function Navbar({ onOpenContact }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleToggleMenu = () => {
    setMenuOpen((prev) => !prev);
  };

  const handleLinkClick = () => {
    setMenuOpen(false);
  };

  const handleContactClick = (event) => {
    event.preventDefault();
    setMenuOpen(false);
    onOpenContact();
  };

  return (
    <header>
      <nav className="navbar">
        <a
          href="#home"
          className="logo"
          aria-label="Fresparotech Home"
          onClick={handleLinkClick}
        >
          <img
            src={brandLogo}
            alt="Fresparotech logo"
            className="logo-img"
          />
        </a>

        <ul className={`nav-links${menuOpen ? " active" : ""}`}>
          {navLinks.map((link) => (
            <li key={link.href}>
              <a href={link.href} onClick={handleLinkClick}>
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <button
          type="button"
          className={`menu-toggle${menuOpen ? " active" : ""}`}
          aria-label="Open navigation menu"
          aria-expanded={menuOpen}
          onClick={handleToggleMenu}
        >
          ☰
        </button>

        <button
          type="button"
          className="contact-btn"
          onClick={handleContactClick}
        >
          Contact
        </button>
      </nav>
    </header>
  );
}
