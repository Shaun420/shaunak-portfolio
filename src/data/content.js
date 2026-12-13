/* Single source of truth for homepage content — aligned to
   Shaunak_Hawaldar_Cloud_Analytics_Smart_Analytica.pdf (updated resume). */
import {
  MdCode,
  MdAnalytics,
  MdCloud,
  MdPsychology,
  MdWeb,
  MdStorage,
  MdTraffic,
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
    id: "ingestion-pipeline",
    title: "Multi-Source Data Ingestion, Reconciliation & Analytics Pipeline",
    period: "2024 – Present",
    icon: MdStorage,
    gradient: "linear-gradient(120deg, rgba(16,185,129,0.85), rgba(37,99,235,0.85))",
    tech: ["Python", "Flask", "PostgreSQL", "Docker", "GitHub Actions", "Pandas", "NumPy", "REST APIs"],
    bullets: [
      "Flask ingestion service pulling from 4 third-party REST APIs on scheduled runs — schema validation, type coercion, and duplicate detection before loading into PostgreSQL.",
      "Automated reconciliation (source-vs-loaded counts, checksums) with retry on mismatch plus failure/data-quality alerting — sustaining 99.9%+ record-level accuracy across ~1M rows.",
      "Pandas/NumPy transformations normalizing inconsistent schemas into curated, analytics-ready tables; containerized with Docker Compose and deployed via GitHub Actions CI/CD (tests, linting, migrations).",
    ],
    wide: true,
  },
  {
    id: "behavioral-analytics",
    title: "Behavioral Analytics & Insights Platform",
    period: "2025 – 2026",
    icon: MdAnalytics,
    gradient: "linear-gradient(120deg, rgba(139,92,246,0.85), rgba(217,70,239,0.8))",
    tech: ["Python", "Flask", "PostgreSQL", "Pandas", "NumPy", "REST APIs"],
    bullets: [
      "Flask/PostgreSQL platform ingesting user events (sessions, clicks, feature usage) into a normalized event schema.",
      "Privacy by design: PII hashed at ingestion, role-based permissioned views, malformed records quarantined for review instead of dropped.",
      "Cohort retention and feature-usage churn models surfaced 3 key churn drivers and 2 engagement drop-off points; ingestion/access logic covered with pytest in Dockerized environments.",
    ],
  },
  {
    id: "ai-traffic",
    title: "AI Traffic Management — YOLO Computer Vision",
    period: "2024",
    icon: MdTraffic,
    gradient: "linear-gradient(120deg, rgba(245,158,11,0.85), rgba(225,29,72,0.85))",
    tech: ["Python", "YOLOv8", "OpenCV", "NumPy", "Pandas", "Matplotlib", "Google Colab"],
    bullets: [
      "YOLO-based real-time object detection for traffic analysis and vehicle classification.",
      "Built for IEEE SSH 2024, a national-level hackathon.",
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
