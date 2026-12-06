/**
 * Single source of truth for all site copy.
 *
 * Source of each fact:
 *  - "resume"  = Madhav_Aggarwal_SDE_Intern_Resume.pdf (current, primary source of truth)
 *  - "you"     = stated by Madhav in an earlier brief (not in the PDF)
 * Anything unknown is left undefined / marked TODO rather than invented.
 */

export const profile = {
  name: "Madhav Aggarwal",
  firstName: "Madhav",
  email: "aggarwalmadhav44@gmail.com", // resume
  linkedin: "https://www.linkedin.com/in/madhav-aggarwal-a90805374/", // resume
  linkedinLabel: "madhav-aggarwal-a90805374",
  github: "https://github.com/Madhav-Agg", // resume
  /** LeetCode profile URL, provided by Madhav. If unset, no link is rendered. */
  leetcode: "https://leetcode.com/u/Madhav_Aggarwal/" as string | undefined, // you
  githubHandle: "Madhav-Agg",
  resume: "/Madhav-Aggarwal-Resume.pdf",
  heroText:
    "B.Tech Robotics & Artificial Intelligence student at Chandigarh Engineering College, currently focused on Java, Spring Boot and backend development. I also build React interfaces and experiment with AI-powered applications on the side.",
};

export const education = {
  school: "Chandigarh Engineering College", // resume
  degree: "B.Tech", // resume
  field: "Robotics & Artificial Intelligence", // resume
  from: "2024",
  to: "2028",
  cgpa: "8.43 / 10", // resume
  coursework: ["Data Structures & Algorithms", "DBMS", "Computer Networks", "Software Engineering"], // you
};

export const experience = [
  {
    company: "Tensorik",
    role: "Web Development Intern",
    from: "JUNE 2025",
    to: "SEPT 2025",
    points: [
      "Developed responsive front-end components in React.js and JavaScript", // resume
      "Improved the UI/UX of internal tools and landing pages, turning team requirements into working interface changes", // resume
      "Validated front-end changes for cross-browser compatibility and accessibility", // resume
      "Collaborated in an Agile team, using Git to track and share front-end changes", // resume
    ],
    tech: ["JavaScript", "React.js", "Git", "Agile"],
  },
];

export interface Project {
  id: string;
  name: string;
  slug: string;
  blurb: string;
  built: string[];
  tech: string[];
  /** Architecture nodes — only what the resume states. */
  flow: string[];
  /** Real repo URL (resume). */
  repo: string;
  /** Real deployed URL, only when the resume links one. */
  demo?: string;
  /** Real screenshot in /public/screens, e.g. "/screens/x.webp". Rendered only when set. */
  screenshot?: { src: string; alt: string };
  /** Case-study text. Optional fields are simply left out when not provided. */
  study: {
    problem?: string;
    how: string;
    challenges?: string;
    learned?: string;
  };
}

export const projects: Project[] = [
  {
    id: "PROJECT_01",
    slug: "complaint-tracker",
    name: "Complaint Tracker",
    blurb:
      "A layered Spring Boot 3 REST application for creating, assigning and resolving complaints, deployed on Render as a public live demo.",
    built: [
      "Layered design: controller, service, repository and DTOs", // resume
      "6 REST endpoints: complaint creation, filtering, assignment, status updates and deletion", // resume
      "Bean Validation and centralized exception handling with JSON 400/404/500 responses", // resume
      "Enforced Open → In Progress → Resolved workflow", // resume
      "Spring Security form login with BCrypt and role-gated Admin/User pages", // resume
      "Docker multi-stage Maven build with PORT-based startup, deployed on Render", // resume
    ],
    tech: ["Java", "Spring Boot 3", "Spring Data JPA", "H2", "Spring Security", "Bean Validation", "Docker", "Maven", "Render"],
    flow: ["Controller", "Service", "Repository", "H2"],
    repo: "https://github.com/Madhav-Agg/Complaint-Tracker", // resume
    demo: "https://complaint-tracker-5d85.onrender.com/", // resume
    study: {
      how: "Requests enter the controller layer and pass Bean Validation, then go through the service and repository layers, persisted with Spring Data JPA on H2. Errors are handled centrally and returned as JSON 400/404/500 responses, and status changes follow the enforced Open → In Progress → Resolved workflow. Spring Security provides form login with BCrypt and role-gated Admin/User pages. A Docker multi-stage Maven build with PORT-based startup lets it run on Render.",
    },
  },
  {
    id: "PROJECT_02",
    slug: "inventory-management-api",
    name: "Inventory Management API",
    blurb:
      "A Spring Boot 3 REST API (Java 17, Spring Data JPA, MySQL) for managing products and stock, with validated input and structured JSON errors.",
    built: [
      "7 endpoints: product CRUD, stock adjustment, low-stock lookup and category/name search", // resume
      "Business rules: negative stock rejected (HTTP 400), duplicate SKUs rejected (HTTP 409)", // resume
      "Field-level validation and structured JSON error responses", // resume
      "5 Mockito unit tests covering these cases", // resume
      "Maven wrapper, environment-variable database configuration (.env.example) and a README endpoint reference for testing with Postman", // resume
    ],
    tech: ["Java 17", "Spring Boot 3", "Spring Data JPA", "MySQL", "Mockito", "Maven", "Postman"],
    flow: ["REST API", "Spring Boot", "Spring Data JPA", "MySQL"],
    repo: "https://github.com/Madhav-Agg/Inventory-Management-API", // resume
    study: {
      how: "Clients call the REST endpoints on the Spring Boot service, which validates input and applies the stock rules (negative stock → HTTP 400, duplicate SKU → HTTP 409) before reading and writing MySQL through Spring Data JPA. Failures come back as structured JSON errors. Database settings come from environment variables (.env.example), and the README documents every endpoint so the API can be run and tested with Postman.",
    },
  },
];

