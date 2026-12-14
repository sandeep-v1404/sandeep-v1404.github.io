/**
 * Everything the portfolio says, in one place. Source of truth: resume.tex
 * at the repo root (also compiled to /resume.pdf in CI). Keep them in step.
 *
 * Inline `**bold**` in bullet text renders as <strong> (see <RichText>).
 */

export const PROFILE = {
  name: "Sandeep Valpasani",
  shortName: "Sandeep",
  initials: "SV",
  role: "Software Engineer",
  headline: "I build fast, reliable web and mobile products.",
  summary:
    "Software engineer with 3+ years of experience across React, Next.js, React Native and TypeScript. I ship production features end to end, from resumable large-file uploads and role-based access control to full-stack business software, and I care about tests, performance and clean, reusable UI.",
  focus: ["React", "Next.js", "React Native", "TypeScript"],
  photo: "/images/sandeep.webp",
  siteUrl: "https://sandeep-v1404.github.io",
  resumeUrl: "/resume.pdf",
  email: "valpasanisandeep@gmail.com",
  phone: "+91 7013344159",
  phoneHref: "tel:+917013344159",
  github: "https://github.com/sandeep-v1404",
  githubHandle: "sandeep-v1404",
  linkedin: "https://www.linkedin.com/in/sandeep1404/",
  linkedinHandle: "sandeep1404",
} as const;

/** Headline numbers. Every figure is taken from the résumé. */
export const STATS = [
  { value: "3+", label: "Years building production software" },
  { value: "57", label: "Open-source pull requests merged" },
  { value: "350+", label: "Jest test cases written at Track3D" },
  { value: "9.0", label: "CGPA, B.E. Computer Science" },
] as const;

export type Experience = {
  company: string;
  url: string;
  note: string;
  role: string;
  period: string;
  mode: string;
  current?: boolean;
  prsUrl?: string;
  stack: string[];
  points: string[];
};

