import type { IconType } from "react-icons";
import {
  SiC,
  SiCss,
  SiGit,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiMysql,
  SiPython,
  SiReact,
  SiSharp,
  SiUnity,
} from "react-icons/si";
import {
  FaCode,
  FaCube,
  FaDatabase,
  FaJava,
  FaNetworkWired,
} from "react-icons/fa";

export type HeroCardItem = {
  id: string;
  label: string;
  kicker: string;
  title: string;
  subtitle: string;
  targetId: string;
  variant: "photo" | "red-emblem" | "paper-ratio" | "dark-media";
  image?: string;
  badge?: string;
};

export type SkillTechnology = {
  name: string;
  role: string;
  icon: IconType;
  color: string;
};

export type SkillCategory = {
  id: string;
  number: string;
  title: string;
  tag: string;
  description: string;
  technologies: SkillTechnology[];
};

export type ProjectGalleryItem = {
  image: string;
  label: string;
};

export type ProjectItem = {
  id: string;
  number: string;
  title: string;
  category: "GAME DEVELOPMENT" | "AUGMENTED REALITY";
  filterKey: "game" | "ar";
  subtitle: string;
  engine: string;
  platform: string;
  year: string;
  description: string;
  image: string;
  gallery: ProjectGalleryItem[];
  technologies: string[];
  mechanics: string[];
  accent: "red" | "dark";
};

export type TimelineItem = {
  type: "EDUCATION" | "EXPERIENCE";
  title: string;
  institution: string;
  period: string;
  location: string;
  description: string;
  status: string;
  project?: string;
  certificateLink?: string;
};

export type CertificateItem = {
  title: string;
  issuer: string;
  date: string;
  category: string;
  credentialId: string;
  link: string;
};

const BASE = import.meta.env.BASE_URL;

export const PROFILE = {
  brand: "SHIV.EXE",
  fullName: "SHIV NANDH SUNIL",
  roleTitle: "GAME & AR DEVELOPER",
  degree: "MCA · RAJAGIRI COLLEGE",
  email: "shivnandhsunil2020@gmail.com",
  github: "https://github.com/shiv-2-s",
  linkedin: "https://www.linkedin.com/in/shivnandh-sunil/",
  resumeUrl: `${BASE}resume.pdf`,
};

