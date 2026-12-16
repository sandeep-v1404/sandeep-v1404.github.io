/**
 * Everything the portfolio says, in one place.
 *
 * Sources: resume.tex at the repo root (kept short; compiled to /resume.pdf in
 * CI) for the facts, plus longer-form detail the résumé has no room for: the
 * Track3D uploader write-up, the Urban Escape Tours README/design notes and
 * the Kshana extension README.
 * The portfolio may say more than the résumé, never something different.
 *
 * Inline `**bold**` in bullet text renders as <strong> (see <RichText>).
 */

export const PROFILE = {
  name: "Sandeep Valpasani",
  shortName: "Sandeep",
  initials: "SV",
  role: "Software Engineer",
  specialty: "Frontend / Full-Stack",
  headline: "I build fast, reliable web and mobile products.",
  summary:
    "Software engineer with 3+ years of experience across React, Next.js, React Native and TypeScript. I ship production features end to end, from resumable large-file uploads and role-based access control to full-stack business software, and I care about tests, performance and clean, reusable UI.",
  /** Strongest skills, in order. */
  focus: ["React", "Next.js", "TypeScript", "React Native", "Node.js"],
  photo: "/images/sandeep-desk.webp",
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
  /** Text for the `live` link when the project has no source repo to show. */
  liveLabel?: string;
  repo?: string;
};

/** The flagship project, shown as the large feature card. */
export const FEATURED_PROJECT: Project & {
  context: string;
  highlights: { value: string; label: string }[];
  modules: string[];
} = {
  title: "Urban Escape Tours",
  tagline: "Full-stack website and business ERP for a travel agency",
  context:
    "Built solo, end to end, for a travel agency in Hyderabad. It runs on the free tiers of Netlify and Supabase, and the business uses it for its day-to-day operations.",
  date: "Dec 2026",
  stack: [
    "Next.js 16",
    "TypeScript",
    "Supabase",
    "PostgreSQL",
    "Tailwind CSS v4",
    "shadcn/ui",
    "React PDF",
    "Recharts",
    "Zoho SMTP",
    "Netlify",
  ],
  live: "https://urbanescapetours.in",
  /** What the staff side covers (from the project README). */
  modules: [
    "Enquiry inbox",
    "Quotation builder",
    "Customer CRM",
    "Trips & vehicle calendar",
    "Payments & expenses",
    "GST invoices",
    "Fleet & compliance",
    "Website CMS",
    "Reports (CSV + PDF)",
    "Theme builder",
    "Guest trip pass",
    "Email notifications",
  ],
  highlights: [
    { value: "19", label: "PostgreSQL tables with row-level security" },
    { value: "87", label: "Automated database tests" },
    { value: "4", label: "PDF document types generated in the browser" },
    { value: "5", label: "Automated email flows for customers and staff" },
  ],
  points: [
    "Tour packages, quote requests and WhatsApp enquiries for customers; enquiries, CRM, quotations, trips, invoices, expenses and reports for staff.",
    "**19-table PostgreSQL schema** with row-level security, column-level grants, exclusion constraints that block vehicle and driver double-booking, and auto-numbering triggers.",
    "Quotation engine (per-km and fixed pricing, two-tier extra-km rules, live WhatsApp message) with quotations, GST invoices, brochures and duty slips as **client-side PDFs** to stay within serverless limits.",
    "Cash-basis trip accounting, KPI dashboards, CSV/JSON exports, token-gated guest trip passes, and **technical SEO** (JSON-LD, sitemap, on-demand cache revalidation).",
    "**Transactional email via Zoho SMTP**: enquiry alerts and confirmations, booking confirmations, payment receipts and a daily 7 AM staff summary from a scheduled function.",
  ],
};

export type CaseStudy = {
  id: string;
  kicker: string;
  title: string;
  context: string;
  /** "Steps" read as a sequence; "Decisions" read as independent choices. */
  stepsLabel: string;
  steps: { title: string; text: string }[];
  takeaway: string;
  stack: string[];
  link?: { href: string; label: string };
};

