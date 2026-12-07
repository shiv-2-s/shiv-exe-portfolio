
import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { motion } from "framer-motion";
import {
  Code2,
  Users,
  Mail,
  Send,
  ArrowUpRight,
  Terminal,
} from "lucide-react";
import "./Contact.css";

const contacts = [
  {
    name: "GitHub",
    detail: "Explore my projects",
    value: "github.com/shiv-2-s",
    link: "https://github.com/shiv-2-s",
    icon: Code2,
  },
  {
    name: "LinkedIn",
    detail: "Connect professionally",
    value: "shivnandh-sunil",
    link: "https://www.linkedin.com/in/shivnandh-sunil/",
    icon: Users,
  },
  {
    name: "Email",
    detail: "Send me an email",
    value: "shivnandhsunil2020@gmail.com",
    link: "mailto:shivnandhsunil2020@gmail.com",
    icon: Mail,
  },
];

const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

export default function Contact() {
  const formRef = useRef<HTMLFormElement>(null);

  const [isSending, setIsSending] = useState(false);
  const [feedback, setFeedback] = useState("");
  const [feedbackType, setFeedbackType] = useState<
    "success" | "error" | ""
  >("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!formRef.current || isSending) return;

    if (!SERVICE_ID || !TEMPLATE_ID || !PUBLIC_KEY) {
      setFeedback("Email configuration is missing. Please try again later.");
      setFeedbackType("error");
      return;
    }

    setIsSending(true);
    setFeedback("");
    setFeedbackType("");

    try {
      await emailjs.sendForm(
        SERVICE_ID,
        TEMPLATE_ID,
        formRef.current,
        {
          publicKey: PUBLIC_KEY,
        }
      );

      setFeedback("MESSAGE TRANSMITTED SUCCESSFULLY. Thank you for reaching out!");
      setFeedbackType("success");
      formRef.current.reset();
    } catch (error) {
      console.error("EmailJS error:", error);
      setFeedback("TRANSMISSION FAILED. Please try again or contact me directly.");
      setFeedbackType("error");
    } finally {
      setIsSending(false);
    }
  };

  return (
    <section className="contact-section" id="contact">
      <div className="contact-container">

        <div className="contact-heading">
          <span className="contact-code">
            // 06 — ESTABLISH CONNECTION
          </span>

          <h2>
            LET'S <span>CONNECT.</span>
          </h2>

          <p>
            Have a project, opportunity or interesting idea?
            Let's build something meaningful together.
          </p>
        </div>

        <div className="contact-layout">

          <div className="contact-info">
            <h3>COMMUNICATION CHANNELS</h3>

            {contacts.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.a
                  key={item.name}
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-card"
                  initial={{ opacity: 0, x: -25 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.15 }}
                >
                  <div className="contact-icon">
                    <Icon size={22} />
                  </div>

                  <div className="contact-details">
                    <h4>{item.name}</h4>
                    <p>{item.detail}</p>
                    <span>{item.value}</span>
                  </div>

                  <ArrowUpRight
                    className="contact-arrow"
                    size={19}
                  />
                </motion.a>
              );
            })}
          </div>

          <div className="contact-form-wrapper">
            <div className="form-heading">
              <Terminal size={20} />
              <h3>MESSAGE TERMINAL</h3>
            </div>

            <p className="form-status">
              SYSTEM STATUS: <span>ONLINE</span>
            </p>

            <form
              ref={formRef}
              className="contact-form"
              onSubmit={handleSubmit}
            >
              <label htmlFor="contact-name">YOUR NAME</label>
              <input
                id="contact-name"
                type="text"
                name="from_name"
                placeholder="Enter your name..."
                required
              />

              <label htmlFor="contact-email">EMAIL ADDRESS</label>
              <input
                id="contact-email"
                type="email"
                name="from_email"
                placeholder="Enter your email..."
                required
              />

              <label htmlFor="contact-subject">SUBJECT</label>
              <input
                id="contact-subject"
                type="text"
                name="subject"
                placeholder="What's this about?"
                required
              />

              <label htmlFor="contact-message">MESSAGE</label>
              <textarea
                id="contact-message"
                name="message"
                rows={5}
                placeholder="Type your message..."
                required
              />

              {feedback && (
                <p
                  className={`form-feedback ${feedbackType}`}
                  role="status"
                  aria-live="polite"
                >
                  {feedback}
                </p>
              )}

              <button type="submit" disabled={isSending}>
                <Send size={17} />
                {isSending ? "TRANSMITTING..." : "TRANSMIT MESSAGE"}
              </button>
            </form>
          </div>

        </div>

        <div className="contact-footer">
          <span>SHIV.EXE</span>
          <p>DESIGNED & DEVELOPED BY SHIV NANDH SUNIL</p>
          <span>END OF TRANSMISSION_</span>
        </div>

      </div>
    </section>
  );
}