export const HERO_CARDS: HeroCardItem[] = [
  {
    id: "haunted-card",
    label: "HAUNTED ESCAPE",
    kicker: "01 // UNITY 2D",
    title: "HAUNTED ESCAPE",
    subtitle: "2D Haunted Platformer · Android",
    targetId: "projects",
    variant: "dark-media",
    image: `${BASE}images/projects/haunted-gameplay.jpg`,
    badge: "GAMEPLAY",
  },
  {
    id: "systems-card",
    label: "GAME SYSTEMS",
    kicker: "CORE CRAFT",
    title: "GAME & LEVEL DESIGN",
    subtitle: "Unity Engine · C# · Mechanics",
    targetId: "skills",
    variant: "red-emblem",
    badge: "LVL 01",
  },
  {
    id: "me-card",
    label: "ME",
    kicker: "DEV_01 // MCA",
    title: "SHIV NANDH",
    subtitle: "Game Dev · AR/VR · Software",
    targetId: "about",
    variant: "photo",
    badge: "PLAYER 01",
  },
  {
    id: "ar-ratio-card",
    label: "1:1 AR SPACE",
    kicker: "SPATIAL XR",
    title: "1:1 AR SHARED SPACE",
    subtitle: "AR Foundation · Mirror · QR",
    targetId: "projects",
    variant: "paper-ratio",
    badge: "HOST ↔ CLIENT",
  },
  {
    id: "ar-demo-card",
    label: "AR PROTOTYPE",
    kicker: "02 // AR / XR",
    title: "SHARED DISPLAY",
    subtitle: "Cross-Device 3D Model Sync",
    targetId: "projects",
    variant: "dark-media",
    image: `${BASE}images/projects/ar-main.jpg`,
    badge: "MIRROR NET",
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "game-ar",
    number: "01",
    title: "Game & AR Engine",
    tag: "REAL-TIME INTERACTIVE",
    description:
      "Core engines, spatial SDKs, and multiplayer networking tools for building games and AR prototypes.",
    technologies: [
      { name: "Unity", role: "2D / 3D & AR Engine", icon: SiUnity, color: "#101012" },
      { name: "C#", role: "Gameplay Scripting", icon: SiSharp, color: "#7C3AED" },
      { name: "AR Foundation", role: "Spatial Tracking", icon: FaCube, color: "#EE3622" },
      {
        name: "Mirror Networking",
        role: "Host-Client Sync",
        icon: FaNetworkWired,
        color: "#0EA5E9",
      },
    ],
  },
  {
    id: "programming",
    number: "02",
    title: "Programming",
    tag: "SYSTEMS & LOGIC",
    description:
      "Languages used across gameplay mechanics, object-oriented design, and algorithmic problem solving.",
    technologies: [
      { name: "C#", role: "Game Logic & OOP", icon: SiSharp, color: "#7C3AED" },
      { name: "C", role: "Foundational Logic", icon: SiC, color: "#2563EB" },
      { name: "Java", role: "OOP Architecture", icon: FaJava, color: "#EA580C" },
      { name: "Python", role: "Scripting & Tools", icon: SiPython, color: "#2563EB" },
      { name: "JavaScript", role: "Interactive Logic", icon: SiJavascript, color: "#CA8A04" },
    ],
  },
  {
    id: "web",
    number: "03",
    title: "Web & UI",
    tag: "FRONTEND INTERFACES",
    description:
      "Modern web technologies used for interactive portfolios, game companion hubs, and responsive UI.",
    technologies: [
      { name: "React", role: "Component UI", icon: SiReact, color: "#0284C7" },
      { name: "JavaScript", role: "DOM & State", icon: SiJavascript, color: "#CA8A04" },
      { name: "HTML5", role: "Semantic Markup", icon: SiHtml5, color: "#EA580C" },
      { name: "CSS3", role: "Motion & Layout", icon: SiCss, color: "#2563EB" },
    ],
  },
  {
    id: "database",
    number: "04",
    title: "Databases",
    tag: "PERSISTENCE & DATA",
    description:
      "Relational database systems and SQL querying for structured application data and records.",
    technologies: [
      { name: "Oracle SQL", role: "Relational Modeling", icon: FaDatabase, color: "#DC2626" },
      { name: "MySQL", role: "Query & Storage", icon: SiMysql, color: "#0369A1" },
    ],
  },
  {
    id: "tools",
    number: "05",
    title: "Dev Tools",
    tag: "PIPELINE & VERSIONING",
    description:
      "Version control and IDE tooling used to iterate cleanly across codebases and Unity builds.",
    technologies: [
      { name: "Git", role: "Version Control", icon: SiGit, color: "#EE3622" },
      { name: "GitHub", role: "Repo Hosting & CI", icon: SiGithub, color: "#101012" },
      { name: "VS Code", role: "Code Editor", icon: FaCode, color: "#0284C7" },
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "haunted",
    number: "01",
    title: "HAUNTED ESCAPE",
    category: "GAME DEVELOPMENT",
    filterKey: "game",
    subtitle: "2D Haunted Platformer Built in Unity",
    engine: "Unity 2D + C#",
    platform: "Android Mobile",
    year: "GAME BUILD",
    description:
      "A 2D atmospheric platformer developed in Unity where players navigate haunted levels, evade pursuing enemies, manage health and lives, and unlock progression via checkpoints using custom mobile touch controls.",
    image: `${BASE}images/projects/haunted-gameplay.jpg`,
    gallery: [
      {
        image: `${BASE}images/projects/haunted-gameplay.jpg`,
        label: "In-Game HUD, Enemy AI & Touch Controls",
      },
      {
        image: `${BASE}images/projects/haunted-menu.jpg`,
        label: "Title Screen & Level Select Menu",
      },
    ],
    technologies: ["Unity", "C#", "2D Game Development", "Android"],
    mechanics: [
      "Multi-level progression & checkpoint persistence",
      "Enemy chase & attack state behaviour",
      "Health bar, lives & coin pickup HUD",
      "Responsive mobile touch controls (Run / Jump / Move)",
    ],
    accent: "red",
  },
  {
    id: "ar",
    number: "02",
    title: "AR SHARED DISPLAY SPACE",
    category: "AUGMENTED REALITY",
    filterKey: "ar",
    subtitle: "Collaborative Multi-Device AR Model Sharing",
    engine: "Unity + AR Foundation",
    platform: "Mobile AR (Host & Client)",
    year: "INTERNSHIP PROTOTYPE",
    description:
      "An augmented reality prototype enabling multiple devices to load, place, and inspect shared 3D models in the same physical space. Explores QR-code-based model access and real-time host-client state synchronization via Mirror Networking.",
    image: `${BASE}images/projects/ar-main.jpg`,
    gallery: [
      {
        image: `${BASE}images/projects/ar-main.jpg`,
        label: "Live Host-Client Synchronized AR Session",
      },
      {
        image: `${BASE}images/projects/ar-demo.jpg`,
        label: "3D Anatomical Model Inspection Prototype",
      },
    ],
    technologies: [
      "Unity",
      "C#",
      "AR Foundation",
      "Mirror Networking",
      "ZXing QR",
    ],
    mechanics: [
      "QR-code scanning for dynamic 3D model loading",
      "Real-time spatial AR placement & axis reset",
      "Host-to-client synchronized session state",
      "Cross-device interactive 3D inspection UI",
    ],
    accent: "dark",
  },
];

export const EDUCATION_LIST: TimelineItem[] = [
  {
    type: "EDUCATION",
    title: "Master of Computer Applications (MCA)",
    institution: "Rajagiri College of Social Sciences",
    period: "2026 – 2028 (Expected)",
    location: "Kochi, Kerala",
    description:
      "Advancing core foundations in software engineering, interactive systems, databases, and emerging technologies.",
    status: "IN PROGRESS",
  },
  {
    type: "EDUCATION",
    title: "Bachelor of Computer Applications (BCA)",
    institution: "Yenepoya Institute of Arts, Science, Commerce and Management",
    period: "Completed · 2026",
    location: "Mangalore, Karnataka",
    description:
      "Built strong fundamentals in programming, computer science, UI/UX principles, and game/application development.",
    status: "COMPLETED",
  },
];

export const EXPERIENCE_LIST: TimelineItem[] = [
  {
    type: "EXPERIENCE",
    title: "AR / VR Development Intern",
    institution: "Technical Career Education (TCE)",
    period: "2-Month Internship",
    location: "Mangalore, Karnataka",
    description:
      "Developed augmented and virtual reality prototypes in Unity, focusing on spatial model placement, QR workflows, and networked multi-device experiences.",
    project: "AR Shared Display Space with QR Code Access",
    status: "INTERNSHIP",
    certificateLink: `${BASE}images/certificates/internship-completion.webp`,
  },
];

export const CERTIFICATES: CertificateItem[] = [
  {
    title: "Relational Database Design",
    issuer: "University of Colorado Boulder",
    date: "MAR 2024",
    category: "DATABASE SYSTEMS",
    credentialId: "TC5TMC4ZZSJG",
    link: "https://www.coursera.org/account/accomplishments/verify/TC5TMC4ZZSJG",
  },
  {
    title: "SQL: A Practical Introduction for Querying Databases",
    issuer: "IBM",
    date: "APR 2024",
    category: "DATABASE SYSTEMS",
    credentialId: "ZRJT397ZESY3",
    link: "https://www.coursera.org/account/accomplishments/verify/ZRJT397ZESY3",
  },
  {
    title: "Getting Started with Front-End and Web Development",
    issuer: "IBM",
    date: "OCT 2025",
    category: "WEB DEVELOPMENT",
    credentialId: "CBFPRC4AOUUZ",
    link: "https://www.coursera.org/account/accomplishments/verify/CBFPRC4AOUUZ",
  },
  {
    title: "Designing User Interfaces and Experiences (UI/UX)",
    issuer: "IBM",
    date: "AUG 2025",
    category: "UI / UX DESIGN",
    credentialId: "ZKW31ZDNLVP8",
    link: "https://www.coursera.org/account/accomplishments/verify/ZKW31ZDNLVP8",
  },
  {
    title: "Introduction to Object-Oriented Programming with Java",
    issuer: "LearnQuest",
    date: "MAR 2024",
    category: "PROGRAMMING",
    credentialId: "M9T5NA6FV83B",
    link: "https://www.coursera.org/account/accomplishments/verify/M9T5NA6FV83B",
  },
  {
    title: "Developing Websites and Front-Ends with Bootstrap",
    issuer: "IBM",
    date: "OCT 2025",
    category: "WEB DEVELOPMENT",
    credentialId: "FI4A22UUX2SF",
    link: "https://www.coursera.org/account/accomplishments/verify/FI4A22UUX2SF",
  },
];
