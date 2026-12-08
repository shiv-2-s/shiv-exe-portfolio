
import { motion } from "framer-motion";
import {
  GraduationCap,
  CodeXml,
  Lightbulb,
  Terminal,
} from "lucide-react";

function About() {
  return (
    <section className="about-section" id="about">

      <motion.div
        className="about-container"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >

        {/* Section heading */}
        <div className="section-heading">
          <span className="section-number">01 / IDENTITY DATABASE</span>
          <h2>
            ABOUT <span className="accent">ME</span>
          </h2>
          <p>GET TO KNOW THE DEVELOPER BEHIND THE CODE.</p>
        </div>

        <div className="about-grid">

          {/* Main description */}
          <div className="about-description">

            <div className="about-tag">
              <Terminal size={16} />
              USER_PROFILE.txt
            </div>

            <h3>
              Hello! I'm <span className="accent">Shiv Nandh Sunil.</span>
            </h3>

            <p>
              I'm a postgraduate student pursuing Master of Computer
              Applications (MCA), with a strong interest in technology
              and software development.
            </p>

            <p>
              My journey in computer applications has allowed me to
              explore programming, application development, game
              development and emerging technologies.
            </p>

            <p>
              I enjoy turning ideas into functional digital experiences
              and continuously learning new technologies. My goal is
              to grow as a software developer while combining technical
              knowledge with creativity and problem-solving.
            </p>

            <div className="about-interests">
              <span>SOFTWARE DEVELOPMENT</span>
              <span>GAME DEVELOPMENT</span>
              <span>AR / VR TECHNOLOGY</span>
            </div>

          </div>

          {/* Information cards */}
          <div className="about-cards">

            <div className="about-card">
              <div className="about-card-icon">
                <GraduationCap size={24} />
              </div>
              <div>
                <span>EDUCATION</span>
                <h4>Master of Computer Applications</h4>
                <p>Rajagiri College of Social Sciences</p>
              </div>
            </div>

            <div className="about-card">
              <div className="about-card-icon">
                <CodeXml size={24} />
              </div>
              <div>
                <span>BACKGROUND</span>
                <h4>Bachelor of Computer Applications</h4>
                <p>Yenepoya Institute of Arts, Science, Commerce and Management</p>
              </div>
            </div>

            <div className="about-card">
              <div className="about-card-icon">
                <Lightbulb size={24} />
              </div>
              <div>
                <span>CORE INTEREST</span>
                <h4>Technology & Innovation</h4>
                <p>Building and exploring digital solutions</p>
              </div>
            </div>

          </div>

        </div>

      </motion.div>

    </section>
  );
}

export default About;