export const EXPERIENCE: Experience[] = [
  {
    company: "Track3D",
    url: "https://www.track3d.ai/",
    note: "AI-powered construction progress tracking & reality capture",
    role: "Software Engineer, Next.js",
    period: "Sep 2025 – Present",
    mode: "In office",
    current: true,
    stack: ["Next.js", "TypeScript", "Preact Signals", "AWS S3", "IndexedDB", "Tailwind CSS", "shadcn/ui", "Jest", "Mixpanel"],
    points: [
      "Integrated the company's **AWS S3 multipart upload service** into the web uploader through its browser SDK for **6 capture types** (drone images and panoramas, drone and 360-degree video, laser scans, BIM/takeoff files), using parallel chunked uploads over presigned URLs.",
      "Made large uploads **resumable across page refreshes and browser restarts** for up to 3 days by storing File System Access API handles in **IndexedDB**, with per-file permission recovery, offline detection and auto-reconnect.",
      "Fixed presigned-URL expiry (403) and idle-session failures on large captures by capping uploads at **10 concurrent files** and opening upload sessions in **batches of 200** just ahead of use.",
      "Built **enterprise and project user management (RBAC)**: roles, permissions, groups, invitations and bulk actions (assign groups, admins and regions) with search, filters and sorting.",
      "Developed **progress-tracking dashboards**: trend and time-series charts, alerts, configurable stages, bulk scheduling, saved views and split-view capture comparison, plus project onboarding tracked with **Mixpanel**.",
      "Built and maintained **11 feature modules** with **Preact Signals**, Tailwind CSS and shadcn/ui; wrote **29 Jest test suites (350+ test cases)** and moved **470+ icons** to tree-shakable named exports to cut bundle size.",
    ],
  },
  {
    company: "Safertek",
    url: "https://www.safertek.com/",
    note: "Supply chain and ERP software",
    role: "Software Developer, React Native",
    period: "Jul 2023 – Sep 2025",
    mode: "In office",
    stack: ["React Native", "TypeScript", "npm packages", "CI/CD"],
    points: [
      "Delivered **pixel-perfect, high-performance mobile apps** for the UWareOne ERP suite, turning wireframes into production features with designers and PMs.",
      "Built a reusable **UI component library** as a private npm package with documentation, keeping multiple applications consistent and maintainable.",
      "Implemented navigation flows, form handling, API integrations and **global error handling**, and optimized large lists with **lazy loading, memoization and FlatList tuning**.",
      "Set up automated **CI/CD pipelines**, reducing manual effort and accelerating release cycles.",
    ],
  },
  {
    company: "GoComet",
    url: "https://www.gocomet.com/",
    note: "Logistics SaaS, 500+ enterprise customers",
    role: "Software Developer Intern, React",
    period: "May 2022 – Oct 2022",
    mode: "Remote",
    stack: ["React", "REST APIs", "Unit testing"],
    points: [
      "Developed core React features of the **logistics management web app**, integrating **REST APIs** for shipment tracking, notifications and real-time updates.",
      "Improved reliability through better **exception handling** and **unit tests**, working with backend and QA teams on production releases.",
    ],
  },
  {
    company: "The Palisadoes Foundation",
    url: "https://www.palisadoes.org/",
    note: "Open-source non-profit",
    role: "Back-end Engineer, GitHub Externship",
    period: "Dec 2021 – May 2022",
    mode: "Remote",
    prsUrl: "https://github.com/PalisadoesFoundation/talawa-api/pulls?q=is%3Apr+author%3Asandeep-v1404+is%3Aclosed",
    stack: ["Node.js", "GraphQL", "Jest", "GitHub Actions"],
    points: [
      "Merged **47 pull requests** into Talawa API (Node.js, GraphQL), 35 of them adding or restructuring **Jest** unit and integration tests, increasing **unit test coverage by 60%**.",
      "Added a **test-coverage check to pull request CI** and fixed GitHub Actions workflows, speeding up delivery and code reviews.",
    ],
  },
  {
    company: "WorkTez",
    url: "https://github.com/Worktez/worktez",
    note: "Open-source project management tool",
    role: "Web Developer, Open Source",
    period: "Oct 2020 – May 2021",
    mode: "Remote",
    prsUrl: "https://github.com/Worktez/worktez/pulls?q=is%3Apr+author%3Asandeep-v1404+is%3Aclosed",
    stack: ["Angular", "Firebase", "Cloud Functions"],
    points: [
      "Merged **10 pull requests** into an open-source Angular and Firebase project-management app, including **Firebase Cloud Functions APIs** and role-based **authentication and permissions**.",
      "Built reusable **UI components** (performance charts, loaders, query filters, validated forms) for a consistent user experience.",
    ],
  },
];

export type Project = {
  title: string;
  tagline: string;
  date: string;
  stack: string[];
  points: string[];
  live?: string;
  repo?: string;
};

/** The flagship project, shown as the large feature card. */
export const FEATURED_PROJECT: Project & { highlights: { value: string; label: string }[] } = {
  title: "Urban Escape Tours",
  tagline: "Full-stack website and business ERP for a travel agency",
  date: "Dec 2026",
  stack: ["Next.js", "TypeScript", "Supabase", "PostgreSQL"],
  live: "https://urbanescapetours.in",
  highlights: [
    { value: "19", label: "PostgreSQL tables with row-level security" },
    { value: "87", label: "Automated database tests" },
    { value: "4", label: "PDF document types generated in the browser" },
  ],
  points: [
    "Tour packages, quote requests and WhatsApp enquiries for customers; enquiries, CRM, quotations, trips, invoices, expenses and reports for staff.",
    "**19-table PostgreSQL schema** with row-level security, column-level grants, exclusion constraints that block vehicle and driver double-booking, and auto-numbering triggers.",
    "Quotation engine (per-km and fixed pricing, two-tier extra-km rules, live WhatsApp message) with quotations, GST invoices, brochures and duty slips as **client-side PDFs** to stay within serverless limits.",
    "Cash-basis trip accounting, KPI dashboards, CSV/JSON exports, token-gated guest trip passes, and **technical SEO** (JSON-LD, sitemap, on-demand cache revalidation).",
  ],
};

