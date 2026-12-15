import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Download,
  Gamepad2,
} from "lucide-react";
import profilePhoto from "../assets/profile.png";
import { HERO_CARDS, PROFILE } from "../data/portfolioData";
import type { HeroCardItem } from "../data/portfolioData";

function CrosshairEmblem() {
  return (
    <svg
      width="34"
      height="34"
      viewBox="0 0 36 36"
      fill="none"
      aria-hidden="true"
      className="hero-crosshair-svg"
    >
      <circle cx="18" cy="18" r="15.5" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M18 5.5C18 12.4 23.6 18 30.5 18C23.6 18 18 23.6 18 30.5C18 23.6 12.4 18 5.5 18C12.4 18 18 12.4 18 5.5Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <circle cx="18" cy="18" r="2.2" fill="currentColor" />
    </svg>
  );
}

function RedEyeCoreEmblem() {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      aria-hidden="true"
      className="card-eye-svg"
    >
      <circle cx="60" cy="60" r="48" fill="#101012" />
      <path
        d="M22 60C32 42 45 34 60 34C75 34 88 42 98 60C88 78 75 86 60 86C45 86 32 78 22 60Z"
        stroke="#EE3622"
        strokeWidth="4.5"
      />
      <circle cx="60" cy="60" r="16" stroke="#EE3622" strokeWidth="4.5" />
      <circle cx="60" cy="60" r="6" fill="#EE3622" />
      <path d="M60 12V24M60 96V108M12 60H24M96 60H108" stroke="#EE3622" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

function CardFace({ card, isCenter }: { card: HeroCardItem; isCenter: boolean }) {
  if (card.variant === "photo") {
    return (
      <div className="deck-card-inner deck-card-photo">
        <img
          src={profilePhoto}
          alt={PROFILE.fullName}
          className="deck-photo-img"
        />
        <div className="deck-photo-scrim" />
        <div className="deck-card-top">
          <span>{card.kicker}</span>
          <span>{card.badge}</span>
        </div>
        <div className="deck-card-bottom">
          <strong>{card.title}</strong>
          <small>{card.subtitle}</small>
        </div>
      </div>
    );
  }

  if (card.variant === "red-emblem") {
    return (
      <div className="deck-card-inner deck-card-red">
        <div className="deck-card-top">
          <span>{card.kicker}</span>
          <span>{card.badge}</span>
        </div>
        <div className="deck-emblem-center">
          <RedEyeCoreEmblem />
        </div>
        <div className="deck-card-bottom">
          <strong>{card.title}</strong>
          <small>{card.subtitle}</small>
        </div>
      </div>
    );
  }

  if (card.variant === "paper-ratio") {
    return (
      <div className="deck-card-inner deck-card-paper">
        <div className="deck-card-top">
          <span>{card.kicker}</span>
          <span>+</span>
        </div>
        <div className="deck-paper-center">
          <span className="deck-ratio-mark">1:1</span>
          <span className="deck-ratio-sub">SPATIAL SYNC</span>
        </div>
        <div className="deck-card-bottom">
          <strong>{card.title}</strong>
          <small>{card.subtitle}</small>
        </div>
      </div>
    );
  }

  return (
    <div className="deck-card-inner deck-card-media">
      {card.image && (
        <img src={card.image} alt={card.title} className="deck-media-img" />
      )}
      <div className="deck-media-scrim" />
      <div className="deck-card-top">
        <span>{card.kicker}</span>
        <span className="deck-badge-pill">{card.badge}</span>
      </div>
      <div className="deck-card-bottom">
        <strong>{card.title}</strong>
        <small>{card.subtitle}</small>
        {isCenter && (
          <span className="deck-inspect-cue">
            OPEN CASE <ArrowUpRight size={12} />
          </span>
        )}
      </div>
    </div>
  );
}

export default function Hero() {
  const [centerIdx, setCenterIdx] = useState(2); // Defaults to "ME" in the center, matching the template
  const [cardStep, setCardStep] = useState(128);
  const reduceMotion = useReducedMotion();
  const total = HERO_CARDS.length;

  useEffect(() => {
    const updateStep = () => {
      const w = window.innerWidth;
      if (w < 540) setCardStep(56);
      else if (w < 860) setCardStep(90);
      else setCardStep(128);
    };
    updateStep();
    window.addEventListener("resize", updateStep);
    return () => window.removeEventListener("resize", updateStep);
  }, []);

  const activeCard = HERO_CARDS[centerIdx];

  const getOffset = (idx: number) => {
    let diff = idx - centerIdx;
    if (diff > Math.floor(total / 2)) diff -= total;
    if (diff < -Math.floor(total / 2)) diff += total;
    return diff;
  };

  const stepCard = (delta: number) => {
    setCenterIdx((prev) => (prev + delta + total) % total);
  };

  const handleCardClick = (idx: number, targetId: string) => {
    if (idx === centerIdx) {
      const el = document.getElementById(targetId);
      el?.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
      return;
    }
    setCenterIdx(idx);
  };

  return (
    <section className="hero-stage" id="home">
      <div className="hero-canvas">
        {/* Top micro-bar matching the template */}
        <motion.div
          className="hero-top-row"
          initial={{ opacity: 0, y: -14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
        >
          <div className="hero-welcome">
            <span>WELCOME</span>
            <span>TO MY</span>
          </div>

          <div className="hero-top-meta">
            <span className="hero-status-chip">
              <Gamepad2 size={13} />
              GAME &amp; AR PORTFOLIO
            </span>
            <motion.div
              className="hero-crosshair-wrap"
              animate={reduceMotion ? undefined : { rotate: 360 }}
              transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
            >
              <CrosshairEmblem />
            </motion.div>
          </div>
        </motion.div>

        {/* Center Red Vertical Monolith + Kinetic Layered PORTFOLIO Typography */}
        <div className="hero-monolith-zone">
          <motion.div
            className="hero-red-monolith"
            initial={{ scaleY: 0.2, opacity: 0 }}
            animate={{ scaleY: 1, opacity: 1 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          />

          <div className="hero-typography-stack" aria-label="Portfolio">
            {/* Ghost Echo Layer 1 */}
            <motion.span
              className="portfolio-echo portfolio-echo-back"
              aria-hidden="true"
              animate={
                reduceMotion
                  ? undefined
                  : { x: [-26, 26], opacity: [0.35, 0.6, 0.35] }
              }
              transition={{
                duration: 3.8,
                repeat: Infinity,
                repeatType: "reverse",
                ease: "easeInOut",
              }}
            >
              PORTFOLIO
            </motion.span>

            {/* Ghost Echo Layer 2 */}
            <motion.span
              className="portfolio-echo portfolio-echo-mid"
              aria-hidden="true"
              animate={
                reduceMotion
                  ? undefined
                  : { x: [22, -22], opacity: [0.22, 0.45, 0.22] }
              }
              transition={{
                duration: 3.8,
                repeat: Infinity,
                repeatType: "reverse",
                ease: "easeInOut",
              }}
            >
              PORTFOLIO
            </motion.span>

            {/* Sharp Primary Display Title */}
            <motion.h1
              className="portfolio-main-word"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.15 }}
            >
              PORTFOLIO
            </motion.h1>
          </div>

          <motion.div
            className="hero-caption-row"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.35 }}
          >
            <span>{PROFILE.fullName}</span>
            <span className="hero-caption-center">UNITY · C# · AR/VR</span>
            <span>{PROFILE.roleTitle}</span>
          </motion.div>
        </div>

        {/* Interactive Fanned 5-Card Carousel */}
        <div className="hero-deck-wrapper">
          <div className="hero-deck" role="region" aria-label="Featured Portfolio Cards">
            {HERO_CARDS.map((card, idx) => {
              const offset = getOffset(idx);
              const isCenter = offset === 0;
              const absOffset = Math.abs(offset);

              return (
                <motion.button
                  key={card.id}
                  type="button"
                  className={`deck-card ${isCenter ? "is-center" : ""}`}
                  onClick={() => handleCardClick(idx, card.targetId)}
                  aria-label={`${card.label}: ${card.subtitle}. ${
                    isCenter ? "Click to open section" : "Click to focus card"
                  }`}
                  style={{ zIndex: 10 - absOffset * 2 }}
                  animate={{
                    x: offset * cardStep,
                    y: absOffset * absOffset * (cardStep < 80 ? 9 : 15) + (isCenter ? -8 : 0),
                    rotate: offset * (cardStep < 80 ? 9 : 11.5),
                    scale: isCenter ? 1.04 : 1 - absOffset * 0.055,
                    opacity: absOffset > 2 ? 0 : 1,
                  }}
                  whileHover={
                    reduceMotion
                      ? undefined
                      : {
                          y: absOffset * absOffset * (cardStep < 80 ? 9 : 15) - 16,
                          scale: isCenter ? 1.07 : 1 - absOffset * 0.03,
                        }
                  }
                  transition={{
                    type: "spring",
                    stiffness: 230,
                    damping: 24,
                  }}
                >
                  <CardFace card={card} isCenter={isCenter} />
                </motion.button>
              );
            })}
          </div>

          {/* Template Pointer + Dial Controls */}
          <div className="hero-dial-cluster">
            <div className="hero-active-pointer">
              <span className="pointer-triangle" aria-hidden="true">
                ▲
              </span>
              <span className="pointer-label">{activeCard.label}</span>
            </div>

            <div className="hero-dial-controls">
              <button
                type="button"
                className="dial-step-btn"
                onClick={() => stepCard(-1)}
                aria-label="Previous card"
              >
                <ChevronLeft size={16} />
              </button>

              <a
                href={`#${activeCard.targetId}`}
                className="dial-center-disc"
                title={`Jump to ${activeCard.label}`}
                aria-label={`Jump to ${activeCard.label} section`}
              >
                <motion.span
                  className="dial-disc-ring"
                  animate={{ rotate: centerIdx * 72 }}
                  transition={{ type: "spring", stiffness: 180, damping: 20 }}
                >
                  <span className="dial-disc-notch" />
                </motion.span>
              </a>

              <button
                type="button"
                className="dial-step-btn"
                onClick={() => stepCard(1)}
                aria-label="Next card"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        </div>

        {/* Bottom CTA & Scroll Bar */}
        <div className="hero-bottom-bar">
          <div className="hero-cta-group">
            <a href="#projects" className="btn-editorial-primary">
              <span>EXPLORE PROJECTS</span>
              <ArrowUpRight size={16} />
            </a>
            <a href={PROFILE.resumeUrl} download className="btn-editorial-ghost">
              <Download size={15} />
              <span>RESUME.PDF</span>
            </a>
          </div>

          <a href="#about" className="hero-scroll-cue">
            <span>SCROLL TO PLAY</span>
            <ArrowDown size={14} />
          </a>
        </div>
      </div>
    </section>
  );
}
