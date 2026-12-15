import { useRef, useState } from "react";
import type { FormEvent } from "react";
import emailjs from "@emailjs/browser";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Code2,
  Mail,
  Send,
  Terminal,
  Users,
} from "lucide-react";
import { PROFILE } from "../data/portfolioData";

const CHANNELS = [
  {
    name: "GITHUB",
    detail: "Source code & prototypes",
    value: "github.com/shiv-2-s",
    link: PROFILE.github,
    icon: Code2,
  },
  {
    name: "LINKEDIN",
    detail: "Connect professionally",
    value: "in/shivnandh-sunil",
    link: PROFILE.linkedin,
    icon: Users,
  },
  {
    name: "EMAIL",
    detail: "Direct inbox",
    value: PROFILE.email,
    link: `mailto:${PROFILE.email}`,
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
  const [feedbackType, setFeedbackType] = useState<"success" | "error" | "">("");

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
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
      await emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, formRef.current, {
        publicKey: PUBLIC_KEY,
      });

      setFeedback("MESSAGE TRANSMITTED SUCCESSFULLY. Thank you for reaching out!");
      setFeedbackType("success");
      formRef.current.reset();
    } catch (error) {
      console.error("EmailJS error:", error);
      setFeedback("TRANSMISSION FAILED. Please try again or email me directly.");
      setFeedbackType("error");
    } finally {
      setIsSending(false);
    }
  };

  return (
    <section className="editorial-section contact-dark-band" id="contact">
      <div className="section-shell">
        <div className="section-header-row">
          <div>
            <span className="section-kicker kicker-on-dark">
              06 // CO-OP &amp; COLLABORATION
            </span>
            <h2 className="section-title title-on-dark">
              LET&apos;S <span className="text-red">BUILD TOGETHER</span>
            </h2>
          </div>
          <p className="section-lead lead-on-dark">
            Open to game development projects, AR/VR experiments, internships,
            and software engineering roles.
          </p>
        </div>

        <div className="contact-editorial-grid">
          <div className="contact-channels-col">
            {CHANNELS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.a
                  key={item.name}
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-channel-card"
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                >
                  <span className="channel-icon-box">
                    <Icon size={20} />
                  </span>
                  <div className="channel-text">
                    <small>{item.name}</small>
                    <strong>{item.value}</strong>
                    <span>{item.detail}</span>
                  </div>
                  <ArrowUpRight size={18} className="channel-arrow" />
                </motion.a>
              );
            })}

            <div className="contact-availability-card">
              <span className="avail-dot" aria-hidden="true" />
              <div>
                <strong>STATUS: AVAILABLE FOR COLLABORATION</strong>
                <p>Unity · C# · AR Foundation · React</p>
              </div>
            </div>
          </div>

          <div className="contact-terminal-card">
            <div className="terminal-topbar">
              <span>
                <Terminal size={16} /> MESSAGE_TERMINAL.SH
              </span>
              <span className="terminal-online">ONLINE</span>
            </div>

            <form
              ref={formRef}
              className="terminal-form"
              onSubmit={handleSubmit}
            >
              <div className="terminal-field-row">
                <div className="terminal-field">
                  <label htmlFor="contact-name">YOUR NAME</label>
                  <input
                    id="contact-name"
                    type="text"
                    name="from_name"
                    placeholder="Enter your name"
                    required
                  />
                </div>

                <div className="terminal-field">
                  <label htmlFor="contact-email">EMAIL ADDRESS</label>
                  <input
                    id="contact-email"
                    type="email"
                    name="from_email"
                    placeholder="you@example.com"
                    required
                  />
                </div>
              </div>

              <div className="terminal-field">
                <label htmlFor="contact-subject">SUBJECT</label>
                <input
                  id="contact-subject"
                  type="text"
                  name="subject"
                  placeholder="Game dev collab, internship, or inquiry"
                  required
                />
              </div>

              <div className="terminal-field">
                <label htmlFor="contact-message">MESSAGE</label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  placeholder="Tell me about your project or idea..."
                  required
                />
              </div>

              {feedback && (
                <p
                  className={`terminal-feedback ${feedbackType}`}
                  role="status"
                  aria-live="polite"
                >
                  {feedback}
                </p>
              )}

              <button
                type="submit"
                disabled={isSending}
                className="terminal-submit-btn"
              >
                <Send size={16} />
                <span>
                  {isSending ? "TRANSMITTING..." : "TRANSMIT MESSAGE"}
                </span>
              </button>
            </form>
          </div>
        </div>

        <footer className="editorial-footer">
          <span className="footer-brand">
            SHIV<span className="text-red">.EXE</span>
          </span>
          <p>DESIGNED &amp; BUILT BY SHIV NANDH SUNIL · GAME &amp; AR DEVELOPER</p>
          <span>© 2026</span>
        </footer>
      </div>
    </section>
  );
}
