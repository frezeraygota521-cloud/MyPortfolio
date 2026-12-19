import { fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router";
import { beforeEach, describe, expect, it, vi } from "vitest";
import emailjs from "@emailjs/browser";
import App from "../App";

vi.mock("@emailjs/browser", () => ({
  default: {
    init: vi.fn(),
    send: vi.fn(),
  },
}));

function renderPortfolio(initialEntry = "/") {
  return render(
    <MemoryRouter initialEntries={[initialEntry]}>
      <App />
    </MemoryRouter>
  );
}

describe("Portfolio Integration Tests", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    document.body.style.overflow = "";
    Element.prototype.scrollIntoView = vi.fn();
  });

  it("renders all portfolio sections, Fresparotech branding, React skill, and no arrow symbols", () => {
    const { container } = renderPortfolio();

    expect(screen.getByRole("heading", { name: "FREZER" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "About Me" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "My Skills" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "My Projects" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Education" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Let's Work Together" })).toBeInTheDocument();

    expect(screen.getByAltText("Fresparotech logo")).toBeInTheDocument();
    expect(screen.getByAltText("Fresparotech emblem")).toBeInTheDocument();

    const skillsSection = document.getElementById("skills") as HTMLElement;
    expect(within(skillsSection).getByRole("heading", { name: "HTML5" })).toBeInTheDocument();
    expect(within(skillsSection).getByRole("heading", { name: "CSS3" })).toBeInTheDocument();
    expect(within(skillsSection).getByRole("heading", { name: "JavaScript" })).toBeInTheDocument();
    expect(within(skillsSection).getByRole("heading", { name: "React" })).toBeInTheDocument();
    expect(within(skillsSection).getByRole("heading", { name: "TypeScript" })).toBeInTheDocument();
    expect(within(skillsSection).getByRole("heading", { name: "Tailwind CSS" })).toBeInTheDocument();

    const marqueeGroups = skillsSection.querySelectorAll(".skills-group");
    expect(marqueeGroups).toHaveLength(2);
    expect(marqueeGroups[1]).toHaveAttribute("aria-hidden", "true");

    expect(container.textContent).not.toContain("↗");
    expect(container.textContent).not.toContain("↑");
  });

  it("navigates across sections with React Router Links via smooth scrolling without reloading", async () => {
    const user = userEvent.setup();
    renderPortfolio();

    const nav = screen.getByRole("navigation");
    await user.click(within(nav).getByRole("link", { name: "Skills" }));

    const skillsSection = document.getElementById("skills") as HTMLElement;
    expect(skillsSection.scrollIntoView).toHaveBeenCalledWith({ behavior: "smooth" });

    await user.click(screen.getByRole("link", { name: "View My Projects" }));
    const projectsSection = document.getElementById("projects") as HTMLElement;
    expect(projectsSection.scrollIntoView).toHaveBeenCalledWith({ behavior: "smooth" });

    await user.click(screen.getByRole("link", { name: "Back to Top" }));
    const homeSection = document.getElementById("home") as HTMLElement;
    expect(homeSection.scrollIntoView).toHaveBeenCalledWith({ behavior: "smooth" });
  });

  it("toggles mobile navigation menu and closes it when a link is clicked", async () => {
    const user = userEvent.setup();
    renderPortfolio();

    const nav = screen.getByRole("navigation");
    const toggleButton = within(nav).getByRole("button", { name: "Open navigation menu" });
    const navList = within(nav).getByRole("list");

    expect(toggleButton).toHaveAttribute("aria-expanded", "false");
    expect(navList).not.toHaveClass("active");

    await user.click(toggleButton);
    expect(toggleButton).toHaveAttribute("aria-expanded", "true");
    expect(navList).toHaveClass("active");

    await user.click(within(navList).getByRole("link", { name: "About" }));
    expect(toggleButton).toHaveAttribute("aria-expanded", "false");
    expect(navList).not.toHaveClass("active");
  });

  it("opens and closes the contact modal from navbar and footer via close button, backdrop, and Escape", async () => {
    const user = userEvent.setup();
    renderPortfolio();

    const modal = document.getElementById("contactModal") as HTMLElement;
    expect(modal).not.toHaveClass("show");
    expect(modal).toHaveAttribute("aria-hidden", "true");

    await user.click(screen.getByRole("button", { name: "Contact" }));
    expect(modal).toHaveClass("show");
    expect(modal).toHaveAttribute("aria-hidden", "false");
    expect(document.body.style.overflow).toBe("hidden");

    await user.keyboard("{Escape}");
    expect(modal).not.toHaveClass("show");
    expect(document.body.style.overflow).toBe("");

    await user.click(screen.getByRole("button", { name: "Send a Message" }));
    expect(modal).toHaveClass("show");

    fireEvent.click(modal);
    expect(modal).not.toHaveClass("show");

    await user.click(screen.getByRole("button", { name: "Contact" }));
    expect(modal).toHaveClass("show");
    await user.click(screen.getByRole("button", { name: "Close contact form" }));
    expect(modal).not.toHaveClass("show");
  });

  it("submits contact form via EmailJS on valid input, resets fields, and handles validation and API errors", async () => {
    const user = userEvent.setup();
    const mockedSend = vi.mocked(emailjs.send);
    mockedSend.mockResolvedValueOnce({ status: 200, text: "OK" });

    renderPortfolio();
    await user.click(screen.getByRole("button", { name: "Contact" }));

    const nameInput = screen.getByLabelText("Your Name");
    const emailInput = screen.getByLabelText("Your Email");
    const messageInput = screen.getByLabelText("Your Message");
    const submitButton = screen.getByRole("button", { name: "Send Message" });

    await user.type(nameInput, "  Abebe  ");
    await user.type(emailInput, "abebe@example.com");
    await user.type(messageInput, "  Hello Frezer!  ");
    await user.click(submitButton);

    await waitFor(() => {
      expect(mockedSend).toHaveBeenCalledWith(
        "service_predghi",
        "template_41hscow",
        expect.objectContaining({
          name: "Abebe",
          email: "abebe@example.com",
          to_email: "frezeraygota521@gmail.com",
          message: "Hello Frezer!",
          reply_to: "abebe@example.com",
        }),
        { publicKey: "n2jlKo5prjja9w4hC" }
      );
    });

    expect(screen.getByText("Your message was sent successfully!")).toHaveClass("show");
    expect(nameInput).toHaveValue("");
    expect(emailInput).toHaveValue("");
    expect(messageInput).toHaveValue("");

    await user.type(nameInput, "   ");
    await user.type(emailInput, "test@example.com");
    await user.type(messageInput, "Hello");
    await user.click(submitButton);

    expect(mockedSend).toHaveBeenCalledTimes(1);
    expect(screen.getByRole("alert")).toHaveTextContent("Please fill in all fields.");

    mockedSend.mockRejectedValueOnce({ text: "Service unavailable" });
    await user.clear(nameInput);
    await user.type(nameInput, "Sara");
    await user.click(submitButton);

    await waitFor(() => {
      expect(screen.getByRole("alert")).toHaveTextContent(
        "Could not send message: Service unavailable"
      );
    });
    expect(submitButton).toBeEnabled();
  });

  it("configures external Gmail and GitHub links safely in new tabs", () => {
    renderPortfolio();

    const gmailLinks = [
      screen.getByRole("link", { name: "Send Me an Email" }),
      screen.getByRole("link", { name: "frezeraygota521@gmail.com" }),
    ];

    gmailLinks.forEach((link) => {
      expect(link).toHaveAttribute(
        "href",
        "https://mail.google.com/mail/?view=cm&fs=1&to=frezeraygota521@gmail.com"
      );
      expect(link).toHaveAttribute("target", "_blank");
      expect(link).toHaveAttribute("rel", "noopener noreferrer");
    });

    const githubLink = screen.getByRole("link", { name: "GitHub" });
    expect(githubLink).toHaveAttribute("href", "https://github.com/frezeraygota521-cloud");
    expect(githubLink).toHaveAttribute("target", "_blank");
    expect(githubLink).toHaveAttribute("rel", "noopener noreferrer");
  });

  it("updates hero portrait 3D tilt on mouse move and resets on mouse leave", () => {
    renderPortfolio();

    const portraitContainer = document.querySelector(".hero-image") as HTMLElement;
    const portraitCard = document.querySelector(".hero-image-card") as HTMLElement;

    vi.spyOn(portraitContainer, "getBoundingClientRect").mockReturnValue({
      left: 0,
      top: 0,
      width: 200,
      height: 200,
      right: 200,
      bottom: 200,
      x: 0,
      y: 0,
      toJSON: () => ({}),
    });

    fireEvent.mouseMove(portraitContainer, { clientX: 200, clientY: 0 });
    expect(portraitContainer).toHaveClass("is-hovered");
    expect(portraitCard.style.transform).toContain("rotateX(5deg) rotateY(5deg) scale(1.02)");

    fireEvent.mouseLeave(portraitContainer);
    expect(portraitContainer).not.toHaveClass("is-hovered");
    expect(portraitCard.style.transform).toBe("perspective(900px) rotateX(0deg) rotateY(0deg)");
  });
});
