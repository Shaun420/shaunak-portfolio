/* Single source of truth for homepage content — aligned to
   Shaunak_Hawaldar_Cloud_Analytics_Smart_Analytica.pdf (updated resume). */
import {
  MdCode,
  MdAnalytics,
  MdCloud,
  MdPsychology,
  MdWeb,
  MdStorage,
  MdSatelliteAlt,
  MdWork,
  MdSchool,
  MdDevices,
  MdVerified,
  MdEmojiEvents,
  MdLibraryBooks,
  MdEmail,
  MdPhone,
} from "react-icons/md"
import { DiGithubBadge } from "react-icons/di"
import { SiLinkedin } from "react-icons/si"
import { AiOutlineInstagram } from "react-icons/ai"

export const PROFILE = {
  name: "Shaunak Hawaldar",
  title: "Cloud & DevOps Engineer",
  location: "Pune, Maharashtra, India",
  summary:
    "Computer Engineering student with a strong focus on cloud platforms, backend development, and data analytics. Built production-style backend services, data pipelines, and analytics solutions with an emphasis on reliability, testing, and automation. Skilled in Python, SQL, Node.js, and cloud tooling; seeking to contribute to cloud-backed analytics and AI initiatives.",
  stats: [
    { value: "9.66", label: "CGPA / 10" },
    { value: "2027", label: "B.Tech Batch" },
    { value: "4", label: "Internships" },
  ],
}

export const EDUCATION = [
  {
    degree: "B.Tech Computer Engineering",
    period: "2023 – 2027",
    school: "AISSMS Institute of Information Technology, Pune",
    detail: "CGPA: 9.66/10 · First Year CGPA: 9.93/10",
  },
  {
    degree: "HSC (Class 12)",
    period: "2023",
    school: "Vidya Bhavan High School & Jr. College, Pune",
    detail: "Percentage: 94%",
  },
  {
    degree: "SSC (Class 10)",
    period: "2021",
    school: "Vidya Bhavan High School & Jr. College, Pune",
    detail: "Percentage: 83.6%",
  },
]

export const SKILL_CATEGORIES = [
  { title: "Languages", icon: MdCode, tags: ["Python", "SQL", "Java", "C++", "JavaScript"] },
  {
    title: "Data Analytics",
    icon: MdAnalytics,
    tags: ["Pandas", "NumPy", "ETL/ELT", "Data Validation", "Data Reconciliation"],
  },
  {
    title: "Cloud Tools",
    icon: MdCloud,
    tags: ["Microsoft Azure", "Google Cloud", "AWS", "Docker", "Git", "Linux", "GitHub Actions"],
    wide: true,
  },
  {
    title: "AI / ML",
    icon: MdPsychology,
    tags: ["TensorFlow", "PyTorch", "OpenCV", "Computer Vision"],
  },
  {
    title: "Full-Stack",
    icon: MdWeb,
    tags: ["Python", "Node.js", "Express.js", "React.js", "Flask", "PostgreSQL", "MongoDB", "REST APIs"],
  },
]

export const EXPERIENCE = [
  {
    role: "Trainee Engineer (DevOps)",
    org: "Smart Analytica Pvt. Ltd.",
    period: "2026 – Present",
    location: "World Trade Center, Kharadi, Pune",
    locationHref: "https://maps.app.goo.gl/HVggxWbcKU9s1Y5a6",
    icon: MdCloud,
    bullets: [
      "Currently interning in a DevOps role — supporting cloud infrastructure and deployment workflows.",
      "Working with CI/CD pipelines, containerized deployments, and environment automation.",
      "Collaborating with the engineering team on release processes and infrastructure reliability practices.",
    ],
  },
  {
    role: "Backend Developer Intern",
    org: "Graphura India Pvt. Ltd.",
    period: "Jul 2026 – Sep 2026",
    location: "Pune, India",
    icon: MdWork,
    bullets: [
      "Developed server-side logic and REST API routes with Express.js for a link-management platform — user profiles, link CRUD, and click analytics endpoints.",
      "Integrated the Razorpay payment gateway into a multi-role booking platform: payment capture, webhook validation, and reconciliation of transactions against application data.",
      "Built role-based access and admin/vendor/user dashboards, handling booking/appointment queue logic across user types.",
      "Designed blackbox test cases for auth and payment flows (boundary/edge cases); worked via Git/GitHub feature branches with mentor-led code reviews.",
    ],
  },
  {
    role: "MERN Stack Developer Intern — ViBe Project",
    org: "NPTEL Winter Internship, IIT Ropar",
    period: "Jan 2026 – Mar 2026",
    location: "",
    icon: MdSchool,
    bullets: [
      "Engineered and integrated full-stack features while refactoring legacy codebases for improved maintainability.",
      "Collaborated with research mentors on system stability through testing protocols and code reviews.",
      "Maintained enterprise-level code quality through structured documentation and best practices.",
    ],
  },
  {
    role: "Software Development Intern",
    org: "Cognifyz Technologies",
    period: "Jun 2025 – Jul 2025",
    location: "Pune, India",
    icon: MdDevices,
    bullets: [
      "Built cross-platform desktop applications with CRUD functionality using File I/O for data persistence.",
      "Developed logic-based projects including a text-based game and pattern generator, ensuring code reliability.",
      "Translated requirements into functional GUI applications, including a real-time temperature converter.",
      "Gained end-to-end experience from core logic to cross-platform deployment.",
    ],
  },
]

