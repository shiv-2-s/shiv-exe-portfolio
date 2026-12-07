
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

import {
  Code2,
  Globe,
  Gamepad2,
  Database,
  Wrench,
} from "lucide-react";

import type { LucideIcon } from "lucide-react";
import type { IconType } from "react-icons";

import {
  SiC,
  SiSharp,
  SiJavascript,
  SiPython,
  SiHtml5,
  SiCss,
  SiReact,
  SiUnity,
  SiMysql,
  SiGit,
  SiGithub,
} from "react-icons/si";

import {
  FaJava,
  FaDatabase,
  FaCode,
  FaCube,
  FaNetworkWired,
} from "react-icons/fa";

import "./Skills.css";

// Technology structure
type Technology = {
  name: string;
  icon: IconType;
  color: string;
};

// Category structure
type Category = {
  id: string;
  title: string;
  icon: LucideIcon;
  number: string;
  description: string;
  technologies: Technology[];
};

// Tech Arsenal categories
const categories: Category[] = [
  {
    id: "programming",
    title: "Programming",
    icon: Code2,
    number: "01",
    description:
      "Programming languages used for software development and problem-solving.",
    technologies: [
      { name: "C", icon: SiC, color: "#659AD2" },
      { name: "C#", icon: SiSharp, color: "#9B4F96" },
      { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E" },
      { name: "Java", icon: FaJava, color: "#E76F00" },
      { name: "Python", icon: SiPython, color: "#3776AB" },
    ],
  },

  {
    id: "web",
    title: "Web Development",
    icon: Globe,
    number: "02",
    description:
      "Technologies used for building modern websites and web applications.",
    technologies: [
      { name: "HTML5", icon: SiHtml5, color: "#E34F26" },
      { name: "CSS3", icon: SiCss, color: "#1572B6" },
      { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E" },
      { name: "React", icon: SiReact, color: "#61DAFB" },
    ],
  },

  {
    id: "game",
    title: "Game & AR Development",
    icon: Gamepad2,
    number: "03",
    description:
      "Tools and technologies for developing games and augmented reality experiences.",
    technologies: [
      { name: "Unity", icon: SiUnity, color: "#FFFFFF" },
      { name: "AR Foundation", icon: FaCube, color: "#00F0D2" },
      {
        name: "Mirror Networking",
        icon: FaNetworkWired,
        color: "#00F0D2",
      },
      { name: "C#", icon: SiSharp, color: "#9B4F96" },
    ],
  },

  {
    id: "database",
    title: "Database",
    icon: Database,
    number: "04",
    description:
      "Database systems and query languages used to store and manage data.",
    technologies: [
      { name: "Oracle SQL", icon: FaDatabase, color: "#F80000" },
      { name: "MySQL", icon: SiMysql, color: "#4479A1" },
    ],
  },

  {
    id: "tools",
    title: "Developer Tools",
    icon: Wrench,
    number: "05",
    description:
      "Development tools and platforms used for coding and version control.",
    technologies: [
      { name: "Git", icon: SiGit, color: "#F05032" },
      { name: "GitHub", icon: SiGithub, color: "#FFFFFF" },
      { name: "VS Code", icon: FaCode, color: "#007ACC" },
    ],
  },
];

function Skills() {
  const [activeCategory, setActiveCategory] = useState("programming");

  const selectedCategory =
    categories.find((category) => category.id === activeCategory) ??
    categories[0];

  const CategoryIcon = selectedCategory.icon;

  return (
    <section className="skills-section" id="skills">
      <div className="skills-container">

        {/* Section heading */}
        <div className="section-heading">
          <span className="section-number">
            02 / SYSTEM MODULES
          </span>

          <h2>
            TECH <span className="accent">ARSENAL</span>
          </h2>

          <p>
            EXPLORE THE TECHNOLOGIES IN MY DEVELOPMENT TOOLKIT.
          </p>
        </div>

        {/* Main directory */}
        <div className="tech-directory">

          {/* Category navigation */}
          <aside className="tech-sidebar">

            <div className="sidebar-heading">
              <span>DIRECTORY</span>
              <span>05 MODULES</span>
            </div>

            <div className="category-list">
              {categories.map((category) => {
                const Icon = category.icon;
                const isActive = activeCategory === category.id;

                return (
                  <button
                    key={category.id}
                    className={`category-button ${
                      isActive ? "active" : ""
                    }`}
                    onClick={() => setActiveCategory(category.id)}
                  >
                    <Icon size={19} />

                    <span>{category.title}</span>

                    <small>{category.number}</small>
                  </button>
                );
              })}
            </div>

            <div className="sidebar-footer">
              <span className="status-dot"></span>
              SYSTEM ONLINE
            </div>

          </aside>

          {/* Technology display */}
          <div className="tech-display">

            {/* Selected category information */}
            <div className="display-header">

              <div>
                <span className="display-label">
                  SELECTED MODULE / {selectedCategory.number}
                </span>

                <h3>
                  <CategoryIcon size={24} />
                  {selectedCategory.title}
                </h3>

                <p>{selectedCategory.description}</p>
              </div>

              <span className="display-count">
                {String(
                  selectedCategory.technologies.length
                ).padStart(2, "0")} ITEMS
              </span>

            </div>

            {/* Animated technology grid */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCategory}
                className="technology-grid"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
              >
                {selectedCategory.technologies.map((tech) => {
                  const TechIcon = tech.icon;

                  return (
                    <div
                      className="technology-item"
                      key={tech.name}
                    >
                      <div className="technology-logo">
                        <TechIcon
                          size={38}
                          color={tech.color}
                        />
                      </div>

                      <span>{tech.name}</span>
                    </div>
                  );
                })}
              </motion.div>
            </AnimatePresence>

            {/* Display footer */}
            <div className="display-footer">
              <span>SHIV.EXE / TECH INVENTORY</span>
              <span>END OF MODULE</span>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}

export default Skills;
import "./Skills.css";