export const PROJECTS: Project[] = [
  {
    title: "Mini Payroll App",
    tagline: "Full-stack payroll with timesheets, payruns and payslips",
    date: "Sep 2025",
    stack: ["React", "Node.js", "Express", "PostgreSQL", "Prisma", "AWS"],
    repo: "https://github.com/sandeep-v1404/mini-payrun",
    points: [
      "Authentication, employee management, timesheets and payruns, with **JWT auth and refresh-token rotation**.",
      "Automated payrun generation with payslip calculations and **PDF export to AWS S3**.",
      "**API tests with Jest and Supertest** plus a shared Postman collection.",
    ],
  },
  {
    title: "MindfulDesk",
    tagline: "Chrome extension for productivity and wellness",
    date: "Aug 2025",
    stack: ["React", "TypeScript", "Vite", "Manifest V3", "Tailwind CSS"],
    repo: "https://github.com/sandeep-v1404/wellness-extension-public/",
    points: [
      "Focus timer, hydration and mood tracking, breathing exercises and posture reminders.",
      "Packaged and published with an **open-source repository** for community feedback.",
    ],
  },
  {
    title: "Sathyabama Dental",
    tagline: "Digitalizing a dental hospital's department records",
    date: "Apr – Nov 2021",
    stack: ["React", "NestJS", "PostgreSQL", "TypeScript"],
    repo: "https://github.com/sandeep-v1404/sathyabama-dental",
    points: [
      "Designed the **application architecture** and department-wise forms backed by **NestJS REST APIs** and PostgreSQL.",
      "**Role-based access** for staff and admins in each department, with continuous deployment.",
    ],
  },
];

/** Smaller earlier work, listed compactly. */
export const MORE_PROJECTS: Project[] = [
  {
    title: "ClippyGo",
    tagline: "Store and reuse job-application details with one-click copy, drag-and-drop reordering and JSON import/export.",
    date: "Aug 2025",
    stack: ["React", "TypeScript"],
    live: "https://famous-taiyaki-4e31f2.netlify.app/",
    points: [],
  },
  {
    title: "eCommerce Application",
    tagline: "Full-stack store with Firestore, Cloud Functions, Razorpay payments and an admin dashboard.",
    date: "Mar – Apr 2021",
    stack: ["Angular", "Material UI", "Firebase"],
    repo: "https://github.com/sandeep-v1404/angular-ecommerce",
    points: [],
  },
];

export const SKILLS: { group: string; items: string[] }[] = [
  { group: "Languages", items: ["JavaScript", "TypeScript", "SQL", "Python", "Java", "Bash", "HTML/CSS"] },
  {
    group: "Frontend",
    items: ["React", "Next.js", "React Native", "Angular", "Preact Signals", "Tailwind CSS", "shadcn/ui", "Material UI", "Chakra UI"],
  },
  {
    group: "Backend & Data",
    items: ["Node.js", "NestJS", "Express.js", "REST APIs", "GraphQL", "PostgreSQL", "MongoDB", "Supabase", "Firebase", "IndexedDB"],
  },
  {
    group: "Cloud & Tools",
    items: ["AWS (S3)", "Docker", "Netlify", "Git", "Jest", "Supertest", "Postman", "Mixpanel", "Linux", "Claude Code"],
  },
];

export const EDUCATION = {
  school: "Sathyabama Institute of Science and Technology",
  url: "https://www.sathyabama.ac.in/",
  degree: "B.E. in Computer Science and Engineering",
  grade: "CGPA 9.0 / 10",
  period: "Jun 2019 – Aug 2023",
  place: "Chennai, Tamil Nadu",
};

export const ACHIEVEMENTS: { title: string; detail: string; url?: string }[] = [
  {
    title: "Rising Star Award",
    detail: "SODACODE2022 Hackathon by SODA Foundation",
    url: "https://twitter.com/sodafoundation/status/1529700476228251648",
  },
  { title: "First Prize", detail: "Web World event, Techno Summit 2020" },
  { title: "LiFT Scholarship 2022", detail: "Cloud Captain category" },
  { title: "MLH Hackathons", detail: "Participant in MLH INIT 2022 and MLH Local Hack Day 2022" },
];

export const NAV = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
] as const;
