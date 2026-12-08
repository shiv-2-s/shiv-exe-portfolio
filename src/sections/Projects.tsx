
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Code2,
  Cpu,
  Gamepad2,
  Layers3,
  ScanLine,
} from "lucide-react";
import "./Projects.css";

type Project = {
  id: string;
  number: string;
  title: string;
  category: string;
  subtitle: string;
  description: string;
  image: string;
  gallery: { image: string; label: string }[];
  technologies: string[];
  features: string[];
};

const projects: Project[] = [
  {
    id: "ar",
    number: "01",
    title: "AR SHARED DISPLAY SPACE",
    category: "AUGMENTED REALITY",
    subtitle: "Collaborative AR Model Sharing",
    description:
      "An augmented reality prototype designed to let users view and share 3D models in a physical environment. The project explores QR-based access, AR model placement and host-client communication using Unity and Mirror Networking.",
    image: `${import.meta.env.BASE_URL}images/projects/ar-main.jpg`,
gallery: [
  {
    image: `${import.meta.env.BASE_URL}images/projects/ar-main.jpg`,
    label: "Host and client demonstration",
  },
  {
    image: `${import.meta.env.BASE_URL}images/projects/ar-demo.jpg`,
    label: "Additional AR prototype",
  },
],
    technologies: [
      "Unity",
      "C#",
      "AR Foundation",
      "Mirror Networking",
      "ZXing QR",
    ],
    features: [
      "QR-code-based model access",
      "AR 3D model placement",
      "Host-client connection prototype",
      "Cross-device AR experimentation",
    ],
  },
  {
    id: "haunted",
    number: "02",
    title: "HAUNTED ESCAPE",
    category: "GAME DEVELOPMENT",
    subtitle: "2D Haunted Platformer",
    description:
      "A 2D platformer developed in Unity where players navigate haunted environments, avoid enemies and progress through multiple levels. The game includes checkpoints, health management and mobile controls.",
    image: `${import.meta.env.BASE_URL}images/projects/haunted-gameplay.jpg`,
    gallery: [
      {
        image: `${import.meta.env.BASE_URL}images/projects/haunted-gameplay.jpg`,
        label: "Gameplay",
      },
      {
        image: `${import.meta.env.BASE_URL}images/projects/haunted-menu.jpg`,
        label: "Main menu",
      },
    ],
    technologies: [
      "Unity",
      "C#",
      "2D Game Development",
      "Android",
    ],
    features: [
      "Multiple playable levels",
      "Enemy chase and attack behaviour",
      "Health and lives system",
      "Checkpoint and progression system",
      "Mobile touch controls",
    ],
  },
];

export default function Projects() {
  const [activeProject, setActiveProject] = useState(projects[0]);

  return (
    <section className="projects-section" id="projects">
      <div className="projects-container">

        <div className="projects-heading">
          <span className="section-kicker">// PROJECT ARCHIVE</span>
          <h2>PROJECT DATABASE</h2>
          <p>
            A collection of experiments, applications and interactive
            experiences.
          </p>
        </div>

        <div className="projects-layout">

          <aside className="project-sidebar">
            <div className="sidebar-header">
              <Layers3 size={17} />
              <span>PROJECT DIRECTORY</span>
            </div>

            <div className="project-list">
              {projects.map((project) => (
                <button
                  key={project.id}
                  className={`project-list-item ${
                    activeProject.id === project.id ? "active" : ""
                  }`}
                  onClick={() => setActiveProject(project)}
                >
                  <span className="project-number">{project.number}</span>
                  <span className="project-list-info">
                    <strong>{project.title}</strong>
                    <small>{project.category}</small>
                  </span>
                  <ArrowUpRight size={17} />
                </button>
              ))}
            </div>

            <div className="directory-footer">
              <span className="status-dot" />
              DATABASE ONLINE
            </div>
          </aside>

          <div className="project-details">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeProject.id}
                className="project-content"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
              >
                <div className="project-topline">
                  <span>
                    <ScanLine size={15} />
                    {activeProject.category}
                  </span>
                  <span>PROJECT_{activeProject.number}</span>
                </div>

                <div className="project-cover">
                  <img
                    src={activeProject.image}
                    alt={activeProject.title}
                  />
                  <div className="cover-overlay">
                    <span>FEATURED PROJECT</span>
                    <h3>{activeProject.title}</h3>
                  </div>
                </div>

                <div className="project-description">
                  <span className="detail-label">PROJECT OVERVIEW</span>
                  <h3>{activeProject.subtitle}</h3>
                  <p>{activeProject.description}</p>
                </div>

                <div className="project-info-grid">
                  <div className="project-info-block">
                    <div className="detail-label">
                      <Code2 size={15} /> TECHNOLOGY STACK
                    </div>
                    <div className="technology-tags">
                      {activeProject.technologies.map((tech) => (
                        <span key={tech}>{tech}</span>
                      ))}
                    </div>
                  </div>

                  <div className="project-info-block">
                    <div className="detail-label">
                      <Cpu size={15} /> CORE FEATURES
                    </div>
                    <ul className="project-features">
                      {activeProject.features.map((feature) => (
                        <li key={feature}>{feature}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="project-gallery-section">
                  <div className="detail-label">
                    <Gamepad2 size={15} /> PROJECT GALLERY
                  </div>

                  <div className="project-gallery">
                    {activeProject.gallery.map((item) => (
                      <div className="gallery-item" key={item.image}>
                        <img src={item.image} alt={item.label} />
                        <span>{item.label}</span>
                      </div>
                    ))}
                  </div>
                </div>

              </motion.div>
            </AnimatePresence>
          </div>

        </div>
      </div>
    </section>
  );
}
