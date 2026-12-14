import { footerLinks } from "../data/portfolioData";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <h3>Frezer.</h3>
        <p>Frontend Developer</p>

        <div className="footer-links">
          {footerLinks.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </div>

        <div className="footer-bottom">
          <p>&copy; 2026 Frezer. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}
