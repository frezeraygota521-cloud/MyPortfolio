import { useEffect, useRef, useState } from "react";
import ContactForm from "./ContactForm";

export default function ContactModal({ isOpen, onClose }) {
  const [resetKey, setResetKey] = useState(0);
  const nameInputRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;

    setResetKey((prev) => prev + 1);

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusTimer = setTimeout(() => {
      nameInputRef.current?.focus();
    }, 120);

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      clearTimeout(focusTimer);
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  const handleBackdropClick = (event) => {
    if (event.target === event.currentTarget) {
      onClose();
    }
  };

  return (
    <div
      className={`contact-modal${isOpen ? " show" : ""}`}
      id="contactModal"
      aria-hidden={!isOpen}
      onClick={handleBackdropClick}
    >
      <div className="contact-modal-content">
        <button
          className="close-modal"
          id="closeContact"
          type="button"
          aria-label="Close contact form"
          onClick={onClose}
        >
          &times;
        </button>

        <h2>Send Me a Message</h2>
        <p>I&apos;d love to hear from you!</p>

        <ContactForm
          idPrefix="modalVisitor"
          nameInputRef={nameInputRef}
          resetKey={resetKey}
        />
      </div>
    </div>
  );
}
