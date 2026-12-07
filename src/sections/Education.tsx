
import { motion } from "framer-motion";
import {
  GraduationCap,
  BriefcaseBusiness,
  Award,
  MapPin,
  CalendarDays,
  ArrowUpRight,
  Cpu,
} from "lucide-react";
import "./Education.css";

const education = [
  {
    type: "EDUCATION",
    icon: GraduationCap,
    title: "Master of Computer Applications",
    institution: "Rajagiri College of Social Sciences",
    period: "2026 – 2028 (Expected)",
    location: "Kochi, Kerala",
    description:
      "Advanced studies in computer applications, software development, databases and emerging technologies.",
    status: "IN PROGRESS",
  },
  {
    type: "EDUCATION",
    icon: GraduationCap,
    title: "Bachelor of Computer Applications",
    institution:
      "Yenepoya Institute of Arts, Science, Commerce and Management",
    period: "Completed · 2026",
    location: "Mangalore, Karnataka",
    description:
      "Built a strong foundation in programming, computer science and application development.",
    achievement: "9.67 / 10 CGPA",
    status: "COMPLETED",
  },
];

const experience = [
  {
    type: "EXPERIENCE",
    icon: BriefcaseBusiness,
    title: "AR/VR Development Intern",
    institution: "Technical Career Education (TCE)",
    period: "2-Month Internship",
    location: "Mangalore, Karnataka",
    description:
      "Worked on Augmented Reality and Virtual Reality development, exploring immersive applications and interactive 3D experiences.",
    project: "AR Shared Display Space with QR Code Access",
    status: "INTERNSHIP",
    certificateLink: "/images/certificates/internship-completion.webp",
  },
];

const TimelineCard = ({ item, index }: any) => {
  const Icon = item.icon;

  return (
    <motion.div
      className="timeline-entry"
      initial={{ opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, delay: index * 0.12 }}
    >
      <div className="timeline-marker">
        <Icon size={20} />
      </div>

      <div className="timeline-card">
        <div className="timeline-card-top">
          <span className="timeline-type">{item.type}</span>
          <span className="timeline-status">{item.status}</span>
        </div>

        <h3>{item.title}</h3>
        <h4>{item.institution}</h4>

        <div className="timeline-meta">
          <span><CalendarDays size={14} /> {item.period}</span>
          <span><MapPin size={14} /> {item.location}</span>
        </div>

        <p>{item.description}</p>

        {item.achievement && (
          <div className="timeline-highlight">
            <Award size={17} />
            <span>CGPA: {item.achievement}</span>
          </div>
        )}

        {item.project && (
          <div className="timeline-highlight">
            <Cpu size={17} />
            <span>Key Project: {item.project}</span>
          </div>
        )}
        {item.certificateLink && (
  <a
    href={item.certificateLink}
    target="_blank"
    rel="noopener noreferrer"
    className="timeline-certificate-link"
  >
    VIEW COMPLETION CERTIFICATE
    <ArrowUpRight size={16} />
  </a>
)}
      </div>
    </motion.div>
  );
};

export default function Education() {
  return (
    <section className="education-section" id="education">
      <div className="education-container">

        <div className="education-heading">
          <span className="section-code">// 04 — CAREER DATABASE</span>
          <h2>
            EDUCATION <span>& CAREER</span>
          </h2>
          <p>
            My academic journey, technical experience
            and milestones along the way.
          </p>
        </div>

        <div className="timeline-group">
          <h3 className="timeline-group-title">
            <GraduationCap size={21} />
            ACADEMIC BACKGROUND
          </h3>

          <div className="timeline">
            {education.map((item, index) => (
              <TimelineCard key={item.title} item={item} index={index} />
            ))}
          </div>
        </div>

        <div className="timeline-group">
          <h3 className="timeline-group-title">
            <BriefcaseBusiness size={21} />
            PROFESSIONAL EXPERIENCE
          </h3>

          <div className="timeline">
            {experience.map((item, index) => (
              <TimelineCard key={item.title} item={item} index={index} />
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
