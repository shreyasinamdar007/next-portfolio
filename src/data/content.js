// All portfolio copy lives here so it can be edited without touching the layout.

export const profile = {
  name: "Shreyas Inamdar",
  firstName: "Shreyas",
  lastName: "Inamdar",
  role: "Senior Frontend Engineer",
  location: "Pune, India",
  intro:
    "I build frontends in React, Vue.js and microfrontend architecture, and I bring legacy apps back to life. Five-plus years of turning old code into products teams enjoy working on.",
  email: "shreyasinamdar7@gmail.com",
  linkedin: "https://www.linkedin.com/in/shreyasinamdar/",
  github: "https://github.com/shreyasinamdar007",
  cv: "/Shreyas_Inamdar_CV_2026.pdf",
  cvFileName: "Shreyas_Inamdar_CV_2026.pdf",
};

export const stats = [
  { label: "Prod bugs", tag: "Cavista", value: "−40%", fill: 40 },
  { label: "Response time", tag: "Perf", value: "−30%", fill: 30 },
  { label: "Automation", tag: "GenAI UI", value: "+60%", fill: 60 },
  { label: "Delivery", tag: "vs baseline", value: "+64%", fill: 64 },
];

export const experience = [
  {
    live: true,
    period: "07/2025 — Today",
    company: "Leah.ai · Pune",
    title: "Developer · Contract Lifecycle Management (CLM)",
    description:
      "A contract lifecycle management (CLM) platform that enterprise teams use to create, manage and sign contracts securely. I build reusable, responsive UI components in Vue.js and Bootstrap that speed up feature delivery and keep the experience consistent across the platform, while modernising its legacy frontend so new features are simpler to ship.",
    tech: "Vue.js · TypeScript · JavaScript · Bootstrap · ASP.NET",
  },
  {
    period: "09/2023 — 07/2025",
    company: "Cavista · Axxess Global · Pune",
    title: "Software Engineer, Frontend · Healthcare SaaS",
    description:
      "Moved Aurelia apps to Vue 3, led UI for the Axxess Intelligence GenAI feature, cut production bug reports 40% and response times 30%, and beat sprint delivery targets by 64%.",
    tech: "Vue 3 · Vuex · Vue Router · TypeScript · SASS · Agile",
  },
  {
    period: "08/2020 — 08/2023",
    company: "Coditas LLP · Pune",
    title: "Full-Stack Developer · Enterprise Modernisation",
    description:
      "Built React + TypeScript microfrontends with Redux Toolkit and Tailwind, reusable modules that cut feature build time 30%, Nest.js/TypeORM microservices, and Cypress + Jest suites.",
    tech: "React · Redux Toolkit · Nest.js · PostgreSQL · Jest · Cypress",
  },
];

export const projects = [
  {
    tag: "Personal project · Business tool",
    name: "Vivaran 3.0",
    image: "/projects/vivaran-dashboard.jpg",
    alt: "Vivaran dashboard showing monthly sales and purchase totals",
    description:
      "A LAN-only web app I built for my electrical-products business. It keeps monthly GST sales and purchase registers, exports them to Excel, and creates tax invoices, delivery challans and test certificates. The browser and server share one set of Zod schemas and GST calculations, so the totals on screen always match the database and the Excel file. It runs in Docker with automatic nightly backups.",
    tech: "React 19 · TypeScript · Vite · Tailwind v4 · TanStack Query · Fastify · MongoDB · Zod · Docker",
    note: "Screenshot shows sample data.",
  },
  {
    tag: "Personal project · Language learning",
    name: "Wortfluss",
    image: "/projects/wortfluss-home.jpg",
    alt: "Wortfluss home screen with daily goal, streak and sample German decks",
    description:
      "My own Anki alternative for learning German every day. FSRS spaced repetition, Anki .apkg import, der/die/das colour coding, cloze and picture cards, plus streaks, XP and a daily goal ring to make the habit stick. It ships as a Windows desktop app, and all data stays on my computer.",
    tech: "React 19 · TypeScript · Vite · Fastify · SQLite · Electron · ts-fsrs · Zod",
    note: "Screenshot shows the built-in sample decks.",
  },
];

export const skills = [
  {
    title: "Frontend",
    items: "React · Next.js · Vue 2/3 · TypeScript · Redux Toolkit · Vuex · Tailwind · Material UI · SASS",
  },
  {
    title: "Backend & data",
    items: "Node.js · Nest.js · Express · GraphQL · REST · PostgreSQL · MongoDB · Prisma · TypeORM",
  },
  {
    title: "Quality",
    items: "Jest · Cypress · unit & E2E · TDD · SOLID · design patterns · microfrontends",
  },
  {
    title: "Cloud & DevOps",
    items: "AWS · GCP · Docker · Kubernetes · GitHub Actions · Vite · Webpack · Claude Code certified",
  },
];

export const interests = [
  {
    icon: "bolt",
    title: "Nikola Tesla",
    text: "My biggest inspiration. I read about his life and inventions, and this page runs on his current.",
  },
  {
    icon: "chart",
    title: "Stock trading",
    text: "I trade the markets: discipline, risk management and finding signal in the noise.",
  },
  {
    icon: "language",
    title: "Deutsch",
    text: "Goethe B1 certified, now in a C1 course. Gerne auch auf Deutsch.",
  },
  {
    icon: "ball",
    title: "Lionel Messi",
    text: "A lifelong fan. Quiet consistency and beautiful execution are what I aim for in code.",
  },
];

export const extras =
  "Also: reading · PC gaming · ethical hacking (CTFs) · B.E. Computer Science, SPPU · AWS SA Associate (Udemy)";

export const languages = "English · Hindi · Marathi · Deutsch";
