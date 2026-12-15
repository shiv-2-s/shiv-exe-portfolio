import { motion } from "framer-motion";
import {
  ArrowUpRight,
  BriefcaseBusiness,
  CalendarDays,
  Cpu,
  GraduationCap,
  MapPin,
} from "lucide-react";
import { EDUCATION_LIST, EXPERIENCE_LIST } from "../data/portfolioData";
import type { TimelineItem } from "../data/portfolioData";

function TimelineBlock({
  item,
  index,
}: {
  item: TimelineItem;
  index: number;
}) {
  const Icon = item.type === "EDUCATION" ? GraduationCap : BriefcaseBusiness;

  return (
    <motion.article
      className={`timeline-editorial-card ${
        item.type === "EXPERIENCE" ? "is-experience" : ""
      }`}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, delay: index * 0.08 }}
    >
      <div className="timeline-card-head">
        <span className="timeline-icon-box">
          <Icon size={18} />
        </span>
        <span className="timeline-status-pill">{item.status}</span>
      </div>

      <h3>{item.title}</h3>
      <h4>{item.institution}</h4>

      <div className="timeline-meta-row">
        <span>
          <CalendarDays size={13} /> {item.period}
        </span>
        <span>
          <MapPin size={13} /> {item.location}
        </span>
      </div>

      <p>{item.description}</p>

      {item.project && (
        <div className="timeline-project-callout">
          <Cpu size={15} />
          <span>Key Build: {item.project}</span>
        </div>
      )}

      {item.certificateLink && (
        <a
          href={item.certificateLink}
          target="_blank"
          rel="noopener noreferrer"
          className="timeline-cert-btn"
        >
          <span>VIEW COMPLETION CERTIFICATE</span>
          <ArrowUpRight size={15} />
        </a>
      )}
    </motion.article>
  );
}

export default function Education() {
  return (
    <section className="editorial-section section-alt" id="education">
      <div className="section-shell">
        <div className="section-header-row">
          <div>
            <span className="section-kicker">04 // CAREER &amp; ACADEMICS</span>
            <h2 className="section-title">
              EDUCATION <span className="text-red">&amp; EXPERIENCE</span>
            </h2>
          </div>
          <p className="section-lead">
            Academic foundations in computer applications paired with hands-on
            AR/VR development experience.
          </p>
        </div>

        <div className="edu-exp-grid">
          <div className="edu-column">
            <div className="column-subhead">
              <GraduationCap size={17} />
              <span>ACADEMIC TIMELINE</span>
            </div>
            <div className="timeline-stack">
              {EDUCATION_LIST.map((item, idx) => (
                <TimelineBlock key={item.title} item={item} index={idx} />
              ))}
            </div>
          </div>

          <div className="exp-column">
            <div className="column-subhead">
              <BriefcaseBusiness size={17} />
              <span>INDUSTRY EXPERIENCE</span>
            </div>
            <div className="timeline-stack">
              {EXPERIENCE_LIST.map((item, idx) => (
                <TimelineBlock key={item.title} item={item} index={idx} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
