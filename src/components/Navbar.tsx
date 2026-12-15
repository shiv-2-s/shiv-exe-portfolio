import { useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { ArrowUpRight, Download, Menu, X } from "lucide-react";
import { PROFILE } from "../data/portfolioData";

const NAV_ITEMS = [
  { id: "home", num: "00", label: "INDEX" },
  { id: "about", num: "01", label: "PLAYER" },
  { id: "skills", num: "02", label: "ARSENAL" },
  { id: "projects", num: "03", label: "QUESTS" },
  { id: "education", num: "04", label: "XP & EDU" },
  { id: "certificates", num: "05", label: "BADGES" },
  { id: "contact", num: "06", label: "CO-OP" },
];

type NavbarProps = {
  activeSection: string;
};

export default function Navbar({ activeSection }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 26 });

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <>
      <motion.div className="scroll-progress" style={{ scaleX: progress }} />

      <header className="site-header">
        <div className="header-inner">
          <a href="#home" className="brand-mark" aria-label="SHIV.EXE Home">
            <span className="brand-dot" aria-hidden="true" />
            <span className="brand-text">
              SHIV<span className="brand-accent">.EXE</span>
            </span>
            <span className="brand-tag">GAME // AR</span>
          </a>

          <nav className="desktop-nav" aria-label="Primary Navigation">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`nav-link ${isActive ? "is-active" : ""}`}
                >
                  <span className="nav-num">{item.num}</span>
                  <span>{item.label}</span>
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      className="nav-active-bar"
                      transition={{ type: "spring", stiffness: 360, damping: 32 }}
                    />
                  )}
                </a>
              );
            })}
          </nav>

          <div className="header-actions">
            <a
              href={PROFILE.resumeUrl}
              download
              className="header-resume-btn"
            >
              <Download size={14} />
              <span>RESUME</span>
            </a>

            <a href="#contact" className="header-cta-btn">
              <span>HIRE / COLLAB</span>
              <ArrowUpRight size={15} />
            </a>

            <button
              type="button"
              className="mobile-menu-toggle"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="mobile-drawer">
            <div className="mobile-drawer-links">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={handleNavClick}
                  className={`mobile-drawer-link ${
                    activeSection === item.id ? "is-active" : ""
                  }`}
                >
                  <span className="nav-num">{item.num}</span>
                  <span>{item.label}</span>
                  <ArrowUpRight size={15} />
                </a>
              ))}
            </div>

            <div className="mobile-drawer-footer">
              <a
                href={PROFILE.resumeUrl}
                download
                className="mobile-resume-link"
                onClick={handleNavClick}
              >
                <Download size={15} />
                DOWNLOAD RESUME.PDF
              </a>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
