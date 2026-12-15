import { motion } from "framer-motion";
import { ArrowUpRight, Award, ShieldCheck } from "lucide-react";
import { CERTIFICATES } from "../data/portfolioData";

export default function Certificates() {
  return (
    <section className="editorial-section" id="certificates">
      <div className="section-shell">
        <div className="section-header-row">
          <div>
            <span className="section-kicker">05 // VERIFIED ACHIEVEMENTS</span>
            <h2 className="section-title">
              CREDENTIAL <span className="text-red">ARCHIVE</span>
            </h2>
          </div>

          <div className="cert-summary-strip">
            <div>
              <strong>06</strong>
              <span>CREDENTIALS</span>
            </div>
            <div>
              <strong>2024–25</strong>
              <span>ISSUED</span>
            </div>
          </div>
        </div>

        <div className="cert-editorial-grid">
          {CERTIFICATES.map((cert, index) => (
            <motion.article
              key={cert.credentialId}
              className="cert-editorial-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: index * 0.05 }}
            >
              <div className="cert-card-top">
                <span className="cert-category-pill">{cert.category}</span>
                <span className="cert-index-num">
                  #{String(index + 1).padStart(2, "0")}
                </span>
              </div>

              <h3>{cert.title}</h3>

              <div className="cert-issuer-line">
                <ShieldCheck size={15} />
                <span>{cert.issuer}</span>
              </div>

              <div className="cert-card-bottom">
                <div className="cert-date-block">
                  <Award size={14} />
                  <span>{cert.date}</span>
                </div>

                <a
                  href={cert.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cert-verify-link"
                  aria-label={`Verify ${cert.title}`}
                >
                  <span>VERIFY</span>
                  <ArrowUpRight size={14} />
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
