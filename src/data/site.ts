/**
 * ─────────────────────────────────────────────────────────────
 *  ALL PORTFOLIO CONTENT LIVES HERE.
 *  Edit this file to change text, links, projects and timeline.
 *  Anything marked TODO is placeholder content — replace it.
 * ─────────────────────────────────────────────────────────────
 */

export type SocialLink = { label: string; href: string };

export const profile = {
  name: "Blnd Bjar Ismail",
  shortName: "Blnd",
  initials: "BI",
  role: "Full Stack Developer",
  roles: ["Full Stack Developer", "Founder of Coda Tech", "Problem Solver", "UI Engineer"],
  location: "Kurdistan, Iraq", // TODO: adjust city if you want, e.g. "Duhok, Kurdistan"
  tagline:
    "I design and build fast, modern web applications, from pixel-perfect interfaces to scalable back ends.",
  /**
   * Put your photo in /public/images (e.g. /public/images/blnd.jpg)
   * and set the path here. Leave null to show the animated monogram.
   */
  photo: null as string | null,
  email: "hello@example.com", // TODO: your public email
  resumeUrl: null as string | null, // TODO: e.g. "/blnd-cv.pdf" (put the PDF in /public)
  socials: [
    { label: "GitHub", href: "https://github.com/" }, // TODO
    { label: "LinkedIn", href: "https://linkedin.com/in/" }, // TODO
    { label: "Instagram", href: "https://instagram.com/" }, // TODO
  ] satisfies SocialLink[],
  available: true, // shows the "available for work" badge
};

export const about = {
  paragraphs: [
    "I'm a full stack developer who loves turning ideas into products people actually enjoy using. I work across the whole stack, from database design and APIs to animated, accessible front ends.",
    "I graduated from Nawroz University in 2025, and I founded Coda Tech, an agency that builds websites, web apps and digital products for businesses.",
  ],
  stats: [
    { value: 20, suffix: "+", label: "Projects shipped" }, // TODO: real numbers
    { value: 15, suffix: "+", label: "Happy clients" },
    { value: 4, suffix: "+", label: "Years coding" },
  ],
  education: {
    school: "Nawroz University",
    degree: "Bachelor's degree", // TODO: e.g. "B.Sc. Computer Science"
    year: "Graduated 2025",
  },
};

export const agency = {
  name: "Coda Tech",
  role: "Founder & Lead Developer",
  url: null as string | null, // TODO: e.g. "https://codatech.com"
  description:
    "Coda Tech is a digital agency that helps businesses grow with custom websites, web applications and branding. I lead the team from first idea to launch, and keep improving the product after it ships.",
  services: [
    { title: "Web Development", text: "Fast, SEO-friendly websites and landing pages built with modern frameworks.", icon: "code" },
    { title: "Web Applications", text: "Dashboards, SaaS platforms and internal tools with solid back ends.", icon: "layers" },
    { title: "UI / UX Design", text: "Clean, conversion-focused interfaces designed around your users.", icon: "palette" },
    { title: "Mobile Apps", text: "Cross-platform apps that share logic with your web product.", icon: "smartphone" },
    { title: "APIs & Integrations", text: "REST/GraphQL APIs, payments, auth and third-party integrations.", icon: "plug" },
    { title: "Maintenance & Hosting", text: "Deployment, monitoring and ongoing support after launch.", icon: "server" },
  ],
};

export const skills = {
  marquee: [
    "TypeScript", "JavaScript", "React", "Next.js", "Node.js", "Express", "Tailwind CSS",
    "PostgreSQL", "MongoDB", "Prisma", "Docker", "Git", "REST", "GraphQL", "Figma", "Vercel",
  ],
  groups: [
    { title: "Frontend", items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "GSAP"] },
    { title: "Backend", items: ["Node.js", "Express", "REST APIs", "GraphQL", "Auth", "Prisma"] },
    { title: "Database", items: ["PostgreSQL", "MySQL", "MongoDB", "Redis"] },
    { title: "Tools & DevOps", items: ["Git", "Docker", "Vercel", "Linux", "CI/CD", "Figma"] },
  ],
};

export type TimelineItem = { year: string; title: string; place: string; text: string };

