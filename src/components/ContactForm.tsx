import { useEffect, useState, type FormEvent, type RefObject } from "react";
import emailjs from "@emailjs/browser";

const EMAILJS_PUBLIC_KEY = "n2jlKo5prjja9w4hC";
const EMAILJS_SERVICE_ID = "service_predghi";
const EMAILJS_TEMPLATE_ID = "template_41hscow";
const RECIPIENT_EMAIL = "frezeraygota521@gmail.com";

emailjs.init({
  publicKey: EMAILJS_PUBLIC_KEY,
});

interface ContactFormProps {
  idPrefix?: string;
  nameInputRef?: RefObject<HTMLInputElement | null>;
  resetKey?: number;
}

function getErrorDetail(error: unknown): string {
  if (typeof error === "object" && error !== null) {
    const maybeError = error as { text?: unknown; message?: unknown };
    if (typeof maybeError.text === "string" && maybeError.text.trim()) {
      return maybeError.text;
    }
    if (typeof maybeError.message === "string" && maybeError.message.trim()) {
      return maybeError.message;
    }
  }
  return "Unknown error";
}

export default function ContactForm({
  idPrefix = "contact",
  nameInputRef,
  resetKey = 0,
}: ContactFormProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    setShowSuccess(false);
    setErrorMessage("");
  }, [resetKey]);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setErrorMessage("Please fill in all fields.");
      return;
    }

    setIsSending(true);
    setShowSuccess(false);
    setErrorMessage("");

    const templateParams = {
      name: trimmedName,
      email: trimmedEmail,
      to_email: RECIPIENT_EMAIL,
      time: new Date().toLocaleString(),
      message: trimmedMessage,
      reply_to: trimmedEmail,
    };

    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        templateParams,
        { publicKey: EMAILJS_PUBLIC_KEY }
      );
      setShowSuccess(true);
      setName("");
      setEmail("");
      setMessage("");
    } catch (error) {
      console.error("EmailJS Error:", error);
      setErrorMessage(`Could not send message: ${getErrorDetail(error)}`);
    } finally {
      setIsSending(false);
    }
  };

  const nameId = `${idPrefix}Name`;
  const emailId = `${idPrefix}Email`;
  const messageId = `${idPrefix}Message`;

  return (
    <>
      <form className="contact-form" onSubmit={handleSubmit}>
        <label htmlFor={nameId}>Your Name</label>
        <input
          ref={nameInputRef}
          type="text"
          id={nameId}
          placeholder="Enter your name"
          value={name}
          onChange={(event) => setName(event.target.value)}
          required
        />

        <label htmlFor={emailId}>Your Email</label>
        <input
          type="email"
          id={emailId}
          placeholder="Enter your email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          required
        />

        <label htmlFor={messageId}>Your Message</label>
        <textarea
          id={messageId}
          placeholder="Write your message..."
          rows={4}
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          required
        />

        <button type="submit" disabled={isSending}>
          {isSending ? "Sending..." : "Send Message"}
        </button>
      </form>

      <p className={`success-message${showSuccess ? " show" : ""}`}>
        Your message was sent successfully!
      </p>

      {errorMessage && (
        <p className="error-message show" role="alert">
          {errorMessage}
        </p>
      )}
    </>
  );
}