export const PROJECTS = [
  {
    id: "shaundfs",
    title: "shaunDFS — Scalable & Fault-Tolerant Distributed File Storage",
    period: "2024 – Present",
    icon: MdStorage,
    gradient: "linear-gradient(120deg, rgba(16,185,129,0.85), rgba(37,99,235,0.85))",
    tech: ["Flask", "RESTful API", "PostgreSQL", "Docker", "GitHub Actions", "JavaScript", "TailwindCSS"],
    bullets: [
      "Engineered scalable file storage system with metadata management, replication, and consistency enforcement.",
      "Implemented concurrency control and secure file access; achieved 99.9% data integrity.",
      "Built monitoring and alerting for file arrival and processing status.",
      "Designed testable modular architecture enabling unit and integration testing.",
      "Applied SDLC best practices: version control, code reviews, documentation.",
    ],
    wide: true,
  },
  {
    id: "pdl3-forest-detection",
    title: "PDL-3 Forest Cover Detection via Satellite Imagery",
    period: "2026",
    icon: MdSatelliteAlt,
    gradient: "linear-gradient(120deg, rgba(5,150,105,0.88), rgba(21,128,61,0.85))",
    tech: ["Python", "TensorFlow", "PyTorch", "U-Net", "SegFormer", "TransUNet", "Sentinel-2", "STAC API", "PostGIS"],
    bullets: [
      "Research paper accepted at TQCEBT'26 for semantic segmentation of Sentinel-2 imagery.",
      "Compared U-Net, SegFormer, and TransUNet architectures for 16-bit multispectral data.",
      "Built end-to-end pipeline: STAC API ingestion, 16-bit preprocessing, model training, COG/vector tile generation.",
      "Validated on 50M+ pixel scenes across Singrauli, Hasdeo, Sundarbans, Kaziranga with MGRS tile boundary handling.",
      "Addressed peer reviewer comments and optimized data pipelines for publication.",
    ],
  },
  {
    id: "behavioral-analytics",
    title: "Behavioral Analytics & Insights Platform",
    period: "2025 – 2026",
    icon: MdAnalytics,
    gradient: "linear-gradient(120deg, rgba(139,92,246,0.85), rgba(217,70,239,0.8))",
    tech: ["Python", "Flask", "PostgreSQL", "Pandas", "NumPy", "REST APIs"],
    bullets: [
      "Built a Flask/PostgreSQL platform ingesting user event data (sessions, clicks, feature usage) into a normalized event schema for analysis.",
      "Enforced privacy and data quality by hashing PII at ingestion, restricting analytics access to role-based permissioned views, and quarantining malformed records for review instead of dropping them.",
      "Developed analytical models in Pandas/NumPy — weekly cohort retention and feature-usage churn analysis — surfacing 3 key churn drivers and 2 engagement drop-off points; covered ingestion and access-control logic with pytest tests in Dockerized environments.",
    ],
  },
]

export const CERTIFICATIONS = [
  {
    icon: MdVerified,
    text: "Google Cloud Skill Badge: Implement CI/CD Pipelines on Google Cloud (Intermediate)",
  },
  {
    icon: MdLibraryBooks,
    text: "Infosys Course Completion Certificate: Essentials of Cloud Computing (Aug 2025)",
  },
  {
    icon: MdEmojiEvents,
    text: "Google Cloud Study Jams 2023 — Cloud Fundamentals, Networking & Security, ML/AI, Prompt Engineering",
  },
]

export const SOCIALS = [
  {
    name: "Email",
    description: "hawaldarshaunak@gmail.com",
    href: "mailto:hawaldarshaunak@gmail.com",
    icon: MdEmail,
  },
  {
    name: "Phone",
    description: "+91 86687 95299",
    href: "tel:+918668795299",
    icon: MdPhone,
  },
  {
    name: "GitHub",
    description: "Contains source code of all of my projects.",
    href: "https://github.com/Shaun420",
    icon: DiGithubBadge,
  },
  {
    name: "LinkedIn",
    description: "Check out my technical skills, achievements and extracurricular activities.",
    href: "https://www.linkedin.com/in/shaunakhawaldar",
    icon: SiLinkedin,
  },
  {
    name: "Instagram",
    description: "Other social media account that I never use.",
    href: "https://www.instagram.com/shaunakhawaldar",
    icon: AiOutlineInstagram,
  },
]
