
import Skills from "./sections/Skills";
import About from "./sections/About";
import Projects from "./sections/Projects";
import Education from "./sections/Education";
import Certificates from "./sections/Certificates";
import Contact from "./sections/Contact";
import profilePhoto from "./assets/profile.png";
import {
  motion,
  MotionConfig,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
} from "framer-motion";
import { useEffect, useState } from "react";
import type { PointerEvent, ReactNode } from "react";
import {
  CodeXml,
  BriefcaseBusiness,
  Terminal,
  ArrowDown,
  ArrowUpRight,
  Cpu,
  Download,
} from "lucide-react";
import "./App.css";


const NAV_ITEMS = ["home", "about", "skills", "projects", "contact"];

/* Hero text appears one line at a time */
const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

const rise = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

/* Fades a section in when it scrolls into view */
function Reveal({ children }: { children: ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}

function App() {
  const [active, setActive] = useState("home");
  const reduceMotion = useReducedMotion();

  /* Scroll progress bar */
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 25 });

  /* 3D tilt for the profile card */
  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);
  const rotateX = useSpring(tiltX, { stiffness: 150, damping: 15 });
  const rotateY = useSpring(tiltY, { stiffness: 150, damping: 15 });

  const handleTilt = (e: PointerEvent<HTMLDivElement>) => {
    if (reduceMotion || e.pointerType !== "mouse") return;
    const box = e.currentTarget.getBoundingClientRect();
    tiltY.set(((e.clientX - box.left) / box.width - 0.5) * 14);
    tiltX.set(-((e.clientY - box.top) / box.height - 0.5) * 14);
  };

  const resetTilt = () => {
    tiltX.set(0);
    tiltY.set(0);
  };

  /* Soft glow that follows the cursor */
  const handleGlow = (e: PointerEvent<HTMLElement>) => {
    e.currentTarget.style.setProperty("--mx", `${e.clientX}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY}px`);
  };

  /* Highlight the nav link of the section on screen */
  useEffect(() => {
    const onScroll = () => {
      let current = "home";
      NAV_ITEMS.forEach((id) => {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top < window.innerHeight * 0.4) {
          current = id;
        }
      });
      setActive(current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
    <main className="portfolio" onPointerMove={handleGlow}>

      <motion.div className="scroll-progress" style={{ scaleX: progress }} />
      <div className="cursor-glow"></div>

      {/* Background effects */}
      <div className="grid-background"></div>
      <div className="glow glow-one"></div>
      <div className="glow glow-two"></div>

      {/* Navigation */}
      <nav className="navbar">
        <a href="#home" className="logo">
          <Terminal size={23} />
          <span>SHIV<span className="accent">.EXE</span></span>
        </a>

        <div className="nav-links">
          {NAV_ITEMS.map((id) => (
            <a key={id} href={`#${id}`} className={active === id ? "active" : ""}>
              {id.toUpperCase()}
              {active === id && (
                <motion.span layoutId="nav-underline" className="nav-underline" />
              )}
            </a>
          ))}
        </div>

        <div className="system-status">
          <span className="status-dot"></span>
          SYSTEM ONLINE
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero" id="home">

        <motion.div
          className="hero-content"
          variants={stagger}
          initial="hidden"
          animate="show"
        >
          <motion.div className="welcome-tag" variants={rise}>
            <Cpu size={15} />
            DEVELOPER INTERFACE / VERSION 1.0
          </motion.div>

          <motion.p className="greeting" variants={rise}>HELLO, WORLD. I'M</motion.p>

          <motion.h1 variants={rise}>
            SHIV<span className="accent"> NANDH SUNIL</span>
          </motion.h1>

          <motion.h2 variants={rise}>
            DEVELOPER <span className="divider-text">//</span>{" "}
            <span className="outline-text">TECH ENTHUSIAST</span>
          </motion.h2>

          <motion.p className="hero-description" variants={rise}>
            An MCA student passionate about technology,
            software development and creating interactive
            digital experiences.
          </motion.p>

          <motion.div className="hero-buttons" variants={rise}>
            <a href="#projects" className="btn-primary">
              EXPLORE PROJECTS
              <ArrowUpRight size={18} />
            </a>

          <a
  href={`${import.meta.env.BASE_URL}resume.pdf`}
  className="btn-secondary"
  download
>
              <Download size={17} />
              DOWNLOAD RESUME
            </a>
          </motion.div>

          <motion.div className="social-links" variants={rise}>
            <a
              href="https://github.com/shiv-2-s"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
            >
              <CodeXml size={20} />
            </a>

            <a
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <BriefcaseBusiness size={20} />
            </a>
          </motion.div>
        </motion.div>

        {/* Right side system panel */}
        <motion.div
          className="hero-panel"
          initial={{ opacity: 0, x: 35 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          style={{ rotateX, rotateY, transformPerspective: 900 }}
          onPointerMove={handleTilt}
          onPointerLeave={resetTilt}
        >
          <div className="panel-header">
            <span>PROFILE.exe</span>
            <span className="panel-dots">● ● ●</span>
          </div>

          <div className="panel-body">
            <div className="profile-photo-container">
            <img
            src={profilePhoto}
            alt="Shiv Nandh Sunil"
            className="profile-photo"
            />
            </div>

            <p className="panel-label">CURRENT IDENTITY</p>
            <h3>STUDENT</h3>

            <div className="panel-divider"></div>

            <div className="profile-info">
              <p><span>EDUCATION</span> MCA</p>
              <p><span>DOMAIN</span> Technology</p>
              <p><span>INTEREST</span> Development</p>
              <p><span>STATUS</span> Learning...</p>
            </div>

          </div>
        </motion.div>

      </section>

      {/* Page sections */}
      <Reveal><About /></Reveal>
      <Reveal><Skills /></Reveal>
      <Reveal><Projects /></Reveal>
      <Reveal><Education /></Reveal>
      <Reveal><Certificates /></Reveal>
      <Reveal><Contact /></Reveal>

      {/* Bottom information */}
      <footer className="hero-footer">
        <div>
          <span className="footer-dot"></span>
          INITIALIZING NEW POSSIBILITIES...
        </div>

        <a href="#about">
          SCROLL TO EXPLORE <ArrowDown size={15} />
        </a>

        <span>© 2026 SHIV.EXE</span>
      </footer>

    </main>
    </MotionConfig>
  );
}

export default App;
