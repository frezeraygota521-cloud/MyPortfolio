import htmlLogo from "../assets/html.svg";
import cssLogo from "../assets/css.svg";
import jsLogo from "../assets/js.svg";
import reactLogo from "../assets/react.svg";
import typescriptLogo from "../assets/typescript.svg";
import tailwindLogo from "../assets/tailwind.svg";

export interface NavLinkItem {
  href: string;
  label: string;
}

export interface SkillItem {
  name: string;
  image: string;
  alt: string;
}

export interface ProjectItem {
  label: string;
  title: string;
  description: string;
  linkText: string;
  href: string;
}

export const navLinks: NavLinkItem[] = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
];

export const footerLinks: NavLinkItem[] = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
];

export const skills: SkillItem[] = [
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
  {
    name: "TypeScript",
    image: typescriptLogo,
    alt: "TypeScript Logo",
  },
  {
    name: "Tailwind CSS",
    image: tailwindLogo,
    alt: "Tailwind CSS Logo",
  },
];

export const projects: ProjectItem[] = [
  {
    label: "PROJECT 01",
    title: "Portfolio Website",
    description:
      "A modern personal portfolio website built with React, HTML, CSS and JavaScript.",
    linkText: "View Project",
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
