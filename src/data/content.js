// ---------------------------------------------------------------------------
// ALL site content lives here. Edit this file only — no other file
// needs to change to update copy, links, skills, projects or videos.
// ---------------------------------------------------------------------------

export const profile = {
  name: "Nihala Nasreen Bahira",
  first: "Nihala",
  role: "Full-Stack Developer",
  location: "Kannur, Kerala, India",
  email: "nihalanasreenas@gmail.com",
  github: "https://github.com/nihalapkd2008-debug",
  githubRepos: "https://github.com/nihalapkd2008-debug?tab=repositories",
  linkedin: "https://www.linkedin.com/in/nihala-nasreen-636094418/",
  linkedinActivity: "https://www.linkedin.com/in/nihala-nasreen-636094418/recent-activity/all/",
  resumeUrl: null, // set to "/resume.pdf" after adding the file to public/
};

export const hero = {
  backgroundWord: "PORTFOLIO",
  titleLines: ["Full-Stack", "Developer"],
  intro:
    "I design and build complete web applications — React on the front, Django REST on the back, PostgreSQL underneath. QELVORA, my flagship build, brings that stack together end-to-end.",
  techHighlights: ["React", "Python", "Django REST Framework", "PostgreSQL"],
  portrait: "/images/74bf2a5852cce0123935e1ed36c40f1c.png", 
};

export const about = {
  eyebrow: "01 — About",
  heading: "Built end-to-end, not stitched together.",
  paragraphs: [
    "I’m Nihala Nasreen Bahira, a full-stack developer based in Kannur, Kerala. I’m studying at Zaitoon International Campus, Zaitoon, Payyannur, Kannur, while developing practical skills through hands-on web projects. I work across the whole application — React components, Django REST APIs, and PostgreSQL data models.",
    "My background is hands-on: I learned by building, then kept building once the interfaces stopped being the hard part. QELVORA is the project that consolidated that — a three-role fashion e-commerce platform I designed, built, and integrated myself, with JWT authentication, Google sign-in, role-based permissions, product and category management, cart and wishlist, order handling, and an admin dashboard.",
    "I care about clean architecture, honest copy, and interfaces that are clear, considered, and reliable.",
  ],
  facts: [
    { label: "Campus",    value: "Zaitoon International Campus, Payyannur, Kannur" },
    { label: "Based in",   value: "Kannur, Kerala, India" },
    { label: "Focus",      value: "Full-stack web development" },
    { label: "Stack",      value: "React · Django REST · PostgreSQL" },
  ],
};

export const skills = {
  Frontend: [
    "HTML5",
    "CSS3",
    "Tailwind CSS",
    "JavaScript",
    "React.js",
    "React Router",
    "Axios",
    "Redux Toolkit",
    "Responsive Web Design",
  ],
  Backend: [
    "Python",
    "Django",
    "Django REST Framework",
    "REST API Development",
    "JWT Authentication",
    "Google Authentication",
    "Role-Based Access Control",
  ],
  Database: ["PostgreSQL", "Database Design", "CRUD Operations"],
  "Tools & Workflow": [
    "Git",
    "GitHub",
    "VS Code",
    "Vite",
    "API Integration",
    "Frontend/Backend Integration",
    "Testing & Debugging",
  ],
};

export const featured = {
  index: "03",
  eyebrow: "Featured Project",
  name: "QELVORA",
  tagline: "Premium Full-Stack Fashion E-Commerce",
  overview:
    "A production-style e-commerce platform built end-to-end with a React frontend and a Django REST Framework backend on PostgreSQL. Designed as a real product spec — not a tutorial — with three role types, secure authentication, and a working admin control surface.",
  architecture: [
    "React SPA (Vite) consumes a Django REST Framework API over HTTPS.",
    "PostgreSQL stores users, products, categories, carts, wishlists and orders.",
    "JWT access/refresh tokens secure protected routes; Google OAuth handles social sign-in.",
    "Role-based permissions (Customer, Vendor, Admin) are enforced server-side.",
    "Product listing uses server-side pagination; admin workflows drive vendor approval and content management.",
  ],
  features: [
    "React frontend with Redux Toolkit and Axios",
    "Django REST Framework backend",
    "PostgreSQL database",
    "JWT auth with access and refresh token handling",
    "Google authentication",
    "Customer, Vendor, and Admin roles",
    "Role-based permissions",
    "Product and category management",
    "Product pagination",
    "Shopping cart",
    "Wishlist",
    "Order management",
    "Vendor application and approval workflow",
    "Admin dashboard",
    "Frontend ↔ backend API integration",
  ],
  stack: {
    Frontend: ["React", "Redux Toolkit", "Axios", "Tailwind CSS"],
    Backend: ["Django", "Django REST Framework", "JWT", "Google OAuth"],
    Data: ["PostgreSQL"],
  },
  frontendRepo: "https://github.com/nihalapkd2008-debug/QELVORA",
  backendRepo: "https://github.com/nihalapkd2008-debug/QELVORA-backend",
  note: "The repositories are the source of truth. No live deployment URL has been verified.",
};

// ---------------------------------------------------------------------------
// FOUR PROJECT VIDEOS — replace titles/descriptions/links when ready.
// Videos are read from /public/videos/project-0X.mp4
// ---------------------------------------------------------------------------

