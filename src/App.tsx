
import Skills from "./sections/Skills";
import About from "./sections/About";
import Projects from "./sections/Projects";
import Education from "./sections/Education";
import Certificates from "./sections/Certificates";
import Contact from "./sections/Contact";
import profilePhoto from "./assets/profile.png";
import { motion } from "framer-motion";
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


function App() {
  return (
    <main className="portfolio">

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
          <a href="#home">HOME</a>
          <a href="#about">ABOUT</a>
          <a href="#skills">SKILLS</a>
          <a href="#projects">PROJECTS</a>
          <a href="#contact">CONTACT</a>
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
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
        >
          <div className="welcome-tag">
            <Cpu size={15} />
            DEVELOPER INTERFACE / VERSION 1.0
          </div>

          <p className="greeting">HELLO, WORLD. I'M</p>

          <h1>
            SHIV<span className="accent"> NANDH SUNIL</span>
          </h1>

          <h2>
            DEVELOPER <span className="divider-text">//</span>{" "}
            <span className="outline-text">TECH ENTHUSIAST</span>
          </h2>

          <p className="hero-description">
            An MCA student passionate about technology,
            software development and creating interactive
            digital experiences.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="btn-primary">
              EXPLORE PROJECTS
              <ArrowUpRight size={18} />
            </a>

            <a href="/resume.pdf" className="btn-secondary" download>
              <Download size={17} />
              DOWNLOAD RESUME
            </a>
          </div>

          <div className="social-links">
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
          </div>
        </motion.div>

        {/* Right side system panel */}
        <motion.div
          className="hero-panel"
          initial={{ opacity: 0, x: 35 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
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

       {/* About Section */}
      <About />

      {/* Skills Section */}
      <Skills />
      <Projects />
      <Education />
      <Certificates />
      <Contact />
      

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
  );
}

export default App;
