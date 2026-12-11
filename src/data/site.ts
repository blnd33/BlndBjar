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
  photo: "/images/blnd.jpg" as string | null,
  /** How far to zoom into the photo (1 = whole photo) and the point to zoom toward (x% y%). */
  photoZoom: 1.55,
  photoFocus: "50% 30%",
  email: "blnd.bjar121@gmail.com",
  phone: "+964 750 730 8005",
  /** Phone number in international format without "+" or spaces, used for WhatsApp links. */
  whatsapp: "9647507308005",
  resumeUrl: null as string | null, // TODO: e.g. "/blnd-cv.pdf" (put the PDF in /public)
  socials: [
    { label: "GitHub", href: "https://github.com/blnd33" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/blnd-bjar-870751349/" },
    { label: "Instagram", href: "https://www.instagram.com/blndbjar1/" },
    { label: "WhatsApp", href: "https://wa.me/9647507308005" },
  ] satisfies SocialLink[],
  available: true, // shows the "available for work" badge
};

export const about = {
  paragraphs: [
    "I'm a full stack developer who loves turning ideas into products people actually enjoy using. I work across the whole stack, from database design and APIs to animated, accessible front ends.",
    "I graduated from Nawroz University in 2025, and I founded Coda Tech, an agency that builds websites, web apps and digital products for businesses.",
    "I currently serve as an IT Specialist at the Kurdistan Regional Government's Department of Information Technology (KRG DIT), having previously worked as an IT & Lab Assistant at RAND Institute.",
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
  url: "https://coda-agency.net/" as string | null,
  logo: "/images/logos/coda.webp",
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

/** href: optional link for the place. logo: optional round logo in /public/images/logos. */
export type TimelineItem = { year: string; title: string; place: string; href?: string; logo?: string; logoBg?: "light" | "dark"; text: string };

export const timeline: TimelineItem[] = [
  // TODO: adjust years and add your own milestones
  { year: "2021", title: "Started Computer Science", place: "Nawroz University", href: "https://nawroz.edu.krd/", logo: "/images/logos/nawroz.png", text: "Began my degree and fell in love with building for the web." },
  { year: "2022", title: "First freelance projects", place: "Freelance", text: "Built websites for local businesses and learned how real clients think." },
  { year: "2024", title: "Founded Coda Tech", place: "Coda Tech", href: "https://coda-agency.net/", logo: "/images/logos/coda.webp", logoBg: "dark", text: "Started my own agency to deliver websites and web apps for businesses." },
  { year: "2025", title: "Graduated", place: "Nawroz University", href: "https://nawroz.edu.krd/", logo: "/images/logos/nawroz.png", text: "Finished my degree while running Coda Tech." },
  {
    year: "2025 – 2026",
    title: "IT & Lab Assistant",
    place: "RAND Institute",
    href: "https://www.instagram.com/rand_institute/",
    logo: "/images/logos/rand.jpg",
    text: "Maintained the institute's computer labs and IT infrastructure, and provided technical support to students and staff.",
  },
  {
    year: "2026 – Now",
    title: "IT Specialist",
    place: "KRG · Department of Information Technology",
    href: "https://www.instagram.com/krg.dit/",
    logo: "/images/logos/krg-dit.jpg",
    text: "Support and maintain IT systems, networks and digital services for the Kurdistan Regional Government.",
  },
  { year: "Now", title: "Founder & Full Stack Developer", place: "Coda Tech", href: "https://coda-agency.net/", logo: "/images/logos/coda.webp", logoBg: "dark", text: "Leading projects end to end and growing the agency." },
];

export type Project = {
  slug: string;
  title: string;
  category: "Web App" | "Mobile" | "POS & Retail" | "E-commerce" | "Desktop" | "Website";
  year: string;
  summary: string;
  role: string;
  client?: string;
  stack: string[];
  liveUrl?: string;
  repoUrl?: string;
  /** Screenshots in /public/projects/<slug>/... — the first one is the cover. */
  images: string[];
  /** Phone-size screenshots (390×844), shown in phone frames. */
  mobileImages?: string[];
  /** Client's brand logo, shown on the card, the cover and the project page. */
  logo?: string;
  /** Background behind the logo: "light" (white) or "dark" (default). */
  logoBg?: "light" | "dark";
  /** Brands/stores that use this product, shown with their logos on the project page. */
  usedBy?: { name: string; logo: string; logoBg?: "light" | "dark" }[];
  /** Two colors used for the animated placeholder cover when there are no images yet. */
  colors: [string, string];
  featured?: boolean;
  /** A few headline numbers, shown when this is the featured project on the home page. */
  facts?: { value: string; label: string }[];
  overview: string;
  challenge: string;
  solution: string;
  features: string[];
};

// Real projects, built with Coda Tech. Descriptions come from each project's README.
// Live projects with screenshots come first. TODO: add screenshots for the rest, and check the years.
export const projects: Project[] = [
  {
    slug: "lattafa-business-system",
    title: "Lattafa Perfume Business System",
    category: "POS & Retail",
    year: "2026",
    summary: "A complete perfume business system: point of sale, admin, a delegate (sales rep) app, a custom customer menu and a luxury B2B wholesale catalogue.",
    role: "Full stack developer",
    client: "Lattafa perfume business",
    liveUrl: "https://lattafa-system.com/",
    stack: ["Laravel 13", "React", "TypeScript", "Vite", "Tailwind CSS"],
    images: ["/projects/lattafa-business-system/cover.webp", "/projects/lattafa-business-system/menu.webp", "/projects/lattafa-business-system/catalogue.webp", "/projects/lattafa-business-system/catalogue-perfumes.webp", "/projects/lattafa-business-system/admin.webp"],
    mobileImages: ["/projects/lattafa-business-system/mobile-menu.webp", "/projects/lattafa-business-system/mobile-menu-perfumes.webp", "/projects/lattafa-business-system/mobile-catalogue.webp"],
    logo: "/images/logos/lattafa.png",
    colors: ["#d4a373", "#7c3aed"],
    featured: true,
    facts: [
      { value: "240+", label: "perfumes" },
      { value: "4", label: "connected apps" },
      { value: "3", label: "languages" },
    ],
    overview:
      "One system runs the whole perfume business: in-store sales, stock, sales reps on the road, a custom digital menu for customers, and international wholesale buyers.",
    challenge:
      "Three sales channels (store, delegates and wholesale catalogue) each needed their own stock and pricing rules, and new perfumes had to reach every channel automatically.",
    solution:
      "A Laravel back end with separate React apps for the POS, admin, delegates and catalogue. In the wholesale catalogue, shops and distributors unlock their own USD prices with a private code, and their orders reserve stock until the owner approves them.",
    features: [
      "Point of sale",
      "Custom customer menu in English, Arabic and Kurdish",
      "Wholesale catalogue with 240+ perfumes for buyers in Iraq and Turkey",
      "Delegate app with its own inventory",
      "B2B wholesale catalogue with private price codes",
      "Orders that reserve stock and wait for approval",
      "Excel import templates",
    ],
  },
  {
    slug: "harekar-group",
    title: "Harekar Group",
    category: "Website",
    year: "2026",
    summary: "A multilingual corporate website for Harekar Group, a security company in Erbil serving the Kurdistan Region since 2008.",
    role: "Full stack developer",
    client: "Harekar Group",
    liveUrl: "https://harekar.coda-agency.net/en",
    stack: ["Next.js", "React", "Arabic RTL"],
    images: ["/projects/harekar-group/cover.webp", "/projects/harekar-group/stats.webp", "/projects/harekar-group/services.webp", "/projects/harekar-group/clients.webp", "/projects/harekar-group/careers.webp", "/projects/harekar-group/kurdish.webp"],
    mobileImages: ["/projects/harekar-group/mobile-home.webp", "/projects/harekar-group/mobile-services.webp"],
    logo: "/images/logos/harekar-group.webp",
    logoBg: "dark",
    colors: ["#d4912a", "#1f2937"],
    overview:
      "Harekar Group provides security, emergency response and operational support across the Kurdistan Region of Iraq, from static and mobile security to K9 units and armored vehicles. The website presents the company, its services and its track record to clients and job seekers.",
    challenge:
      "Thirteen service lines, more than a thousand active units and a long list of international clients had to be presented clearly, in English, Arabic and Kurdish.",
    solution:
      "A Next.js website with animated company stats, a service carousel, a clients wall, careers and FAQ pages, and full right-to-left layouts for Arabic and Kurdish.",
    features: [
      "English, Arabic and Kurdish (right-to-left)",
      "Animated company stats",
      "13 service lines with detail sections",
      "Clients wall",
      "Careers and FAQ pages",
      "Security assessment requests",
    ],
  },
  {
    slug: "padel-house",
    title: "Padel House",
    category: "Web App",
    year: "2026",
    summary: "Website, court booking, gaming lounge booking, training and an online store for Padel House, a padel venue in Duhok.",
    role: "Full stack developer",
    client: "Padel House, Duhok",
    stack: ["Python", "Flask", "Cloudflare", "POS integration"],
    liveUrl: "https://padel-house.net/",
    images: ["/projects/padel-house/cover.webp", "/projects/padel-house/booking.webp", "/projects/padel-house/gaming.webp", "/projects/padel-house/training.webp", "/projects/padel-house/store.webp"],
    mobileImages: ["/projects/padel-house/mobile-home.webp", "/projects/padel-house/mobile-booking.webp"],
    logo: "/images/logos/padel-house.webp",
    logoBg: "light",
    colors: ["#f97316", "#1e1b4b"],
    featured: true,
    overview:
      "Padel House has two courts, a gaming lounge with 14 PCs, 2 PlayStations and a racing wheel, a coach and a shop. One website lets customers book all of it.",
    challenge:
      "Courts, gaming stations and private training each have their own time slots and prices, and the venue's front desk needed everything in one place.",
    solution:
      "A Flask platform with the public website, booking, store and training pages, connected to the venue's POS. The gaming PCs run our Gaming House station app, which bills every minute through the same POS.",
    features: [
      "Court booking with no prepayment and free cancellation",
      "Gaming booking: PCs, PlayStations and racing wheel",
      "Online store for rackets, balls and accessories",
      "Private training with a coach",
      "News and community pages",
    ],
  },
  {
    slug: "verda-padel",
    title: "Verda Padel",
    category: "Website",
    year: "2026",
    summary: "A bold, modern website for Verda Padel with court booking requests, a store and Arabic / English support.",
    role: "Design & full stack development",
    client: "Verda Padel",
    stack: ["Python", "Flask", "Nginx", "Ubuntu"],
    liveUrl: "https://verda-padel.com/",
    images: ["/projects/verda-padel/cover.webp", "/projects/verda-padel/booking.webp", "/projects/verda-padel/about.webp"],
    mobileImages: ["/projects/verda-padel/mobile-home.webp", "/projects/verda-padel/mobile-booking.webp"],
    logo: "/images/logos/verda-padel.webp",
    logoBg: "light",
    colors: ["#d9f99d", "#065f46"],
    featured: true,
    overview: "Verda Padel is open from noon until 4 AM. The site makes it easy to see prices, choose a court and send a booking request.",
    challenge: "Prices change between daytime and evening, and the team wanted to confirm each booking themselves instead of taking automatic bookings.",
    solution:
      "Customers choose a court and send a request that the team confirms. The site shows live opening hours and day/evening rates, and includes a store with a cart, an Arabic version and a light/dark theme.",
    features: ["Court booking requests confirmed by staff", "Day and evening pricing", "Store with cart", "Arabic and English", "Light and dark theme"],
  },
  {
    slug: "z-padel",
    title: "Z Padel",
    category: "Website",
    year: "2026",
    summary: "Court booking for Z Padel in Duhok, with 24/7 live court cameras that blur players' identities, and saved clips of your best points.",
    role: "Full stack developer",
    client: "Z Padel, Duhok",
    stack: ["Bootstrap 5", "JavaScript", "Live video", "Cloudflare"],
    liveUrl: "https://z-padel.com/",
    images: ["/projects/z-padel/cover.webp", "/projects/z-padel/courts.webp", "/projects/z-padel/booking.webp", "/projects/z-padel/tournaments.webp", "/projects/z-padel/arabic.webp"],
    mobileImages: ["/projects/z-padel/mobile-home.webp", "/projects/z-padel/mobile-booking.webp"],
    logo: "/images/logos/z-padel.webp",
    logoBg: "dark",
    colors: ["#d6c3a1", "#1e3a8a"],
    overview: "Z Padel's site handles bookings and adds something extra: players can watch the courts live and ask staff to save a clip of their best point.",
    challenge: "Showing live court video publicly without exposing who is playing.",
    solution:
      "A booking site with no upfront payment, plus a live view of both courts where players' identities are blurred. Staff can prepare a clip of any moment on request.",
    features: ["Free online booking", "Live 24/7 court view with identity blurring", "Saved match moments", "Tournaments and store", "English and Arabic"],
  },
  {
    slug: "dlovan-curtains",
    title: "Dlovan Curtains",
    category: "Website",
    year: "2026",
    summary: "An elegant showroom website for Dlovan Curtain, a luxury curtain specialist with over 15 years of experience.",
    role: "Design & development",
    client: "Dlovan Curtain",
    stack: ["Node.js", "Express", "JavaScript", "Nginx"],
    liveUrl: "https://dlovan-curtains.com/",
    images: ["/projects/dlovan-curtains/cover.png", "/projects/dlovan-curtains/collection.webp"],
    mobileImages: ["/projects/dlovan-curtains/mobile-home.webp", "/projects/dlovan-curtains/mobile-collection.webp"],
    logo: "/images/logos/dlovan-curtains.webp",
    logoBg: "dark",
    colors: ["#c9a96e", "#14532d"],
    overview: "A website that presents Dlovan's curtain collections and brings visitors into the showroom.",
    challenge: "Making a showroom business feel premium online and turning visitors into consultation bookings.",
    solution:
      "A refined, image-led design with collections (luxury, blackout, sheer, rods, accessories, custom), a gallery, and clear calls to book a free consultation, in English and Arabic.",
    features: ["Product collections and gallery", "Free consultation booking", "English and Arabic", "Animated, image-led design"],
  },
  {
    slug: "dubai-skin",
    title: "Dubai Skin",
    category: "E-commerce",
    year: "2026",
    summary: "An online store for Dubai Skin, a luxury skincare brand inspired by the modern beauty of Dubai.",
    role: "Full stack developer",
    client: "Dubai Skin Pro Co.",
    liveUrl: "https://dubaiskin.co/",
    stack: ["Shopify", "Liquid", "JavaScript", "CSS"],
    images: ["/projects/dubai-skin/cover.webp", "/projects/dubai-skin/product.webp", "/projects/dubai-skin/about.webp"],
    mobileImages: ["/projects/dubai-skin/mobile-home.webp", "/projects/dubai-skin/mobile-product.webp"],
    logo: "/images/logos/dubai-skin.webp",
    logoBg: "dark",
    colors: ["#c9a14a", "#1a1a1a"],
    overview:
      "Dubai Skin sells a premium facial serum online. The store presents the product with a calm, editorial look that matches the brand.",
    challenge:
      "A single hero product has to carry the whole store, so the product page needed to explain the benefits clearly and make buying effortless on any device.",
    solution:
      "A custom Shopify storefront with a gold-and-cream design, a focused product page with a sticky add-to-cart bar, and clear pages for how to use the serum, care, shipping and returns.",
    features: ["Custom Shopify storefront", "Product page with sticky add-to-cart", "Customer accounts and cart", "How-to-use, FAQ and policy pages", "Mobile-first layout"],
  },
  {
    slug: "jango",
    title: "Jango Furniture",
    category: "E-commerce",
    year: "2026",
    summary: "An online furniture store for Jango, a modern furniture shop in Duhok, with a product catalogue, cart and blog.",
    role: "Full stack developer",
    client: "Jango Furniture",
    liveUrl: "https://jango-furniture.com/",
    stack: ["HTML", "CSS", "JavaScript", "Bootstrap 5", "GSAP", "Lenis"],
    images: ["/projects/jango/cover.webp", "/projects/jango/about.webp", "/projects/jango/product.webp"],
    mobileImages: ["/projects/jango/mobile-home.webp", "/projects/jango/mobile-product.webp"],
    logo: "/images/logos/jango.webp",
    logoBg: "light",
    colors: ["#3d5f4f", "#f5b819"],
    overview:
      "Jango sells modern furniture for living rooms, bedrooms and offices in Duhok and across the Kurdistan Region. The website is its online showroom.",
    challenge:
      "Customers want to see real photos and real prices before they visit, and the site had to feel as calm and premium as the furniture itself.",
    solution:
      "A fast, lightweight website with smooth GSAP and Lenis scrolling, a shop with product pages and a cart, an about page with the company's numbers, and a blog for home ideas.",
    features: ["Shop with product pages", "Shopping cart", "Smooth scroll animations", "About page with company stats", "Blog", "WhatsApp and phone contact"],
  },
  {
    slug: "mtx-retail-suite",
    title: "MTX Group Retail Suite",
    category: "POS & Retail",
    year: "2026",
    summary: "An offline-first POS and business management system that runs two completely independent stores from one install.",
    role: "Full stack developer",
    client: "MTX Group",
    stack: ["Electron", "JavaScript", "IndexedDB", "Node.js", "PWA"],
    liveUrl: "https://mtx-group.net/",
    images: ["/projects/mtx-retail-suite/cover.webp"],
    mobileImages: ["/projects/mtx-retail-suite/mobile-home.webp"],
    logo: "/images/logos/mtx-retail-suite.webp",
    logoBg: "dark",
    usedBy: [
      { name: "Melora", logo: "/images/logos/melora.webp", logoBg: "light" },
      { name: "Bangeen Crystal", logo: "/images/logos/bangeen-crystal.webp", logoBg: "light" },
    ],
    colors: ["#7a2e58", "#a87d2e"],
    overview:
      "MTX Group runs Melora (beauty and cosmetics) and Bangeen Crystal (crystal and glassware). One app serves both, and staff choose the store by clicking its logo.",
    challenge: "The two businesses must never share data, and the shops need to keep selling even when the internet is down.",
    solution:
      "Each store gets its own IndexedDB database, not a filtered view, so nothing is ever shared. The app works offline first, ships as an Electron desktop app and a kiosk mode, and gives each store its own accent color.",
    features: ["Store picker with fully separate databases", "Works offline", "Desktop app (Electron) and kiosk mode", "Per-store branding"],
  },
  {
    slug: "mayi-oil",
    title: "MayiOil",
    category: "Web App",
    year: "2026",
    summary: "A fuel station management system with shift operator sign-in, in Arabic with full right-to-left layout.",
    role: "Full stack developer",
    client: "MayiOil",
    stack: ["Vite", "JavaScript", "Arabic RTL", "Cloudflare"],
    liveUrl: "https://mayi-oil.com/login",
    images: ["/projects/mayi-oil/cover.webp"],
    mobileImages: ["/projects/mayi-oil/mobile-login.webp"],
    colors: ["#ef4444", "#3b82f6"],
    overview: "MayiOil runs the daily operations of a fuel station.",
    challenge: "TODO: describe the main challenge (e.g. shift handovers, fuel stock, cash).",
    solution: "A web app with separate sign-in for shift operators, built in Arabic with full RTL and a light/dark mode.",
    features: ["Shift operator sign-in", "Arabic RTL interface", "Light and dark mode"], // TODO: add the main features
  },
  {
    slug: "hergav-financial",
    title: "Hergav Financial & Stock Market",
    category: "Web App",
    year: "2026",
    summary: "A financial and stock market platform for Hergav, with separate sign-in for staff and customers.",
    role: "Full stack developer",
    client: "Hergav Exchange",
    liveUrl: "https://hargav.com/login",
    stack: ["Laravel", "Vite", "Tailwind CSS", "Arabic RTL"],
    images: ["/projects/hergav-financial/cover.webp"],
    mobileImages: ["/projects/hergav-financial/mobile-login.webp"],
    colors: ["#1e3a5f", "#2563eb"],
    overview:
      "Hergav is a financial and stock market company. This platform runs its day-to-day financial and trading operations in an Arabic, right-to-left interface.",
    challenge:
      "Staff, cashiers and customers all need access to the same financial and trading records, but each must see only what their role allows.",
    solution:
      "A Laravel application with role-based access: one sign-in for staff and cashiers, and a separate portal for customers, all in a clean Arabic interface that works on desktop and mobile.",
    features: ["Financial and stock market operations", "Staff and cashier accounts", "Customer portal", "Role-based access", "Arabic right-to-left interface"],
  },
  {
    slug: "coda-loyalty",
    title: "CODA Loyalty",
    category: "Web App",
    year: "2026",
    summary: "A multi-tenant digital loyalty card platform: one universal QR code for customers, branded cards and dashboards for every business.",
    role: "Full stack: architecture, API, web app, admin panels",
    client: "Coda Tech product",
    stack: ["Laravel 13", "Next.js 16", "TypeScript", "PostgreSQL", "Tailwind CSS", "PWA", "Web Push"],
    images: [],
    colors: ["#22d3ee", "#8b5cf6"],
    featured: true,
    overview:
      "CODA Loyalty replaces paper stamp cards. Customers keep one account and one QR code, and every business on the platform gets its own branded cards, programs and dashboard.",
    challenge:
      "One system had to serve three very different users (customers, business staff and the CODA team), support many businesses at once, and stay ready for future native Android and iOS apps.",
    solution:
      "A single Laravel REST API and one PostgreSQL database serve every interface, with Sanctum bearer tokens. The Next.js front end is an installable PWA that holds both the customer wallet and the business dashboard, so the coming mobile apps can reuse the same /api/v1 endpoints.",
    features: [
      "Customer wallet with one universal QR code",
      "Business dashboard: QR scanner, stamping, redemption",
      "Super admin with card designer and subscriptions",
      "Smart notifications: Web Push, inbox, reminders, 4 languages",
      "Map manager with branch pins and geofences across Iraq",
    ],
  },
  {
    slug: "orthotrack",
    title: "OrthoTrack",
    category: "Web App",
    year: "2026",
    summary: "A multi-branch orthopedic inventory and surgery system with a back-office admin panel and a phone-first, scan-driven operations app.",
    role: "Full stack developer",
    client: "Medical client, Duhok",
    stack: ["Laravel 13", "PostgreSQL", "Filament 5", "Livewire 4", "Redis", "Tailwind CSS 4", "PWA"],
    images: [],
    colors: ["#10b981", "#0ea5e9"],
    featured: true,
    overview:
      "OrthoTrack tracks orthopedic implants and instruments across several branches, from stock to the operating room, for doctors, cashiers, accountants and branch staff.",
    challenge:
      "Medical stock must be traceable and impossible to quietly change, staff work on their phones in busy branches, and the team needed the app in English, Arabic and Sorani Kurdish.",
    solution:
      "A Filament admin panel handles back-office work and reports, while a Livewire PWA gives staff a fast, barcode-scanning app. Both use one login that sends each role to the right place. The database uses append-only records, and the interface has full right-to-left support.",
    features: [
      "Barcode scanning with ZXing",
      "Role-based admin panel and operations app",
      "English, Arabic and Sorani Kurdish with full RTL",
      "Append-only stock history",
      "Installable PWA with offline support (Workbox)",
    ],
  },
  {
    slug: "rivalo",
    title: "RIVALO",
    category: "Mobile",
    year: "2026",
    summary: "Play. Win. Rise. A multi-sport tournament platform with Android and iPhone apps for players and a web admin panel for staff.",
    role: "Full stack & mobile developer",
    client: "Coda Tech client",
    stack: ["Flutter", "Laravel 13", "Filament 5", "REST API", "Design tokens"],
    images: [],
    colors: ["#f59e0b", "#ef4444"],
    featured: true,
    overview:
      "RIVALO lets players join and compete in tournaments across several sports from their phones, while staff run everything from a web admin panel and sellers use their own Seller Hub.",
    challenge:
      "The app had to look and feel the same on Android, iPhone and the web admin, and work in more than one language.",
    solution:
      "One Laravel API (/api/v1) powers a Flutter app for both platforms, a Filament admin panel and a Seller Hub. A shared design-token file is the single source of truth for the brand, and a translation tool checks coverage before release.",
    features: [
      "Android and iPhone apps from one Flutter codebase",
      "Web admin panel and Seller Hub",
      "Shared design system tokens",
      "Translation coverage checks",
      "Full docs: architecture, security, deployment, pilot runbook",
    ],
  },
  {
    slug: "sella",
    title: "Sella",
    category: "Mobile",
    year: "2026",
    summary: "Iraq's marketplace for new and used products: a Flutter mobile app, a Laravel back end and a Next.js website.",
    role: "Full stack & mobile developer",
    client: "Coda Tech client",
    stack: ["Flutter", "Laravel", "Next.js", "Tailwind CSS"],
    images: [],
    colors: ["#22c55e", "#14b8a6"],
    overview: "Sella is a marketplace where people in Iraq can buy and sell new and used products.",
    challenge: "TODO: describe the main challenge of this project.",
    solution:
      "A Flutter app for buyers and sellers, a Laravel API and admin, and a Next.js marketing website, all sharing one back end.",
    features: ["Buy and sell new or used products", "Mobile app for Android and iOS", "Localized interface", "Marketing website"],
  },

  {
    slug: "alpago",
    title: "Alpago Padel",
    category: "Web App",
    year: "2026",
    summary: "Court booking, admin panel and point of sale for Alpago, a padel venue in Duhok.",
    role: "Full stack developer",
    client: "Alpago, Duhok",
    stack: ["Python", "Flask", "SQLAlchemy", "Jinja", "Gunicorn"],
    images: [],
    colors: ["#84cc16", "#22d3ee"],
    overview: "Alpago needed one system to take court bookings, sell at the counter and manage staff.",
    challenge: "Super admins, admins and staff each need different access, and the POS must be quick to use during busy hours.",
    solution:
      "A Flask app with a public website, an admin panel and a POS, all behind one sign-in with permission-based access for each staff member.",
    features: ["Court booking", "Admin panel with roles and permissions", "Point of sale", "Staff accounts"],
  },
  {
    slug: "gaming-house",
    title: "Gaming House",
    category: "Desktop",
    year: "2026",
    summary: "A Windows station app for the Gaming House lounge at Padel House, Duhok: players launch games, and every minute is billed through the POS.",
    role: "Full stack & desktop developer",
    client: "Padel House, Duhok",
    stack: ["Electron", "React", "TypeScript", ".NET 10", "Python", "Flask"],
    images: [],
    logo: "/images/logos/gaming-house.webp",
    logoBg: "dark",
    colors: ["#6366f1", "#ec4899"],
    overview:
      "Each gaming PC runs a locked-down player app. Sessions start, run and are billed through the venue's existing POS.",
    challenge:
      "Billing has to be exact even when a PC sleeps, restarts or loses its connection, and customers must not be able to tamper with the installed games.",
    solution:
      "An Electron and React player interface talks to a .NET station agent on each PC, which reports to the venue's Flask POS. PCs are charged per minute, and any PC that loses contact is held for staff.",
    features: ["Player UI with real game launching", "Per-minute billing through the POS", "Station pairing codes", "Optional PC lock after each session", "Installer for venue PCs"],
  },
  {
    slug: "botanica",
    title: "Botanica",
    category: "E-commerce",
    year: "2026",
    summary: "A shop for flowers, living trees and gifts, with iOS and Android apps, a website and an API in one monorepo.",
    role: "Full stack & mobile developer",
    client: "Coda Tech client",
    stack: ["Expo", "React Native", "React", "Vite", "Laravel", "Turborepo", "Docker"],
    images: [],
    colors: ["#16a34a", "#f472b6"],
    overview: "Botanica sells flowers, living trees and gifts on mobile and on the web.",
    challenge: "Keeping the mobile app, the website and the API in step while a team builds them in parallel.",
    solution:
      "One Turborepo monorepo with one install and one CI pipeline: an Expo app for iOS and Android whose routes mirror the web app, a React website and a Laravel API.",
    features: ["iOS and Android app (Expo)", "Web shop", "Shared packages across apps", "One CI pipeline"],
  },
  {
    slug: "valetgo",
    title: "ValetGo",
    category: "Web App",
    year: "2026",
    summary: "Valet parking management: digital tickets, and customers request their car by scanning a QR code.",
    role: "Full stack developer",
    client: "Coda Tech client",
    stack: ["Laravel", "Blade", "Tailwind CSS", "SQLite"],
    images: [],
    colors: ["#0ea5e9", "#facc15"],
    overview: "ValetGo replaces paper valet tickets for businesses with one or more branches.",
    challenge: "Customers should get their car quickly without waiting at the desk, and staff need to see requests as they come in.",
    solution:
      "Each ticket has a QR code that opens a public page where the customer requests their car. The staff dashboard updates live, and tickets can be printed.",
    features: ["QR code car requests", "Live dashboard", "Printable tickets", "Businesses, branches and users", "Reports"],
  },
  {
    slug: "yalla-coda",
    title: "Yalla Coda",
    category: "Mobile",
    year: "2026",
    summary: "A Ludo-style board game for Android and iOS with its own characters and art, a PHP + MySQL back end and a live admin panel.",
    role: "Game & full stack developer",
    client: "Coda Tech product",
    stack: ["Flutter", "PHP", "MySQL"],
    images: [],
    colors: ["#f43f5e", "#facc15"],
    repoUrl: "https://github.com/blnd33/yalla-coda",
    overview: "Yalla Coda is our own take on a classic board game, with its own name, colors, logo, characters and art.",
    challenge: "Non-technical testers needed to run the whole game and its server without installing any developer tools.",
    solution:
      "A Flutter game for both platforms, a plain PHP and MySQL back end, and a one-click Windows script that sets up the database, starts the server and opens the game and admin panel.",
    features: ["Android and iOS game", "Live admin control panel", "One-click test setup", "English and Arabic docs"],
  },
  {
    slug: "roben-kunafa",
    title: "Roben Kunafa",
    category: "Website",
    year: "2026",
    summary: "A digital menu, website and POS system for Roben Kunafa, a kunafa and burger restaurant.",
    role: "Full stack developer",
    client: "Roben Kunafa",
    stack: [],
    images: [],
    logo: "/images/logos/roben-kunafa.webp",
    logoBg: "light",
    colors: ["#b91c3c", "#f5deb3"],
    overview:
      "Roben Kunafa is a restaurant that serves kunafa and burgers. It needed a modern way to show its menu, present the brand online and take orders at the counter.",
    challenge:
      "Two very different menus, sweet kunafa and savoury burgers, had to be easy to browse, and the menu, the website and the counter all had to show the same items and prices.",
    solution:
      "A digital menu customers open on their phones, a brand website, and a POS for the counter, all managed from one place so a price change shows up everywhere at once.",
    features: ["Digital menu for kunafa and burgers", "Brand website", "POS system for the counter", "One place to manage items and prices"],
  },
  {
    slug: "digital-invitations",
    title: "Digital Invitations",
    category: "Website",
    year: "2026",
    summary: "Animated digital invitations in several styles: envelope, gatefold, two-tone and video.",
    role: "Design & front end",
    client: "Private clients",
    stack: ["Next.js 16", "TypeScript", "Tailwind CSS", "Motion"],
    images: [],
    colors: ["#e11d48", "#f5d0a9"],
    overview: "Invitations that guests open on their phones, with animations that feel like opening a real card.",
    challenge: "Each client wanted a different look, and every invitation had to load fast on any phone.",
    solution: "One Next.js codebase with interchangeable styles (envelope, gatefold, two-tone, video), exported as static sites for fast hosting.",
    features: ["Several animated styles", "Static export for fast loading", "Mobile-first"],
  },
  {
    slug: "by-sheraz-studio",
    title: "By Sheraz Studio Tools",
    category: "Website",
    year: "2026",
    summary: "An AI video production toolkit: prompt builders, a 3D camera previs tool and reference libraries.",
    role: "Developer",
    client: "By Sheraz, Duhok",
    stack: ["HTML", "CSS", "JavaScript", "Three.js"],
    images: [],
    colors: ["#a855f7", "#f97316"],
    overview: "A hub of tools that help a video creator plan and write AI video prompts.",
    challenge: "Turning a creative process (shots, camera moves, hooks, transitions) into tools that give the exact prompt to use.",
    solution:
      "A set of interactive pages: an 11-step prompt builder, a camera director with 3D previs, keyframes and a timeline, and libraries for camera moves, hooks, transitions, sound and DaVinci edits.",
    features: ["11-step prompt builder", "3D camera previs with timeline", "Video-to-shot-list reference studio", "Libraries for camera, hooks, sound and edits"],
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