export const projects = [
  {
    index: "01",
    title: "Aurea Clinic",
    description: "Website project preview.",
    tech: [],
    liveUrl: null,
    repoUrl: null,
    video: "/videos/Aurea%20clinic.mp4",
  },
  {
    index: "02",
    title: "Cavelle",
    description: "Website project preview.",
    tech: [],
    liveUrl: null,
    repoUrl: null,
    video: "/videos/Cavelle.mp4",
  },
  {
    index: "03",
    title: "Axera Academy",
    description: "Website project preview.",
    tech: [],
    liveUrl: null,
    repoUrl: null,
    video: "/videos/Student%20mngt.mp4",
  },
];


export const process = {
  eyebrow: "05 — Process",
  heading: "How I actually build.",
  steps: [
    {
      n: "01",
      title: "Understand the shape of the product",
      body:
        "Before code, I sketch the roles, the data, and the flows that matter. For QELVORA that meant deciding early what a Customer, a Vendor, and an Admin each needed to do — so the API and the schema could be designed around real behaviour.",
    },
    {
      n: "02",
      title: "Design the API before the UI",
      body:
        "I define the REST endpoints and the shape of the data on the Django side first. React then renders from a contract that already exists, which stops the frontend from inventing behaviour the backend can't support.",
    },
    {
      n: "03",
      title: "Build the interface with intent",
      body:
        "React components stay small and composable, with state kept close to where it's used and Redux Toolkit reserved for the parts that genuinely need a shared store — like cart and authentication state.",
    },
    {
      n: "04",
      title: "Integrate, test, harden",
      body:
        "Frontend and backend are joined early. Permissions are checked from both sides; tokens are handled with refresh flows; failure states are made visible. Then I keep testing against real flows until the edges stop surprising me.",
    },
    {
      n: "05",
      title: "Ship and refine",
      body:
        "Once an application is live, I revisit spacing, copy, empty states and error handling — the parts no one notices when they're right and everyone notices when they're wrong.",
    },
  ],
};

export const education = {
  eyebrow: "06 — Education",
  heading: "Formal and hands-on.",
  entries: [
    {
      title: "Zaitoon International Campus",
      detail: "Currently studying at Zaitoon International Campus.",
      meta: "Zaitoon, Payyannur, Kannur",
    },
    {
      title: "Higher Secondary (Plus Two)",
      detail: "Completed Higher Secondary Education with 92%.",
      meta: "Kerala, India",
    },
    {
      title: "ZIAS Full Stack Bootcamp",
      detail: "React and Python Full Stack Development.",
      meta: "React · Python · Django · REST APIs · PostgreSQL",
    },
  ],
};

export const achievements = {
  eyebrow: "07 — Highlights",
  heading: "Verified, not invented.",
  intro:
    "A short, honest record of what I've completed. Nothing here is a claim I can't point to a repository or transcript for.",
  items: [
    {
      title: "QELVORA — full-stack build completed end-to-end",
      detail:
        "Frontend, backend, database, authentication, roles and admin dashboard were all designed, implemented and integrated by me.",
      link: "https://github.com/nihalapkd2008-debug/QELVORA",
      linkLabel: "Frontend repo",
    },
    {
      title: "QELVORA — backend built on Django REST Framework + PostgreSQL",
      detail:
        "API contract, JWT authentication, Google sign-in, and role-based permissions implemented and integrated with the React frontend.",
      link: "https://github.com/nihalapkd2008-debug/QELVORA-backend",
      linkLabel: "Backend repo",
    },
    {
      title: "Higher Secondary — 92%",
      detail: "Completed Plus Two with 92%.",
    },
    {
      title: "ZIAS Full Stack Bootcamp — completed",
      detail: "React and Python Full Stack Development.",
    },
  ],
};

export const contact = {
  eyebrow: "08 — Contact",
  heading: "Let's talk.",
  intro:
    "For questions about my work, project discussions, or professional connections, the best way to reach me is by email.",
  email: "nihalanasreenas@gmail.com",
  formspree: {
    // Replace with your real Formspree endpoint (formspree.io) — for example:
    // "https://formspree.io/f/abcdwxyz"
    // While the placeholder is unset, the form displays an honest
    // "contact form not yet configured" note instead of pretending to work.
    endpoint: null,
  },
  links: [
    { label: "Email",               href: "mailto:nihalanasreenas@gmail.com" },
    { label: "GitHub profile",       href: "https://github.com/nihalapkd2008-debug" },
    { label: "GitHub repositories",  href: "https://github.com/nihalapkd2008-debug?tab=repositories" },
    { label: "LinkedIn profile",     href: "https://www.linkedin.com/in/nihala-nasreen-636094418/" },
    { label: "LinkedIn activity",    href: "https://www.linkedin.com/in/nihala-nasreen-636094418/recent-activity/all/" },
    { label: "Location",             href: null, value: "Kannur, Kerala, India" },
  ],
};

export const footer = {
  wordmark: "Nihala",
  tagline:
    "Full-stack developer based in Kannur, Kerala — building complete applications with React, Django REST, and PostgreSQL.",
  credit: "Designed and built by Nihala Nasreen Bahira.",
};