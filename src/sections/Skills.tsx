import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Code2,
  Database,
  Gamepad2,
  Globe,
  Wrench,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { SKILL_CATEGORIES } from "../data/portfolioData";

const CATEGORY_ICONS: Record<string, LucideIcon> = {
  "game-ar": Gamepad2,
  programming: Code2,
  web: Globe,
  database: Database,
  tools: Wrench,
};

export default function Skills() {
  const [activeId, setActiveId] = useState(SKILL_CATEGORIES[0].id);

  const selected =
    SKILL_CATEGORIES.find((cat) => cat.id === activeId) ?? SKILL_CATEGORIES[0];
  const SelectedIcon = CATEGORY_ICONS[selected.id] ?? Gamepad2;

  return (
    <section className="editorial-section section-alt" id="skills">
      <div className="section-shell">
        <div className="section-header-row">
          <div>
            <span className="section-kicker">02 // ENGINE &amp; TECH LOADOUT</span>
            <h2 className="section-title">
              TECH <span className="text-red">ARSENAL</span>
            </h2>
          </div>
          <p className="section-lead">
            Tools, engines, and languages powering my games, AR prototypes, and
            full-stack applications.
          </p>
        </div>

        <div className="arsenal-layout">
          {/* Category selector sidebar */}
          <aside className="arsenal-sidebar" aria-label="Skill categories">
            <div className="arsenal-sidebar-head">
              <span>LOADOUT MODULES</span>
              <span>0{SKILL_CATEGORIES.length}</span>
            </div>

            <div className="arsenal-tabs">
              {SKILL_CATEGORIES.map((cat) => {
                const Icon = CATEGORY_ICONS[cat.id] ?? Code2;
                const isActive = cat.id === selected.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setActiveId(cat.id)}
                    className={`arsenal-tab-btn ${isActive ? "is-active" : ""}`}
                  >
                    <span className="arsenal-tab-left">
                      <Icon size={17} />
                      <span>{cat.title}</span>
                    </span>
                    <span className="arsenal-tab-num">{cat.number}</span>
                  </button>
                );
              })}
            </div>
          </aside>

          {/* Active category grid */}
          <div className="arsenal-stage">
            <div className="arsenal-stage-head">
              <div>
                <span className="arsenal-stage-tag">
                  MODULE {selected.number} // {selected.tag}
                </span>
                <h3>
                  <SelectedIcon size={22} />
                  <span>{selected.title}</span>
                </h3>
                <p>{selected.description}</p>
              </div>
              <div className="arsenal-count-badge">
                {String(selected.technologies.length).padStart(2, "0")} TOOLS
              </div>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={selected.id}
                className="arsenal-grid"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22 }}
              >
                {selected.technologies.map((tech) => {
                  const TechIcon = tech.icon;
                  return (
                    <div key={tech.name} className="arsenal-item-card">
                      <div className="arsenal-item-icon">
                        <TechIcon size={30} color={tech.color} />
                      </div>
                      <div className="arsenal-item-info">
                        <strong>{tech.name}</strong>
                        <span>{tech.role}</span>
                      </div>
                    </div>
                  );
                })}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