export interface SkillGroup {
  id: string;
  label: string;
  items: string[];
  learning?: boolean;
}

export const skillGroups: SkillGroup[] = [
  { id: "lang", label: "Languages", items: ["Java", "JavaScript", "TypeScript", "C", "HTML / CSS"] }, // resume
  {
    id: "back",
    label: "Backend",
    items: [
      "Spring Boot",
      "Spring Data JPA",
      "REST APIs",
      "JSON",
      "Bean Validation",
      "Exception handling",
      "Spring Security (basic): form login, BCrypt, role-based page access",
    ], // resume
  },
  { id: "db", label: "Databases", items: ["MySQL", "H2 (via JPA / Hibernate)", "Supabase", "Firebase"] }, // resume
  {
    id: "tools",
    label: "Developer tools",
    items: ["Git", "GitHub", "Postman", "Maven", "Docker (basic)", "Render", "VS Code", "JUnit / Mockito (exposure)"],
  }, // resume
  {
    id: "fund",
    label: "Fundamentals",
    items: ["Data structures & algorithms (150+ LeetCode problems)", "Debugging via HTTP status codes and JSON error responses"],
  }, // resume
  {
    id: "learn",
    label: "Currently learning",
    items: ["DSA", "Spring Security", "AI APIs", "RAG", "GenAI", "System Design"], // you
    learning: true,
  },
];

export const currently = [
  { tag: "CURRENTLY LEARNING", items: ["Java + DSA", "Spring Boot", "Spring Security", "REST APIs", "AI / RAG applications"] },
  { tag: "BUILDING", items: ["Full-stack applications", "Backend-focused projects", "AI-powered tools"] },
  { tag: "EXPERIMENTING WITH", items: ["AI APIs", "RAG", "GenAI applications"] },
  { tag: "NEXT:", items: ["Stronger backend fundamentals", "Better system design understanding", "More independent projects"] },
];

export interface Achievement {
  id: string;
  title: string;
  where: string;
  body: string;
  /** Small category stamp shown beside the check mark. */
  tag?: string;
  /** Big figure shown inside the card (only used for the LeetCode count). */
  stat?: { value: string; label: string };
  /** Optional link button; only rendered when href is set. */
  link?: { label: string; href?: string };
  /** Larger card in the top row. */
  lead?: boolean;
}

export const achievements: Achievement[] = [
  {
    id: "ACHIEVEMENT_01",
    title: "Problem Solving on LeetCode",
    where: "Data structures & algorithms",
    body: "Consistent practice strengthening data structures, algorithms and analytical problem-solving skills.",
    tag: "CODING",
    stat: { value: "150+", label: "PROBLEMS SOLVED" }, // you (resume says 100+; updated to 150+)
    link: { label: "VIEW LEETCODE PROFILE", href: profile.leetcode },
    lead: true,
  },
  {
    id: "ACHIEVEMENT_02",
    title: "Research Paper Presented",
    where: "NGM 2026 Conference",
    body: "Presented my research paper at the NGM 2026 Conference — Next-Gen Management: Shaping Global Futures — hosted by the School of Management, Universal AI University, Karjat.", // you
    tag: "RESEARCH",
    lead: true,
  },
  {
    id: "ACHIEVEMENT_03",
    title: "Smart India Hackathon 2025 — Internal Finalist",
    where: "Institute level",
    body: "Selected as an internal finalist through the institute-level round. Developed and presented a working solution to a real-world problem statement as part of a team.", // resume
    tag: "HACKATHON",
  },
  {
    id: "ACHIEVEMENT_04",
    title: "Technical Head",
    where: "Club leadership",
    body: "Coordinate the club's technical activities and organize events and workshops, helping members debug problems and understand technical concepts.", // resume
    tag: "LEADERSHIP",
  },
  {
    id: "ACHIEVEMENT_05",
    title: "1st Place — National Science Day Competition",
    where: "Chandigarh Engineering College",
    body: "Top project across the college, presented to a panel of faculty and external judges.", // resume
    tag: "WINNER",
  },
];

export const lookingFor = [
  "Software engineering internships",
  "Backend / Java opportunities",
  "Projects involving APIs and AI",
  "People who like building things",
];

export const navLinks = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "education", label: "Education" },
  { id: "achievements", label: "Achievements" },
  { id: "contact", label: "Contact" },
];
