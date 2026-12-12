// Résumé content for the Résumé page (src/pages/resume.astro).
// Edit text here; the page layout picks up changes automatically.

export const headline =
  "Full-Stack Software Engineer · Computer Science Student · STEM Educator · Outdoor Enthusiast";

export const location = "Fort Collins, Colorado";

export const contact = {
  email: "zachatorcodes@gmail.com",
  linkedin: "https://www.linkedin.com/in/zachatorcodes/",
  github: "https://github.com/ZachatorCodes",
};

/** "software" draws a green trail marker; "people" and "outdoors" draw amber ones. */
export type RoleKind = "software" | "people" | "outdoors";

export interface Role {
  title: string;
  org: string;
  place: string;
  dates: string;
  /** Optional extra detail shown after the location */
  note?: string;
  kind: RoleKind;
  bullets: string[];
  tags?: string[];
}

export const experience: Role[] = [
  {
    title: "Web Developer",
    org: "A1 Wildwater",
    place: "Fort Collins, CO",
    dates: "Aug 2026 – present",
    kind: "software",
    bullets: [
      "Rebuilding the company's WordPress website from scratch in Astro and TypeScript, optimized for SEO, GEO (generative-engine optimization) and AEO (answer-engine optimization) to grow online bookings",
      "Audited the existing site, redesigned navigation and booking flows around the FareHarbor booking integration, and planned permanent redirects to preserve search rankings",
    ],
    tags: ["Astro", "TypeScript", "SEO / GEO / AEO"],
  },
  {
    title: "Computer Science Teaching Assistant",
    org: "Front Range Community College",
    place: "Fort Collins, CO",
    dates: "Jan 2026 – May 2026",
    kind: "software",
    bullets: [
      "Helped about 20 Computer Architecture students build and debug their C assembler projects",
      "Led some of the class lessons",
    ],
    tags: ["C", "Assembly"],
  },
  {
    title: "Private / Group STEM Instructor",
    org: "iD Tech & Black Cat Tutoring",
    place: "Remote",
    dates: "May 2022 – present",
    kind: "people",
    bullets: [
      "Taught 150+ lessons to 50+ students aged 8-18 in programming, game development, game design and web development, in groups of up to 10 and one-on-one",
      "Founded Black Cat Tutoring (Mar 2025), my own tutoring business, where I design custom curricula and teach students to build with AI, including browser games made with Claude",
      "Keep parents and guardians informed with scheduling, regular progress updates and prompt reports of any concerns",
    ],
  },
  {
    title: "Whitewater Rafting Guide & Trip Lead",
    org: "A1 Wildwater",
    place: "Fort Collins, CO",
    dates: "May 2024 – present",
    note: "Trip Lead since May 2026",
    kind: "outdoors",
    bullets: [
      "Guided 600+ river miles on Class IV whitewater, running up to 2 trips a day with up to 7 guests per raft",
      "As trip lead, run trips of up to 50 guests and 7 guides: safety briefings, logistics, team coordination and rescues",
    ],
  },
  {
    title: "Outdoor Sports Sales Specialist",
    org: "REI",
    place: "Fort Collins, CO",
    dates: "Oct 2024 – present",
    kind: "people",
    bullets: [
      "Advise customers across river sports, snow sports, climbing and camping/backpacking",
      "Nominated for REI's Anderson Award (Sep 2026); earned a performance raise for co-op membership and REI Cooperative Action Fund donation sales",
    ],
  },
];

export const skills: { group: string; items: string[] }[] = [
  { group: "Languages", items: ["JavaScript", "TypeScript", "Java", "C++", "Ruby", "C", "SQL", "Python", "HTML/CSS"] },
  { group: "Frameworks", items: ["React", "Ruby on Rails", "Spring Boot", "SvelteKit (Svelte 5)", "Astro", "Next.js", "NestJS", "Sinatra", "Kaplay.js"] },
  { group: "Data", items: ["PostgreSQL", "MongoDB", "MariaDB", "Neon", "SQLite", "Drizzle ORM", "Prisma", "ActiveRecord", "dbdiagram.io"] },
  { group: "Testing & DevOps", items: ["Test-driven development", "Vitest", "Playwright", "JUnit", "Mockito", "JaCoCo", "Postman", "GitHub Actions", "Docker", "Maven", "CMake", "Qlty"] },
  { group: "Platforms & Tools", items: ["Git/GitHub", "Linux (WSL2)", "Vercel", "Render", "GitHub Pages", "Claude Code"] },
  { group: "UI", items: ["Tailwind CSS", "Material UI", "DaisyUI", "shadcn/ui"] },
  { group: "Practices", items: ["REST API design", "Agile/Scrum", "Peer code review", "Spec-driven development", "SEO / GEO / AEO"] },
];

export const education: { degree: string; school: string; place?: string; dates: string; details: string[] }[] = [
  {
    degree: "B.S. in Computer Science",
    school: "Colorado State University",
    place: "Fort Collins, CO",
    dates: "Aug 2026 – May 2028 (expected)",
    details: [
      "CSU Green & Gold Scholarship",
      "Coursework: Software Engineering, Probability & Statistics, Linear Algebra, Mathematics of Information Security",
    ],
  },
  {
    degree: "Associate of Science, with Honors",
    school: "Front Range Community College",
    place: "Fort Collins, CO",
    dates: "Aug 2024 – May 2026",
    details: [
      "Coursework: Computer Architecture & Assembly, Software Development with C++, Data Structures & Algorithms (Java), Calculus I-III",
    ],
  },
  {
    degree: "Software Engineering Certificate",
    school: "Flatiron School",
    dates: "Oct 2022 – Dec 2023",
    details: ["JavaScript, React, Ruby, Ruby on Rails, Sinatra, SQL"],
  },
];

export const certifications = [
  "Software Engineering Certificate, Flatiron School",
  "Swiftwater Rescue",
  "Wilderness First Responder (WFR)",
  "CPR/AED",
];

export const awards = [
  "Nominee, Anderson Award, REI (2026)",
  "CSU Green & Gold Scholarship, Colorado State University",
  "Associate of Science with Honors, Front Range Community College (2026)",
];

export const activities: { role?: string; text: string }[] = [
  {
    role: "Secretary",
    text: "Northern Colorado Grotto, a chapter of the National Speleological Society (Sep 2023 – present)",
  },
  { text: "Member, National Speleological Society" },
];