/** Longer write-ups of the two pieces of work that best show how I work. */
export const CASE_STUDIES: CaseStudy[] = [
  {
    id: "resumable-uploads",
    kicker: "Track3D · Upload reliability",
    title: "Uploads that survive refreshes, restarts and dropped connections",
    context:
      "Site teams upload drone images, 360-degree videos and laser scans to Track3D's construction progress-tracking platform, often **thousands of files or several gigabytes per capture**, from connections that drop. If an upload failed halfway, they had to start again.",
    stepsLabel: "How it came together",
    steps: [
      {
        title: "Chunked, parallel uploads",
        text: "Integrated the company's **S3 multipart upload service** into the web app through its browser SDK, for 6 capture types, with parallel chunked uploads over presigned URLs.",
      },
      {
        title: "Resumable for up to 3 days",
        text: "Stored **File System Access API handles in IndexedDB**, so uploads pick up again after a refresh or browser restart. If the browser loses file permission, **one prompt** restores it instead of making users find every file again.",
      },
      {
        title: "Tracing the 403s",
        text: "Only large captures failed. Starting every file at once **queued thousands of presigned requests behind the browser's six-connection limit**, so the URLs expired before they were sent, and sessions opened up front were closed as idle.",
      },
      {
        title: "The fix",
        text: "Capped uploads at **10 concurrent files** and opened upload sessions in **batches of 200**, just before they were needed. The logic is covered by Jest tests.",
      },
    ],
    takeaway:
      "People only notice an uploader when it fails. Making it reliable for people working from a construction site is the kind of work I find most satisfying.",
    stack: ["Next.js", "TypeScript", "AWS S3 multipart", "File System Access API", "IndexedDB", "Jest"],
  },
  {
    id: "urban-escape",
    kicker: "Urban Escape Tours · Product design",
    title: "Software designed around how a business actually works",
    context:
      "A website and business system for a Hyderabad travel agency, built end to end on my own: the public site where customers browse tour packages and request quotes, the admin where staff handle **enquiries, quotations, trips, payments, expenses and invoices**, and a private trip pass for booked guests.",
    stepsLabel: "Decisions that shaped it",
    steps: [
      {
        title: "WhatsApp-first quotations",
        text: "Quotations are generated as **ready-to-send WhatsApp messages**, because that's where the agency reaches its customers.",
      },
      {
        title: "Tax decided at download",
        text: "GST is chosen **only when a PDF is downloaded** (none, or 5/12/18%, intra- or inter-state), because some customers need a tax invoice and others don't.",
      },
      {
        title: "Rules live in the database",
        text: "Vehicle and driver double-booking is blocked by **Postgres exclusion constraints**, not only in the UI, and document numbers come from per-year triggers. All 19 tables use **row-level security**, with column-level grants hiding internal fields like GSTIN, bank details and vehicle compliance data from the public.",
      },
      {
        title: "No secret key in the app",
        text: "The Supabase service-role key is never used. Guest trip passes, enquiry submission (**rate-limited to 5 an hour per phone**) and the scheduled staff summary go through **security-definer Postgres functions** that expose exactly the fields each one needs.",
      },
      {
        title: "Email that never blocks the business",
        text: "Transactional email through **Zoho SMTP** from the agency's own domain: enquiry alerts and customer confirmations, booking confirmations with the trip pass and packing list, payment receipts, traveller-details alerts, and a **7 AM staff summary** from a Netlify scheduled function. Sends are best-effort with short timeouts, so a slow mail server never stops an enquiry, trip or payment from saving.",
      },
      {
        title: "Engineered for free tiers",
        text: "Hosted on Netlify and Supabase free plans: **PDFs render in the browser** to stay within serverless time limits, receipt photos are compressed before upload, public pages refresh on edit **without a rebuild**, a health check keeps the free database from pausing, and the owner can download a full JSON backup.",
      },
      {
        title: "Tested without a live database",
        text: "**87 database tests** run every migration in an in-memory Postgres (PGlite) to check access rules, double-booking, numbering and trip-pass gating, and **30 logic tests** cover the quotation engine, GST maths and odometer settlement.",
      },
    ],
    takeaway: "A real business runs on it, and I owned every decision, from the schema to the PDF layout.",
    stack: [
      "Next.js 16",
      "Supabase",
      "PostgreSQL",
      "Row-level security",
      "React PDF",
      "Zoho SMTP",
      "Netlify Scheduled Functions",
      "PGlite",
    ],
    link: { href: "https://urbanescapetours.in", label: "urbanescapetours.in" },
  },
];

export const PROJECTS: Project[] = [
  {
    title: "Kshana",
    tagline: "A mindful new tab: focus, posture and eye breaks, and a companion that grows with your habits",
    date: "Aug 2025 – Dec 2026",
    stack: ["React 19", "TypeScript", "Manifest V3", "MediaPipe", "Turborepo", "Vitest"],
    live: "https://chromewebstore.google.com/detail/gaajbbanneedbgobhkiogoglhelkimmo",
    liveLabel: "Chrome Web Store",
    points: [
      "Rebuilt my earlier wellness extension (MindfulDesk) into a **Chrome new tab**: focus sessions that block distracting sites, eye and movement breaks, a breathing studio, weekly insights and a companion pet that levels up.",
      "**On-device posture check-ins**: the camera opens for about 2 seconds every few minutes, MediaPipe scores posture in an offscreen document, and check-ins skip themselves when you're away or on a video call. Frames are never stored.",
      "The background worker is the **single writer of state**, serialising actions from every tab through a shared, tested reducer. An AI coach runs on Chrome's built-in model or on Claude with your own key.",
      "**Private by design**: no account, server or analytics, and no site access at install; features ask for it only when turned on.",
    ],
  },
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
    items: ["React", "Next.js", "React Native", "Angular", "Preact Signals", "Chrome Extensions (MV3)", "Tailwind CSS", "shadcn/ui", "Material UI", "Chakra UI"],
  },
  {
    group: "Backend & Data",
    items: ["Node.js", "NestJS", "Express.js", "REST APIs", "GraphQL", "PostgreSQL", "MongoDB", "Supabase", "Firebase", "IndexedDB"],
  },
  {
    group: "Cloud & Tools",
    items: ["AWS (S3)", "Docker", "Netlify", "Git", "Jest", "Vitest", "Supertest", "Postman", "Mixpanel", "Linux", "Claude Code"],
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
  { href: "#case-studies", label: "Case studies" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
] as const;
