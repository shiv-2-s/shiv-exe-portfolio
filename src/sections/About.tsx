import { motion } from "framer-motion";
import {
  ArrowUpRight,
  CodeXml,
  Cpu,
  Gamepad2,
  GraduationCap,
  Layers,
  Terminal,
} from "lucide-react";
import profilePhoto from "../assets/profile.png";
import { PROFILE } from "../data/portfolioData";

const PILLARS = [
  {
    icon: Gamepad2,
    code: "01",
    title: "GAMEPLAY & LEVEL SYSTEMS",
    desc: "Designing responsive player controls, enemy AI states, checkpoints, and 2D/3D game loops in Unity & C#.",
  },
  {
    icon: Layers,
    code: "02",
    title: "SPATIAL & AR EXPERIENCES",
    desc: "Building multi-device augmented reality spaces with QR model loading and real-time host-client synchronization.",
  },
  {
    icon: Cpu,
    code: "03",
    title: "SOFTWARE ENGINEERING",
    desc: "Combining MCA computer science foundations with clean OOP architecture, databases, and interactive web UI.",
  },
];

const FOCUS_TAGS = [
  "UNITY 2D / 3D",
  "C# GAMEPLAY",
  "AR FOUNDATION",
  "MIRROR NETWORKING",
  "UI / UX SYSTEMS",
];

export default function About() {
  return (
    <section className="editorial-section" id="about">
      <div className="section-shell">
        <div className="section-header-row">
          <div>
            <span className="section-kicker">01 // PLAYER PROFILE</span>
            <h2 className="section-title">
              ABOUT <span className="text-red">THE DEV</span>
            </h2>
          </div>
          <p className="section-lead">
            Building playable worlds, spatial AR tools, and interactive software
            from concept to compiled build.
          </p>
        </div>

        <div className="about-editorial-grid">
          {/* Left dark dossier card */}
          <motion.aside
            className="player-dossier-card"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5 }}
          >
            <div className="dossier-topbar">
              <span>
                <Terminal size={14} /> PLAYER_01.EXE
              </span>
              <span className="dossier-live-badge">ACTIVE</span>
            </div>

            <div className="dossier-portrait-frame">
              <img src={profilePhoto} alt={PROFILE.fullName} />
              <div className="dossier-portrait-tag">
                <span>SHIV NANDH SUNIL</span>
                <small>GAME &amp; AR DEVELOPER</small>
              </div>
            </div>

            <div className="dossier-stats-grid">
              <div>
                <span>EDUCATION</span>
                <strong>MCA (2026–2028)</strong>
              </div>
              <div>
                <span>PRIMARY ENGINE</span>
                <strong>Unity · C#</strong>
              </div>
              <div>
                <span>FOCUS</span>
                <strong>Game &amp; AR Dev</strong>
              </div>
              <div>
                <span>LOCATION</span>
                <strong>Kerala, India</strong>
              </div>
            </div>

            <div className="dossier-links">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="dossier-link-btn"
              >
                <CodeXml size={15} />
                <span>GITHUB</span>
                <ArrowUpRight size={14} />
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="dossier-link-btn"
              >
                <GraduationCap size={15} />
                <span>LINKEDIN</span>
                <ArrowUpRight size={14} />
              </a>
            </div>
          </motion.aside>

          {/* Right narrative + pillars */}
          <motion.div
            className="about-narrative-col"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, delay: 0.08 }}
          >
            <div className="about-statement-box">
              <span className="statement-label">DEV BIO // ORIGIN STORY</span>
              <h3>
                Turning curiosity in <span className="text-red">game mechanics</span>{" "}
                &amp; <span className="text-red">augmented reality</span> into
                playable digital experiences.
              </h3>
              <p>
                I&apos;m Shiv Nandh Sunil, a postgraduate MCA student at Rajagiri
                College of Social Sciences with a BCA foundation from Yenepoya.
                My passion lies at the intersection of game development, spatial
                AR/VR systems, and clean software architecture.
              </p>
              <p>
                Whether crafting enemy chase logic and checkpoint progression for
                mobile 2D platformers in Unity or prototyping networked
                cross-device AR displays during my internship at TCE, I love
                iterating on mechanics that feel responsive, intuitive, and alive.
              </p>

              <div className="about-tag-strip">
                {FOCUS_TAGS.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </div>

            <div className="about-pillars-grid">
              {PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div key={pillar.code} className="pillar-card">
                    <div className="pillar-top">
                      <span className="pillar-icon">
                        <Icon size={18} />
                      </span>
                      <span className="pillar-code">{pillar.code}</span>
                    </div>
                    <h4>{pillar.title}</h4>
                    <p>{pillar.desc}</p>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
