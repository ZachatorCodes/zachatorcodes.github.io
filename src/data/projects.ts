export interface Project {
  title: string;
  /** Still in progress; shows a "WIP" tag next to the title */
  wip?: boolean;
  stack: string[];
  description: string;
  /** One line for the compact cards on the Projects page (non-featured only) */
  summary?: string;
  links: { label: string; href: string }[];
  featured?: boolean;
  /** Screenshot filename in src/assets/projects/, e.g. "habit-bingo.png" */
  image?: string;
  /** Describes the screenshot for screen readers */
  imageAlt?: string;
}

export const projects: Project[] = [
  {
    title: "Habit Bingo",
    wip: true,
    featured: true,
    image: "habit-bingo.png",
    imageAlt:
      "Habit Bingo's Today page: a sidebar menu, a list of habits to check off today and this month, and a 3-by-3 bingo card of monthly habits",
    stack: ["SvelteKit", "TypeScript", "PostgreSQL", "Claude Code", "Vercel", "Neon"],
    description:
      "A monthly habit-tracking bingo game for friend groups, live in production with 8 tagged releases. Built test-first with Claude Code using design specs, milestone plans and architecture decision records, with Google OAuth, rate-limited sign-in and 75+ Vitest and Playwright test files running in GitHub Actions CI.",
    links: [
      { label: "Live site", href: "https://habit-bingo.app" },
      {
        label: "Code",
        href: "https://github.com/ZachatorCodes/habit-bingo-v2",
      },
    ],
  },
  {
    title: "Trip-Planning Server",
    featured: true,
    image: "trip-planning-server.png",
    imageAlt:
      "Trip-planning app showing a route drawn across a map of the United States, above a list of stops with the distance of each leg and the running total",
    stack: ["Java", "Spring Boot", "JUnit", "Postman", "GitHub Actions"],
    description:
      "A REST API for planning trips, built in a 5-person Scrum team for Colorado State's Software Engineering course. It calculates geographic distances, builds tours and searches places. Every pull request is peer-reviewed, and merges deploy through CI/CD after passing JUnit, Mockito and Postman tests.",
    links: [],
  },
  {
    title: "Assembler & Virtual Machine",
    featured: true,
    image: "assembler-vm.png",
    imageAlt:
      "The main routine of an assembly program for the assembler: it sets up registers, loops with CMP and JAE, calls three functions with FUN, and ends with HALT",
    stack: ["C", "Assembly"],
    description:
      "An assembler that encodes assembly code to binary in simulated memory and runs it. Grew over 9 milestones to support conditional jumps, I/O, loops, and functions with parameters and return values.",
    links: [
      {
        label: "Code",
        href: "https://github.com/ZachatorCodes/csc2025-assembler",
      },
    ],
  },
  {
    title: "Kitty Connection",
    summary: "Full-stack cat-adoption app with shelters, applications and email alerts. My Flatiron capstone.",
    stack: ["React", "Ruby on Rails", "Material UI"],
    description:
      "A full-stack cat-adoption app where users browse shelters and cats and apply to adopt, limited to one application per cat. Includes BCrypt authentication and Action Mailer emails. My Flatiron School capstone.",
    links: [
      {
        label: "Code",
        href: "https://github.com/ZachatorCodes/kitty-connection",
      },
    ],
  },
  {
    title: "Billing System",
    summary: "Group-built C++ billing system backed by PostgreSQL.",
    stack: ["C++", "CMake", "PostgreSQL"],
    description:
      "A group-built C++ billing system backed by PostgreSQL through libpq, with dependencies managed by CMake and vcpkg.",
    links: [],
  },
  {
    title: "A1 Wildwater Website",
    wip: true,
    summary: "A fast, responsive rebuild of a rafting company's website.",
    stack: ["Astro", "TypeScript", "Tailwind CSS", "DaisyUI"],
    description:
      "A modern website for the A1 Wildwater team, built with Astro and TypeScript. Features a responsive design with Tailwind CSS and DaisyUI components.",
    links: [
      {
        label: "Live site",
        href: "https://zachatorcodes.github.io/a1wildwater",
      },
      {
        label: "Code",
        href: "https://github.com/ZachatorCodes/a1wildwater",
      },
    ],
  },
  {
    title: "NCG Website",
    wip: true,
    summary: "Single-page site for the Northern Colorado Grotto, my caving club, where I serve as secretary.",
    stack: ["React", "React Router", "Tailwind CSS", "DaisyUI"],
    description:
      "A single-page website for the Northern Colorado Grotto, a chapter of the National Speleological Society, where I serve as secretary.",
    links: [
      {
        label: "Live site",
        href: "https://zachatorcodes.github.io/noco-grotto/",
      },
    ],
  },
  {
    title: "Action Runner",
    summary: "Parkour browser game built with a student to teach planning, prompting and debugging with AI.",
    stack: ["JavaScript", "Three.js", "Claude"],
    description:
      "A parkour and exploration browser game created during tutoring sessions with a student by prompting Claude. Used to teach how to plan, prompt, and debug with AI. Plays on desktop and mobile.",
    links: [
      {
        label: "Live site",
        href: "https://zachatorcodes.github.io/tutoring-action-runner/",
      },
    ],
  },
  {
    title: "Steam Sale Finder",
    summary: "Finds Steam games on sale across vendors. My first JavaScript project.",
    stack: ["JavaScript", "HTML", "CSS"],
    description:
      "Finds Steam games on sale from multiple different vendors using CheapShark's public API. My first ever JavaScript project.",
    links: [
      {
        label: "Live site",
        href: "https://zachatorcodes.github.io/steam-sale-finder/",
      },
    ],
  },
];
