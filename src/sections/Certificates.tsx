
import { motion } from "framer-motion";
import { Award, ArrowUpRight, ShieldCheck } from "lucide-react";
import "./Certificates.css";

const certificates = [
  {
    title: "Relational Database Design",
    issuer: "University of Colorado Boulder",
    date: "MAR 2024",
    category: "DATABASE SYSTEMS",
    credentialId: "TC5TMC4ZZSJG",
    link: "https://www.coursera.org/account/accomplishments/verify/TC5TMC4ZZSJG",
  },
  {
    title: "SQL: A Practical Introduction for Querying Databases",
    issuer: "IBM",
    date: "APR 2024",
    category: "DATABASE SYSTEMS",
    credentialId: "ZRJT397ZESY3",
    link: "https://www.coursera.org/account/accomplishments/verify/ZRJT397ZESY3",
  },
  {
    title: "Getting Started with Front-End and Web Development",
    issuer: "IBM",
    date: "OCT 2025",
    category: "WEB DEVELOPMENT",
    credentialId: "CBFPRC4AOUUZ",
    link: "https://www.coursera.org/account/accomplishments/verify/CBFPRC4AOUUZ",
  },
  {
    title: "Designing User Interfaces and Experiences (UI/UX)",
    issuer: "IBM",
    date: "AUG 2025",
    category: "UI / UX DESIGN",
    credentialId: "ZKW31ZDNLVP8",
    link: "https://www.coursera.org/account/accomplishments/verify/ZKW31ZDNLVP8",
  },
  {
    title: "Introduction to Object-Oriented Programming with Java",
    issuer: "LearnQuest",
    date: "MAR 2024",
    category: "PROGRAMMING",
    credentialId: "M9T5NA6FV83B",
    link: "https://www.coursera.org/account/accomplishments/verify/M9T5NA6FV83B",
  },
  {
    title: "Developing Websites and Front-Ends with Bootstrap",
    issuer: "IBM",
    date: "OCT 2025",
    category: "WEB DEVELOPMENT",
    credentialId: "FI4A22UUX2SF",
    link: "https://www.coursera.org/account/accomplishments/verify/FI4A22UUX2SF",
  },
];

export default function Certificates() {
  return (
    <section className="certificates-section" id="certificates">
      <div className="certificates-container">

        <div className="certificates-heading">
          <span className="certificates-code">
            // 05 — VERIFIED ACHIEVEMENTS
          </span>

          <h2>
            CREDENTIAL<span>_ARCHIVE</span>
          </h2>

          <p>
            A curated collection of technical credentials,
            continuous learning and professional development.
          </p>
        </div>

        <div className="certificate-stats">
          <div className="certificate-stat">
            <span className="stat-number">06</span>
            <span className="stat-label">SELECTED CREDENTIALS</span>
          </div>

          <div className="certificate-stat">
            <span className="stat-number">02</span>
            <span className="stat-label">ISSUING ORGANISATIONS</span>
          </div>

          <div className="certificate-stat">
            <span className="stat-number">2024–25</span>
            <span className="stat-label">LEARNING PERIOD</span>
          </div>
        </div>

        <div className="certificates-grid">
          {certificates.map((certificate, index) => (
            <motion.article
              className="certificate-card"
              key={certificate.credentialId}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
            >
              <div className="certificate-card-top">
                <div className="certificate-icon">
                  <Award size={23} />
                </div>

                <span className="certificate-index">
                  CERT_{String(index + 1).padStart(2, "0")}
                </span>
              </div>

              <span className="certificate-category">
                {certificate.category}
              </span>

              <h3>{certificate.title}</h3>

              <div className="certificate-issuer">
                <ShieldCheck size={15} />
                <span>{certificate.issuer}</span>
              </div>

              <div className="certificate-card-footer">
                <div>
                  <span className="certificate-date-label">
                    ISSUED
                  </span>
                  <span className="certificate-date">
                    {certificate.date}
                  </span>
                </div>

                <a
                  href={certificate.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="certificate-link"
                  aria-label={`Verify ${certificate.title}`}
                >
                  VIEW CREDENTIAL
                  <ArrowUpRight size={16} />
                </a>
              </div>
            </motion.article>
          ))}
        </div>

        <div className="certificate-bottom-note">
          <span className="status-dot" />
          ALL CREDENTIALS LINKED TO OFFICIAL VERIFICATION PAGES
        </div>

      </div>
    </section>
  );
}
