import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  CheckCircle2,
  Cpu,
  Gamepad2,
  Layers3,
  MonitorSmartphone,
} from "lucide-react";
import { PROJECTS } from "../data/portfolioData";
import type { ProjectItem } from "../data/portfolioData";

type FilterOption = "all" | "game" | "ar";

export default function Projects() {
  const [filter, setFilter] = useState<FilterOption>("all");
  const [selectedId, setSelectedId] = useState<string>(PROJECTS[0].id);
  const [galleryIndex, setGalleryIndex] = useState<Record<string, number>>({});

  const visibleProjects = PROJECTS.filter((p) =>
    filter === "all" ? true : p.filterKey === filter
  );

  const activeProject: ProjectItem =
    visibleProjects.find((p) => p.id === selectedId) ?? visibleProjects[0];

  const activeImgIdx = galleryIndex[activeProject.id] ?? 0;
  const activeGalleryItem =
    activeProject.gallery[activeImgIdx] ?? activeProject.gallery[0];

  const handleSelectProject = (id: string) => {
    setSelectedId(id);
  };

  const handleSelectGallery = (projectId: string, idx: number) => {
    setGalleryIndex((prev) => ({ ...prev, [projectId]: idx }));
  };

  return (
    <section className="editorial-section" id="projects">
      <div className="section-shell">
        <div className="section-header-row">
          <div>
            <span className="section-kicker">03 // FEATURED BUILDS</span>
            <h2 className="section-title">
              QUESTS &amp; <span className="text-red">PROJECTS</span>
            </h2>
          </div>

          <div className="project-filter-bar" role="tablist" aria-label="Filter projects">
            {(
              [
                { key: "all", label: "ALL BUILDS" },
                { key: "game", label: "GAME DEV" },
                { key: "ar", label: "AR / XR" },
              ] as const
            ).map((tab) => (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={filter === tab.key}
                onClick={() => setFilter(tab.key)}
                className={`filter-pill ${filter === tab.key ? "is-active" : ""}`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Selector Cards Row */}
        <div className="project-selector-row">
          {visibleProjects.map((proj) => {
            const isActive = proj.id === activeProject.id;
            return (
              <button
                key={proj.id}
                type="button"
                onClick={() => handleSelectProject(proj.id)}
                className={`project-select-card ${isActive ? "is-active" : ""}`}
              >
                <div className="project-select-top">
                  <span className="project-select-num">{proj.number}</span>
                  <span className="project-select-cat">{proj.category}</span>
                  <ArrowUpRight size={17} />
                </div>
                <h3>{proj.title}</h3>
                <p>{proj.subtitle}</p>
                <div className="project-select-meta">
                  <span>{proj.engine}</span>
                  <span>{proj.platform}</span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Spotlight Detail Stage */}
        <AnimatePresence mode="wait">
          <motion.article
            key={activeProject.id}
            className="project-spotlight"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
          >
            {/* Visual Media Column */}
            <div className="spotlight-media-col">
              <div className="spotlight-frame">
                <img
                  src={activeGalleryItem.image}
                  alt={`${activeProject.title} — ${activeGalleryItem.label}`}
                />
                <div className="spotlight-frame-badge">
                  <span>{activeProject.year}</span>
                  <span>{activeGalleryItem.label}</span>
                </div>
              </div>

              <div className="spotlight-thumbs">
                {activeProject.gallery.map((item, idx) => (
                  <button
                    key={item.image}
                    type="button"
                    onClick={() => handleSelectGallery(activeProject.id, idx)}
                    className={`spotlight-thumb-btn ${
                      idx === activeImgIdx ? "is-active" : ""
                    }`}
                  >
                    <img src={item.image} alt={item.label} />
                    <span>{item.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Specs & Mechanics Column */}
            <div className="spotlight-info-col">
              <div className="spotlight-header">
                <div className="spotlight-kicker">
                  <Gamepad2 size={15} />
                  <span>
                    BUILD_{activeProject.number} // {activeProject.category}
                  </span>
                </div>
                <h3>{activeProject.title}</h3>
                <p className="spotlight-subtitle">{activeProject.subtitle}</p>
              </div>

              <p className="spotlight-desc">{activeProject.description}</p>

              <div className="spotlight-specs-bar">
                <div>
                  <Cpu size={14} />
                  <span>ENGINE:</span>
                  <strong>{activeProject.engine}</strong>
                </div>
                <div>
                  <MonitorSmartphone size={14} />
                  <span>PLATFORM:</span>
                  <strong>{activeProject.platform}</strong>
                </div>
              </div>

              <div className="spotlight-block">
                <span className="spotlight-block-label">
                  <Layers3 size={14} /> GAMEPLAY &amp; SYSTEM MECHANICS
                </span>
                <ul className="spotlight-mechanics-list">
                  {activeProject.mechanics.map((feat) => (
                    <li key={feat}>
                      <CheckCircle2 size={15} />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="spotlight-block">
                <span className="spotlight-block-label">TECH STACK</span>
                <div className="spotlight-tech-pills">
                  {activeProject.technologies.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>
              </div>
            </div>
          </motion.article>
        </AnimatePresence>
      </div>
    </section>
  );
}
