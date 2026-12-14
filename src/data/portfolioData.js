import htmlLogo from "../assets/html.svg";
import cssLogo from "../assets/css.svg";
import jsLogo from "../assets/js.svg";
import reactLogo from "../assets/react.svg";

export const navLinks = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
];

export const footerLinks = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
];

export const skills = [
  {
    name: "HTML5",
    image: htmlLogo,
    alt: "HTML5 Logo",
  },
  {
    name: "CSS3",
    image: cssLogo,
    alt: "CSS3 Logo",
  },
  {
    name: "JavaScript",
    image: jsLogo,
    alt: "JavaScript Logo",
  },
  {
    name: "React",
    image: reactLogo,
    alt: "React Logo",
  },
];

export const projects = [
  {
    label: "PROJECT 01",
    title: "Portfolio Website",
    description:
      "A modern personal portfolio website built with React, HTML, CSS and JavaScript.",
    linkText: "View Project ↗",
    href: "#home",
  },
  {
    label: "PROJECT 02",
    title: "Coming Soon",
    description: "My next web development project will be displayed here.",
    linkText: "Coming Soon",
    href: "#projects",
  },
];