export const timeline: TimelineItem[] = [
  // TODO: adjust years and add your own milestones
  { year: "2021", title: "Started Computer Science", place: "Nawroz University", text: "Began my degree and fell in love with building for the web." },
  { year: "2022", title: "First freelance projects", place: "Freelance", text: "Built websites for local businesses and learned how real clients think." },
  { year: "2024", title: "Founded Coda Tech", place: "Coda Tech", text: "Started my own agency to deliver websites and web apps for businesses." },
  { year: "2025", title: "Graduated", place: "Nawroz University", text: "Finished my degree while running Coda Tech." },
  { year: "Now", title: "Founder & Full Stack Developer", place: "Coda Tech", text: "Leading projects end to end and growing the agency." },
];

export type Project = {
  slug: string;
  title: string;
  category: "Web App" | "Website" | "Mobile" | "Backend" | "E-commerce";
  year: string;
  summary: string;
  role: string;
  client?: string;
  stack: string[];
  liveUrl?: string;
  repoUrl?: string;
  /** Screenshots in /public/projects/<slug>/... — the first one is the cover. */
  images: string[];
  /** Two colors used for the animated placeholder cover when there are no images yet. */
  colors: [string, string];
  featured?: boolean;
  overview: string;
  challenge: string;
  solution: string;
  features: string[];
};

// TODO: replace these example projects with your real ones.
export const projects: Project[] = [
  {
    slug: "example-ecommerce",
    title: "Example E-commerce Platform",
    category: "E-commerce",
    year: "2025",
    summary: "A full online store with product management, cart, checkout and an admin dashboard.",
    role: "Full stack: design, front end, back end, deployment",
    client: "Coda Tech client",
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "Stripe", "Tailwind CSS"],
    images: [],
    colors: ["#22d3ee", "#6366f1"],
    featured: true,
    overview: "Replace this with a short story of the project: who it was for and what it does.",
    challenge: "What problem did the client have? What made it hard?",
    solution: "How did you solve it? Which technical decisions mattered most?",
    features: ["Product catalog with filters", "Secure checkout", "Admin dashboard", "Order tracking"],
  },
  {
    slug: "example-dashboard",
    title: "Example SaaS Dashboard",
    category: "Web App",
    year: "2025",
    summary: "An analytics dashboard with real-time charts, team accounts and role-based access.",
    role: "Lead developer",
    stack: ["React", "Node.js", "Express", "MongoDB", "Socket.io"],
    images: [],
    colors: ["#a855f7", "#ec4899"],
    featured: true,
    overview: "Replace this with a short story of the project.",
    challenge: "What problem did it solve?",
    solution: "How did you build it?",
    features: ["Real-time charts", "Team management", "Role-based permissions", "CSV export"],
  },
  {
    slug: "example-agency-site",
    title: "Example Business Website",
    category: "Website",
    year: "2024",
    summary: "A fast, animated marketing website with a CMS so the client can edit content.",
    role: "Design & development",
    stack: ["Next.js", "Tailwind CSS", "Framer Motion", "Headless CMS"],
    images: [],
    colors: ["#10b981", "#22d3ee"],
    featured: true,
    overview: "Replace this with a short story of the project.",
    challenge: "What problem did it solve?",
    solution: "How did you build it?",
    features: ["Editable content", "95+ Lighthouse score", "Smooth animations", "Contact form"],
  },
  {
    slug: "example-rest-api",
    title: "Example REST API",
    category: "Backend",
    year: "2024",
    summary: "A documented, secure API powering a web and mobile client.",
    role: "Backend developer",
    stack: ["Node.js", "Express", "PostgreSQL", "JWT", "Docker"],
    images: [],
    colors: ["#f59e0b", "#ef4444"],
    overview: "Replace this with a short story of the project.",
    challenge: "What problem did it solve?",
    solution: "How did you build it?",
    features: ["JWT authentication", "Rate limiting", "OpenAPI docs", "Dockerized deployment"],
  },
  {
    slug: "example-mobile-app",
    title: "Example Mobile App",
    category: "Mobile",
    year: "2024",
    summary: "A cross-platform mobile app sharing its API with the web product.",
    role: "Full stack developer",
    stack: ["React Native", "Expo", "Node.js", "MongoDB"],
    images: [],
    colors: ["#3b82f6", "#22d3ee"],
    overview: "Replace this with a short story of the project.",
    challenge: "What problem did it solve?",
    solution: "How did you build it?",
    features: ["Push notifications", "Offline support", "Login with phone", "Dark mode"],
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
