export interface ServiceItem {
  index: string;
  id: string;
  title: string;
  shortLabel: string;
  timeline: string;
  usdRange: string;
  bdtRange: string;
  summary: string;
  deliverables: string[];
  relatedProjects: string[];
}

export interface ProjectCaseStudy {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  badge: "Live Beta" | "Live Store" | "Parent Ecosystem" | "In Progress" | "Brand System" | "Concept";
  dateLabel: string;
  year: string;
  clientOrOwner: string;
  services: string;
  stack: string;
  video?: string;
  poster?: string;
  altVideo?: string;
  altPoster?: string;
  liveUrl?: string;
  summary: string;
  problemAndGoal: string;
  architectureAndExecution: string[];
  metrics: { label: string; value: string; note: string }[];
}

export interface PricingPackage {
  id: string;
  name: string;
  timeline: string;
  summary: string;
  tiers: {
    tierName: "Basic" | "Standard" | "Premium";
    subtitle: string;
    usd: string;
    bdt: string;
    usdAmount: number;
    bdtAmount: number;
    features: string[];
  }[];
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  division: string;
  location: string;
  quote: string;
  focusAreas: string[];
  initials: string;
  photo: string;
  tone: string;
}

export interface InsightArticle {
  id: string;
  day: string;
  month: string;
  year: string;
  readTime: string;
  category: string;
  title: string;
  excerpt: string;
  image: string;
  imageKind?: "photo" | "mark";
  author: string;
  authorRole: string;
  body: string[];
  keyTakeaways: string[];
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export interface ScopeAddon {
  id: string;
  label: string;
  usd: number;
  bdt: number;
  recurring: boolean;
  applicablePackages: string[];
}

export const SCOPE_ADDONS: ScopeAddon[] = [
  {
    id: "copywriting",
    label: "Editorial Copywriting (per 5 pages)",
    usd: 150,
    bdt: 10000,
    recurring: false,
    applicablePackages: [
      "launch-website",
      "ecommerce-store",
      "brand-website-bundle",
      "webapp-mvp",
    ],
  },
  {
    id: "extra-pages",
    label: "2 Additional Custom Pages / Views",
    usd: 120,
    bdt: 8000,
    recurring: false,
    applicablePackages: [
      "launch-website",
      "ecommerce-store",
      "brand-website-bundle",
      "webapp-mvp",
    ],
  },
  {
    id: "seo-schema",
    label: "Technical SEO, OpenGraph & Schema Pack",
    usd: 150,
    bdt: 12000,
    recurring: false,
    applicablePackages: [
      "launch-website",
      "ecommerce-store",
      "brand-website-bundle",
      "webapp-mvp",
    ],
  },
  {
    id: "pitch-deck",
    label: "Pitch Deck & Social Launch Kit (12 Slides)",
    usd: 180,
    bdt: 10000,
    recurring: false,
    applicablePackages: ["brand-identity", "brand-website-bundle"],
  },
  {
    id: "brand-stationery",
    label: "Print Collateral & Stationery Suite",
    usd: 120,
    bdt: 7500,
    recurring: false,
    applicablePackages: ["brand-identity"],
  },
  {
    id: "care-plan",
    label: "Post-30d Monthly Care Plan (/mo)",
    usd: 100,
    bdt: 3000,
    recurring: true,
    applicablePackages: [
      "launch-website",
      "ecommerce-store",
      "brand-website-bundle",
      "webapp-mvp",
    ],
  },
];

export const HERO_SERVICES = [
  { id: "brand-identity", label: "Brand Identity Systems" },
  { id: "ui-ux-design", label: "UI/UX & Product Design" },
  { id: "websites-ecommerce", label: "Launch Websites & E-Commerce" },
  { id: "fullstack-webapps", label: "Full-Stack Web Apps & MVPs" },
];

export const STUDIO_FACTS = [
  {
    value: "05",
    sup: "",
    title: "QORVAYN Products & Ventures",
    description:
      "Built by the team shipping RYNEKA, eSkypixx, GoalWear, Orbyn (live couples web app), and SnowVayn (live at snowvayn.shop).",
  },
  {
    value: "30",
    sup: "d",
    title: "Post-Launch Support Window",
    description:
      "Every website and web application ships with a structured launch checklist, full code handover, and 30 days of included support.",
  },
  {
    value: "2026",
    sup: "",
    title: "Founded & Operating",
    description:
      "QORVAYN was founded on 10 March 2026 in Bangladesh. Qorvaynology launched in November 2026 to bring our product method to client teams.",
  },
];

export const SERVICES_LIST: ServiceItem[] = [
  {
    index: "/01",
    id: "brand-identity",
    title: "Brand Identity",
    shortLabel: "Visual Identity & Guidelines",
    timeline: "1–2 weeks",
    usdRange: "$400 – $1,200",
    bdtRange: "৳25,000 – ৳60,000",
    summary:
      "Logo architecture, typography, colour system, and brand guidelines so your business looks sharp across web and print.",
    deliverables: [
      "Primary mark, wordmark & responsive lockups (SVG, PNG, PDF)",
      "Dark & light surface colour system with contrast specs",
      "Typography pairing & hierarchy rules",
      "Brand Guidelines PDF & social launch templates",
    ],
    relatedProjects: ["Qorvaynology Continuum", "QORVAYN", "SnowVayn"],
  },
  {
    index: "/02",
    id: "ui-ux-design",
    title: "UI/UX & Product Design",
    shortLabel: "Figma Systems & Prototypes",
    timeline: "1–3 weeks",
    usdRange: "$500 – $2,500",
    bdtRange: "৳20,000 – ৳1,00,000",
    summary:
      "Clean interface architecture in Figma that turns complex workflows into clear, developer-ready product screens.",
    deliverables: [
      "User flows, information architecture & wireframes",
      "Tokenized Figma component library & design system",
      "Interactive high-fidelity desktop & mobile prototypes",
      "Developer-ready specs, component states & motion notes",
    ],
    relatedProjects: ["Orbyn Web App", "SnowVayn Storefront", "Aether Clinic (Concept)"],
  },
  {
    index: "/03",
    id: "websites-ecommerce",
    title: "Launch Websites & E-Commerce",
    shortLabel: "Custom Next.js 16 Sites & Stores",
    timeline: "2–4 weeks",
    usdRange: "$800 – $4,000",
    bdtRange: "৳35,000 – ৳1,20,000",
    summary:
      "Custom Launch Websites ($800–$2,500 / ৳35,000–৳1,00,000) and E-Commerce Stores ($1,000–$4,000 / ৳40,000–৳1,20,000) built in Next.js 16 with zero page builders.",
    deliverables: [
      "Custom responsive frontend in Next.js 16, React 19 & Tailwind CSS",
      "Product catalog, cart, checkout & local/international payment flows",
      "Technical SEO, OpenGraph metadata, schema markup & analytics",
      "Launch checklist + 30 days of post-launch engineering support",
    ],
    relatedProjects: ["QORVAYN Flagship", "SnowVayn / SunVayn", "Qorvaynology Studio"],
  },
  {
    index: "/04",
    id: "fullstack-webapps",
    title: "Full-Stack Web Apps & MVPs",
    shortLabel: "Next.js 16, React 19 & Supabase",
    timeline: "4–10 weeks",
    usdRange: "$3,000 – $12,000+",
    bdtRange: "৳1,20,000 – ৳4,80,000+",
    summary:
      "End-to-end discovery, UI/UX, and full-stack Next.js 16 + TypeScript + Supabase engineering for SaaS MVPs and custom web apps.",
    deliverables: [
      "Product discovery, database schema design & API architecture",
      "Authentication, role-based access & real-time state with Supabase",
      "Next.js 16 App Router, React 19 & TypeScript production codebase",
      "Vercel deployment, monitoring & 30-day post-launch support",
    ],
    relatedProjects: ["Orbyn (Live Beta)", "QORVAYN Core"],
  },
  {
    index: "/05",
    id: "ai-automation",
    title: "AI Workflow Automation",
    shortLabel: "Internal Tools & AI Assistants",
    timeline: "1–3 weeks",
    usdRange: "$500 – $3,000",
    bdtRange: "৳20,000 – ৳1,20,000",
    summary:
      "Practical AI integrations and automated internal tools that remove repetitive manual work for lean teams.",
    deliverables: [
      "Custom domain AI assistants & structured knowledge retrieval",
      "Automated lead triage, CRM sync & document workflows",
      "API or on-device media/data pipelines (like Orbyn's AI planner)",
      "Team documentation, guardrails & cost-controlled model routing",
    ],
    relatedProjects: ["Orbyn AI Date Planner", "Studio Ops Pipeline"],
  },
  {
    index: "/06",
    id: "growth-retainer",
    title: "Care Plan & Growth Retainer",
    shortLabel: "Care Plan ($100/mo) & Growth Pod",
    timeline: "Ongoing monthly",
    usdRange: "$100 – $2,000 / mo",
    bdtRange: "৳3,000 – ৳60,000 / mo",
    summary:
      "Keep your site healthy with our monthly Care Plan ($100/mo or ৳3,000/mo), or retain our pod for ongoing Growth ($500–$2,000/mo or ৳20,000–৳60,000/mo).",
    deliverables: [
      "Care Plan ($100/mo · ৳3,000/mo): hosting help, updates, fixes & uptime checks",
      "Growth Retainer ($500–$2,000/mo): new landing pages & feature sprints",
      "Social visual systems, campaign graphics & ad creative",
      "Weekly Friday progress reports & monthly review",
    ],
    relatedProjects: ["QORVAYN Ecosystem", "Partner Retainers"],
  },
];

export const PROJECTS_LIST: ProjectCaseStudy[] = [
  {
    id: "orbyn",
    title: "Orbyn",
    subtitle: "Private Shared Space for Long-Distance Couples",
    category: "Full-Stack Web App & Product Design",
    badge: "Live Beta",
    dateLabel: "Oct 2026",
    year: "2026",
    clientOrOwner: "QORVAYN In-House Product (Live Beta)",
    services: "Product Strategy, UI/UX System, Full-Stack Next.js 15 + Supabase Build",
    stack: "Next.js 15, React 19, TypeScript, Tailwind CSS, Supabase Realtime, Vercel",
    video: "/media/orbyn-demo.mp4",
    poster: "/media/orbyn-poster.jpg",
    liveUrl: "https://orbyn-drab.vercel.app",
    summary:
      "Orbyn is QORVAYN's consumer web application in live beta. It gives long-distance couples a calm, private shared space with a live 24h timezone dial, two skies, daily questions, voice notes, shared memories, an AI date planner, and a two-person photobooth.",
    problemAndGoal:
      "Generic chat apps bury meaningful moments under noisy threads. We engineered a dedicated low-latency shared space where two people see live presence across cities, answer a daily question together, leave voice notes, and capture joint photobooth snapshots.",
    architectureAndExecution: [
      "Engineered real-time presence channels and synchronized 24h dual-timezone state over Supabase Realtime.",
      "Built a live two-person Photobooth with on-device browser background removal, compositing two remote camera feeds into one frame.",
      "Designed a quiet, tactile interface for Daily Questions, Voice Notes, Shared Memories, and an AI Date Planner.",
      "Deployed on Next.js 15 and React 19 with strict TypeScript and PostgreSQL Row-Level Security (RLS) isolating private couple data.",
    ],
    metrics: [
      { label: "Core Realtime Modules", value: "06", note: "Presence, Daily Q, Voice, Memories, AI Planner, Photobooth" },
      { label: "Frontend Runtime", value: "Next 15", note: "Orbyn runs Next.js 15 + React 19 App Router" },
      { label: "Privacy Layer", value: "RLS", note: "Couple-isolated Supabase security policies" },
    ],
  },
  {
    id: "qorvayn-ecosystem",
    title: "QORVAYN",
    subtitle: "Parent Technology Company Brand & 5-Product Ecosystem",
    category: "Brand Identity & Flagship Web Platform",
    badge: "Parent Ecosystem",
    dateLabel: "Mar 2026",
    year: "2026",
    clientOrOwner: "QORVAYN (Founded 10 March 2026)",
    services: "Brand Architecture, Visual Identity, Design System & Web Platform",
    stack: "Next.js 16, TypeScript, Tailwind CSS, Figma Design System",
    video: "/media/qorvayn-demo.mp4",
    poster: "/media/qorvayn-poster.jpg",
    liveUrl: "https://www.qorvayn.tech",
    summary:
      "Founded on 10 March 2026 in Bangladesh by Ryan Zannah and co-founder Siyami Muntaha Saba, QORVAYN is the parent technology company uniting RYNEKA, eSkypixx, GoalWear, Orbyn, SnowVayn, and Qorvaynology.",
    problemAndGoal:
      "Building software products, seasonal apparel commerce, and a client studio under one roof required a coherent parent identity and a shared product engineering standard.",
    architectureAndExecution: [
      "Established the master brand architecture connecting QORVAYN with its 5 product ventures and the Qorvaynology studio.",
      "Created a modular typographic and grid system spanning dark product interfaces and crisp light editorial pages.",
      "Codified the internal QORVAYN delivery playbook: discovery-first scoping, Friday demos, and a mandatory pre-launch checklist.",
    ],
    metrics: [
      { label: "Founded", value: "10 Mar", note: "Established in Bangladesh in March 2026" },
      { label: "Ecosystem Ventures", value: "05", note: "RYNEKA, eSkypixx, GoalWear, Orbyn, SnowVayn" },
      { label: "Core Team", value: "05", note: "Cross-functional leadership, design & engineering pod" },
    ],
  },
  {
    id: "snowvayn-sunvayn",
    title: "SnowVayn / SunVayn",
    subtitle: "Dual-Season Apparel Brand & Adaptive Storefront",
    category: "Brand Identity & E-Commerce Architecture",
    badge: "Live Store",
    dateLabel: "Oct 2026",
    year: "2026",
    clientOrOwner: "QORVAYN Apparel Division",
    services: "Dual Brand Identity, Seasonal UI Theme Engine, E-Commerce Storefront",
    stack: "Next.js 16, React 19, TypeScript, Dynamic CSS Tokens, Headless Commerce",
    video: "/media/snowvayn-winter.mp4",
    poster: "/media/snowvayn-winter-poster.jpg",
    altVideo: "/media/snowvayn-pdp.mp4",
    altPoster: "/media/snowvayn-pdp-poster.jpg",
    liveUrl: "https://snowvayn.shop",
    summary:
      "A clothing brand with two seasonal identities: SnowVayn for winter collections and SunVayn for summer, powered by a storefront that shifts between dark alpine winter and crisp ice-white product views.",
    problemAndGoal:
      "Apparel brands often rebuild their entire storefront twice a year when moving between winter outerwear and summer essentials. We designed a tokenized theme engine that switches palettes, merchandising, and product photography seamlessly.",
    architectureAndExecution: [
      "Designed paired typographic marks and palettes for SnowVayn (dark winter storefront) and SunVayn (light seasonal showcase).",
      "Engineered hover back-views, unretouched fabric photography detail pages, and verified buyer trust blocks.",
      "Structured mobile-first sizing and checkout flows for local (bKash/cards) and international orders.",
    ],
    metrics: [
      { label: "Seasonal Modes", value: "02", note: "SnowVayn dark winter & light ice-white product view" },
      { label: "Architecture", value: "Tokenized", note: "Zero-rebuild seasonal visual switching" },
      { label: "Status", value: "Live Store", note: "SnowVayn live at snowvayn.shop; SunVayn summer mode in roadmap" },
    ],
  },
  {
    id: "qorvaynology-continuum",
    title: "Continuum Identity",
    subtitle: "Qorvaynology® Studio Visual System & Monogram",
    category: "Brand Identity & Design System",
    badge: "Brand System",
    dateLabel: "Nov 2026",
    year: "2026",
    clientOrOwner: "Qorvaynology Studio",
    services: "Logo Concept 2 ('Continuum'), Colour Polarity System, Multi-Format Asset Pack",
    stack: "Vector Geometry, SVG Architecture, Next.js 16 Studio Site, Dual-Polarity Tokens",
    liveUrl: "https://www.qorvaynology.com",
    summary:
      "Concept 2, Continuum: the first and last letters of Qorvaynology (q and y) drawn as one unbroken geometric line representing one team carrying work from first sketch to shipped product.",
    problemAndGoal:
      "We wanted a studio mark that communicates continuity without agency clichés, scaling cleanly from a 16px browser favicon to print collateral.",
    architectureAndExecution: [
      "Constructed the q -> y Continuum monogram on a strict geometric grid with balanced stroke weights and a single accent stroke.",
      "Paired the mark with a clean lowercase wordmark and strict dark/light polarity rules.",
      "Delivered a 27-file production logo pack across SVG, PNG, JPG, and print-ready PDF.",
    ],
    metrics: [
      { label: "Production Assets", value: "27", note: "SVG, PNG, JPG & PDF across dark, light & transparent" },
      { label: "Surface Polarity", value: "02", note: "Deep Navy #040711 + Crisp White #FFFFFF" },
      { label: "Studio Stack", value: "Next 16", note: "qorvaynology.com runs Next.js 16 App Router" },
    ],
  },
  {
    id: "aether-clinic-concept",
    title: "Aether Diagnostics",
    subtitle: "Concept Redesign & Patient Booking Flow for a Dhaka Clinic",
    category: "UI/UX & Web Application (Concept)",
    badge: "Concept",
    dateLabel: "Nov 2026",
    year: "2026",
    clientOrOwner: "Self-Initiated Studio Concept (Labeled Concept)",
    services: "UX Audit, Interface Redesign, Specialist Appointment Booking Flow",
    stack: "Figma Design System, Next.js 16 App Prototype, Booking Architecture",
    summary:
      "A self-initiated concept redesign showing how established healthcare clinics in Dhaka can replace slow, cluttered directories with a calm 3-step doctor finder and mobile booking flow.",
    problemAndGoal:
      "Many private clinics and diagnostic centers in Bangladesh rely on outdated websites where patients struggle to check specialist hours or book visits on mobile.",
    architectureAndExecution: [
      "Condensed 8+ legacy form fields into 3 steps: Department, Doctor Availability, and SMS/WhatsApp slot confirmation.",
      "Designed high-contrast layouts ready for English and Bengali patient navigation.",
      "Explicitly labeled as a self-initiated studio Concept showcase.",
    ],
    metrics: [
      { label: "Booking Steps", value: "03", note: "Streamlined from 8+ legacy form fields" },
      { label: "Project Type", value: "Concept", note: "Self-initiated studio showcase" },
      { label: "Target Sector", value: "Healthcare", note: "Designed for Dhaka & regional clinics" },
    ],
  },
];

export const PRICING_PACKAGES: PricingPackage[] = [
  {
    id: "launch-website",
    name: "Launch Website",
    timeline: "2–4 weeks",
    summary:
      "Strategy, Figma UI/UX, responsive Next.js 16 website, technical SEO, analytics, and 30 days of support.",
    tiers: [
      {
        tierName: "Basic",
        subtitle: "Single-Page Launch Site",
        usd: "$800",
        bdt: "৳35,000",
        usdAmount: 800,
        bdtAmount: 35000,
        features: [
          "Custom high-converting 1-page editorial website",
          "Mobile-responsive Next.js 16 + Tailwind build",
          "Contact form, Cal.com booking & speed optimization",
          "2 revision rounds + 30 days post-launch support",
        ],
      },
      {
        tierName: "Standard",
        subtitle: "Multi-Page Studio Website (5–7 Pages)",
        usd: "$1,500",
        bdt: "৳60,000",
        usdAmount: 1500,
        bdtAmount: 60000,
        features: [
          "Homepage + 4–6 inner pages (Services, Work, About, Contact)",
          "Custom Figma UI design + responsive motion polish",
          "On-page SEO, OpenGraph, sitemap & analytics setup",
          "CMS integration + 30 days post-launch support",
        ],
      },
      {
        tierName: "Premium",
        subtitle: "Flagship Website + CMS & Growth Setup",
        usd: "$2,500",
        bdt: "৳1,00,000",
        usdAmount: 2500,
        bdtAmount: 100000,
        features: [
          "Up to 10 custom pages + dynamic case studies/blog CMS",
          "Bespoke interactive components & performance tuning",
          "Full technical SEO audit, schema markup & tracking",
          "Priority delivery + 30 days support & team training",
        ],
      },
    ],
  },
  {
    id: "webapp-mvp",
    name: "Web App / MVP",
    timeline: "4–10 weeks",
    summary:
      "Product discovery, Figma UI/UX system, full-stack Next.js 16 + TypeScript + Supabase build, and deployment.",
    tiers: [
      {
        tierName: "Basic",
        subtitle: "Clickable Prototype + Frontend MVP UI",
        usd: "$3,000",
        bdt: "৳1,20,000",
        usdAmount: 3000,
        bdtAmount: 120000,
        features: [
          "Product discovery workshop & user flow architecture",
          "Complete Figma UI/UX design system & prototype",
          "Production Next.js 16 + TypeScript frontend views",
          "40/30/30 milestone billing + 30 days post-launch support",
        ],
      },
      {
        tierName: "Standard",
        subtitle: "Full-Stack MVP (Auth + Database + Flows)",
        usd: "$6,000",
        bdt: "৳2,40,000",
        usdAmount: 6000,
        bdtAmount: 240000,
        features: [
          "Everything in Basic + Supabase Auth & PostgreSQL schema",
          "Core product workflows, dashboard & user roles (RLS)",
          "Payment integration (Stripe / SSLCommerz / Payoneer flow)",
          "Vercel production deployment + 30 days support",
        ],
      },
      {
        tierName: "Premium",
        subtitle: "Production SaaS + Realtime / AI Modules",
        usd: "$12,000+",
        bdt: "৳4,80,000+",
        usdAmount: 12000,
        bdtAmount: 480000,
        features: [
          "Multi-module production web app (Realtime, AI, admin portal)",
          "Custom API integrations, automated workflows & audit logs",
          "Performance testing, security hardening & documentation",
          "40% / 30% / 30% milestone delivery + 30 days support",
        ],
      },
    ],
  },
  {
    id: "ecommerce-store",
    name: "E-Commerce Store",
    timeline: "2–4 weeks",
    summary:
      "Custom storefront, product catalog, cart & checkout, and local (bKash/cards) or global payment flows.",
    tiers: [
      {
        tierName: "Basic",
        subtitle: "Boutique Storefront (Up to 25 Products)",
        usd: "$1,000",
        bdt: "৳40,000",
        usdAmount: 1000,
        bdtAmount: 40000,
        features: [
          "Custom mobile-first storefront UI & product pages",
          "Cart, checkout & order notifications",
          "Local (bKash/SSLCommerz) or Stripe payment integration",
          "2 revision rounds + 30 days post-launch support",
        ],
      },
      {
        tierName: "Standard",
        subtitle: "Full Catalog + Inventory & Courier Flow",
        usd: "$2,200",
        bdt: "৳75,000",
        usdAmount: 2200,
        bdtAmount: 75000,
        features: [
          "Unlimited product catalog, variants & filtering",
          "Admin order dashboard, coupons & courier integration",
          "Technical SEO, OpenGraph & conversion analytics",
          "Launch checklist + 30 days post-launch support",
        ],
      },
      {
        tierName: "Premium",
        subtitle: "Headless / Seasonal Flagship Commerce",
        usd: "$4,000",
        bdt: "৳1,20,000",
        usdAmount: 4000,
        bdtAmount: 120000,
        features: [
          "Bespoke headless Next.js 16 storefront & Figma system",
          "Customer accounts, order tracking & multi-currency support",
          "Custom merchandising modules & Core Web Vitals tuning",
          "40% / 30% / 30% milestone delivery + 30 days support",
        ],
      },
    ],
  },
  {
    id: "brand-identity",
    name: "Brand Identity System",
    timeline: "1–2 weeks",
    summary:
      "Logo system, colour polarity, typography rules, brand book, and social templates crafted from scratch.",
    tiers: [
      {
        tierName: "Basic",
        subtitle: "Core Logo + Colour & Type System",
        usd: "$400",
        bdt: "৳25,000",
        usdAmount: 400,
        bdtAmount: 25000,
        features: [
          "2 initial logo concepts & 2 refinement rounds",
          "Primary mark, wordmark & favicon (SVG, PNG, JPG)",
          "Core colour palette & typography selection sheet",
          "Full commercial ownership upon final payment",
        ],
      },
      {
        tierName: "Standard",
        subtitle: "Complete Brand Guidelines + Social Kit",
        usd: "$750",
        bdt: "৳42,000",
        usdAmount: 750,
        bdtAmount: 42000,
        features: [
          "Full logo system (horizontal, stacked, dark/light variants)",
          "Comprehensive Brand Guidelines PDF book",
          "Social media profile & post templates (LinkedIn, IG, X)",
          "Business card, letterhead & pitch deck cover assets",
        ],
      },
      {
        tierName: "Premium",
        subtitle: "Brand Identity + Figma UI Component Kit",
        usd: "$1,200",
        bdt: "৳60,000",
        usdAmount: 1200,
        bdtAmount: 60000,
        features: [
          "Everything in Standard + complete art direction system",
          "Tokenized Figma UI kit (buttons, cards, forms, grids)",
          "Launch social graphics & brand messaging guide",
          "Clean handoff into Website or Web App build",
        ],
      },
    ],
  },
  {
    id: "brand-website-bundle",
    name: "Brand + Website Bundle",
    timeline: "3–5 weeks",
    summary:
      "Complete brand identity system and custom launch website delivered by one unified team.",
    tiers: [
      {
        tierName: "Basic",
        subtitle: "Core Identity + Single-Page Launch Site",
        usd: "$1,200",
        bdt: "৳60,000",
        usdAmount: 1200,
        bdtAmount: 60000,
        features: [
          "Logo system, colour palette & typography guidelines",
          "Custom 1-page Next.js 16 launch website + booking flow",
          "Social profile assets + basic technical SEO",
          "30 days of post-launch support included",
        ],
      },
      {
        tierName: "Standard",
        subtitle: "Full Brand Book + 5-Page Custom Website",
        usd: "$2,200",
        bdt: "৳1,10,000",
        usdAmount: 2200,
        bdtAmount: 110000,
        features: [
          "Complete Brand Identity System + Guidelines PDF",
          "Custom 5–7 page responsive website with CMS",
          "Copywriting polish, SEO setup & analytics dashboard",
          "Launch checklist + 30 days post-launch support",
        ],
      },
      {
        tierName: "Premium",
        subtitle: "Flagship Brand + Custom Web / Store",
        usd: "$3,500",
        bdt: "৳1,80,000",
        usdAmount: 3500,
        bdtAmount: 180000,
        features: [
          "Full Brand System + Figma Design System tokens",
          "Up to 10-page custom website or e-commerce storefront",
          "Interactive product showcases, CMS & speed tuning",
          "40% / 30% / 30% milestone delivery + 30 days support",
        ],
      },
    ],
  },
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: "ryan-zannah",
    name: "Ryan Zannah",
    role: "Founder & CEO",
    division: "QORVAYN & Qorvaynology Leadership",
    location: "Kushtia & Dhaka, Bangladesh",
    quote:
      "Every product we launch at QORVAYN teaches us how to design for real people and ship without cutting corners. Qorvaynology applies that exact method to client builds.",
    focusAreas: ["Product Strategy", "Full-Stack Web Apps", "AI Automation", "Client Architecture"],
    initials: "RZ",
    photo: "/team/ryan-zannah.jpg",
    tone: "from-[#2563EB]/55 via-[#1E3A8A] to-[#050B1C]",
  },
  {
    id: "siyami-muntaha-saba",
    name: "Siyami Muntaha Saba",
    role: "Co-Founder & Head of Design",
    division: "QORVAYN Brand & Design Systems",
    location: "QORVAYN Leadership",
    quote:
      "Restraint separates enduring design from trend-chasing templates. Every border, typeface, and transition should earn its place on the screen.",
    focusAreas: ["Brand Identity", "Design Systems", "UI/UX Craft", "Visual Direction"],
    initials: "SM",
    photo: "/team/siyami-muntaha-saba.jpg",
    tone: "from-[#93C5FD]/35 via-[#1E3A8A] to-[#050B1C]",
  },
  {
    id: "tam-zayn",
    name: "Tam Zayn",
    role: "Head of Technology & Product",
    division: "QORVAYN Core Ecosystem",
    location: "QORVAYN Core Team",
    quote:
      "We architect systems so design tokens, API contracts, and deployments work as one clean pipeline from day one.",
    focusAreas: ["System Architecture", "Product Engineering", "Performance & Security"],
    initials: "TZ",
    photo: "/team/tam-zayn.jpg",
    tone: "from-[#1D4ED8]/50 via-[#0B1B46] to-[#040711]",
  },
  {
    id: "rahat-ehsan-sufi",
    name: "Rahat Ehsan Sufi",
    role: "Operations & Business",
    division: "QORVAYN Operations",
    location: "QORVAYN Core Team",
    quote:
      "Clear milestones, Friday progress demos, and structured launch checklists keep every build predictable from kickoff to handover.",
    focusAreas: ["Delivery Operations", "Milestone Governance", "Client Handover"],
    initials: "RS",
    photo: "/team/rahat-ehsan-sufi.jpg",
    tone: "from-[#2563EB]/45 via-[#0F2557] to-[#040711]",
  },
  {
    id: "shoyetur-rahman-sayel",
    name: "Shoyetur Rahman Sayel",
    role: "Design & Software Development",
    division: "Design, Websites, Web Apps & E-Commerce",
    location: "Bangladesh",
    quote:
      "Fast load times, clean TypeScript architecture, and intentional UI craft make software feel effortless to use.",
    focusAreas: ["UI/UX & Product Design", "Next.js & React 19", "TypeScript", "Supabase & E-Commerce"],
    initials: "SS",
    photo: "/team/shoyetur-rahman-sayel.jpg",
    tone: "from-[#60A5FA]/45 via-[#0F2557] to-[#050B1C]",
  },
];

export const INSIGHTS_LIST: InsightArticle[] = [
  {
    id: "custom-nextjs-ecommerce-cost-bangladesh-2026",
    day: "22",
    month: "Dec",
    year: "2026",
    readTime: "4 min read",
    category: "Pricing Guide",
    title: "How Much Does a Custom Next.js E-Commerce Website Cost in Bangladesh (2026)?",
    excerpt:
      "A transparent breakdown of custom Next.js 16 storefront pricing (৳40,000–৳1,20,000 / $1,000–$4,000), bKash & Stripe checkout, and milestone terms.",
    image: "/media/snowvayn-pdp-poster.jpg",
    imageKind: "photo",
    author: "Rahat Ehsan Sufi",
    authorRole: "Operations & Business",
    body: [
      "Founders in Bangladesh often hear wildly different quotes for an online store, from ৳15,000 resold WordPress themes to ৳5,00,000+ custom enterprise proposals. Understanding what drives cost helps you avoid slow templates that break under ad traffic.",
      "At Qorvaynology, our custom Next.js 16 e-commerce builds fall into three clear tiers: Basic Boutique Storefronts up to 25 products ($1,000 / ৳40,000), Standard Full-Catalog Stores with inventory, coupons, and courier sync ($2,200 / ৳75,000), and Premium Headless Flagships ($4,000 / ৳1,20,000) with custom accounts and multi-currency support.",
      "Every storefront ships with mobile-first Figma UI, local bKash/SSLCommerz or international Stripe payments, technical SEO and schema markup, and 30 days of included post-launch support. Projects under $3,000 (৳1,20,000) are billed 50% upfront and 50% on delivery; projects $3,000+ (৳1,20,000+) use 40% / 30% / 30% milestones.",
    ],
    keyTakeaways: [
      "Custom Next.js 16 storefronts in Bangladesh typically range from ৳40,000 ($1,000) to ৳1,20,000 ($4,000).",
      "Eliminating paid theme subscriptions and heavy WooCommerce plugins keeps mobile checkout fast.",
      "Lock deliverables, payment gateways (bKash/SSLCommerz/Stripe), and 30-day support in writing before kickoff.",
    ],
  },
  {
    id: "why-we-built-snowvayn-without-shopify",
    day: "15",
    month: "Dec",
    year: "2026",
    readTime: "4 min read",
    category: "Architecture",
    title: "Why We Built SnowVayn on Next.js 16 Instead of Shopify or WordPress",
    excerpt:
      "How our QORVAYN product team engineered snowvayn.shop with tokenized dark-winter and light seasonal switching, hover back-views, and zero plugin bloat.",
    image: "/media/snowvayn-winter-poster.jpg",
    imageKind: "photo",
    author: "Tam Zayn",
    authorRole: "Head of Technology & Product",
    body: [
      "When designing SnowVayn and SunVayn—our dual-season apparel brand—we needed one storefront capable of shifting cleanly between a dark alpine winter mood and a crisp ice-white summer product showcase without rebuilding templates twice a year.",
      "Off-the-shelf Shopify themes and WordPress page builders forced rigid product grids, monthly app fees for basic variant UX, and sluggish mobile script bundles. By engineering snowvayn.shop directly on Next.js 16, React 19, TypeScript, and dynamic CSS design tokens, we kept full control over every millisecond and visual detail.",
      "Custom architecture also let us build instant hover back-views, unretouched fabric photography blocks, verified buyer trust modules, and streamlined local/international checkout tailored directly to how our customers shop on mobile.",
    ],
    keyTakeaways: [
      "Tokenized CSS architecture enables seasonal SnowVayn / SunVayn switching without rebuilding the store.",
      "Custom Next.js 16 code avoids recurring monthly theme/plugin fees and third-party script bloat.",
      "Full code ownership makes product detail pages faster and easier to iterate as collections grow.",
    ],
  },
  {
    id: "inside-orbyn-realtime-stack",
    day: "04",
    month: "Dec",
    year: "2026",
    readTime: "5 min read",
    category: "Engineering",
    title: "Inside Orbyn's Stack: Next.js 15, React 19, Supabase Realtime & On-Device Vision",
    excerpt:
      "How we built low-latency presence, a 24h dual-timezone dial, voice notes, and a two-person Photobooth with client-side background removal on Next.js 15.",
    image: "/media/orbyn-poster.jpg",
    imageKind: "photo",
    author: "Shoyetur Rahman Sayel",
    authorRole: "Design & Software Development",
    body: [
      "Building consumer software that feels immediate requires eliminating mechanical lag. When we built Orbyn (in live beta) on Next.js 15 and React 19, our focus was making a shared digital space feel responsive across continents.",
      "We paired Next.js 15 App Router server components with Supabase Realtime broadcast and presence channels. As soon as both partners open Orbyn, presence indicators and timezone skies synchronize in milliseconds while PostgreSQL Row-Level Security (RLS) isolates private couple data.",
      "For Orbyn's two-person Photobooth, we avoided costly server GPU queues by running background segmentation directly in the browser before compositing both feeds into one frame. For new studio builds, including qorvaynology.com, we ship on Next.js 16 with the same TypeScript and Supabase discipline.",
    ],
    keyTakeaways: [
      "Orbyn runs on Next.js 15 + React 19 with Supabase Realtime for sub-second shared state.",
      "On-device browser inference keeps interactive camera features fast and private.",
      "New Qorvaynology studio builds (including qorvaynology.com) run on Next.js 16.",
    ],
  },
  {
    id: "continuum-identity-system",
    day: "25",
    month: "Nov",
    year: "2026",
    readTime: "3 min read",
    category: "Brand Systems",
    title: "The Continuum Monogram: Designing an Identity That Works at 16px and Print",
    excerpt:
      "Behind Concept 2 (Continuum): why we drew q and y as one unbroken line and paired Deep Navy with Crisp White.",
    image: "/brand/qorvaynology-mark-dark-bg.svg",
    imageKind: "mark",
    author: "Siyami Muntaha Saba",
    authorRole: "Co-Founder & Head of Design",
    body: [
      "When designing Qorvaynology's visual identity ahead of our November 2026 launch, we skipped the neon gradients common on agency sites. A studio focused on longevity needed a calmer architectural palette.",
      "Our monogram, Continuum, joins the first letter 'q' and final letter 'y' of qorvaynology in a single unbroken stroke. One accent stroke marks the hand-off where a design concept becomes shipped code.",
      "Pairing Deep Navy (#040711 to #0B1020) with Crisp White (#FFFFFF) and 1px hairlines keeps the identity legible at 16px favicon scale and large display headers alike.",
    ],
    keyTakeaways: [
      "Unbroken q -> y geometry reflects one team from discovery to launch.",
      "High-contrast dual polarity (Deep Navy + Crisp White) keeps interfaces calm and readable.",
      "Every client brand identity ships with 20+ production SVG, PNG, and PDF files.",
    ],
  },
  {
    id: "qorvayn-way-of-building",
    day: "18",
    month: "Nov",
    year: "2026",
    readTime: "4 min read",
    category: "Studio Notes",
    title: "Why We Launched Qorvaynology: Bringing the QORVAYN Product Method to Clients",
    excerpt:
      "Most new agencies pitch cheap, fast AI. We launched Qorvaynology in November 2026 as a small product team that ships its own software first.",
    image: "/media/qorvayn-poster.jpg",
    imageKind: "photo",
    author: "Ryan Zannah",
    authorRole: "Founder & CEO",
    body: [
      "Qorvaynology combines QORVAYN with '-ology', meaning the method behind how we build. After founding QORVAYN on 10 March 2026, our focus was shipping our own products, starting with Orbyn (live beta) and SnowVayn (live at snowvayn.shop).",
      "Founders and local business owners kept asking who designed our brands and engineered our web stack. They were tired of hiring disconnected freelancers with nobody accountable for the finished product.",
      "We launched Qorvaynology in November 2026 to solve that gap. One five-person pod handles strategy, brand identity, Figma UI/UX, and Next.js 16 + Supabase engineering, with weekly Friday demos and 30 days of included post-launch support.",
    ],
    keyTakeaways: [
      "One unified pod handles Brand Identity, UI/UX, and Next.js 16 engineering.",
      "AI is an internal tool we use responsibly, never a substitute for craft.",
      "Every project ships with written 3-tier scope, Friday demos, and 30-day support.",
    ],
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "timeline",
    category: "Delivery",
    question: "How long does a typical project take?",
    answer:
      "Timelines depend on scope and are locked in writing before kickoff: Brand Identity takes 1–2 weeks, UI/UX Design takes 1–3 weeks, Launch Websites & E-Commerce take 2–4 weeks, and Full-Stack Web Apps / MVPs take 4–10 weeks. You receive a live progress update every Friday.",
  },
  {
    id: "meaning",
    category: "Studio",
    question: "What does 'Qorvaynology' mean, and how does it relate to QORVAYN?",
    answer:
      "QORVAYN is our parent technology company (founded 10 March 2026 in Bangladesh), where we build our own products like Orbyn (Live Beta) and SnowVayn (live at snowvayn.shop). '-ology' means the study or method of something, so Qorvaynology (launched November 2026) is the QORVAYN way of building offered to client businesses.",
  },
  {
    id: "pricing-payments",
    category: "Commercial",
    question: "How do pricing, proposals, and payment milestones work?",
    answer:
      "After a free 15–30 minute discovery call, we send a written 3-tier proposal (Basic, Standard, Premium) within 24 hours. Projects under $3,000 (৳1,20,000) are billed 50% upfront and 50% on delivery. Projects $3,000 (৳1,20,000) and over use 40% / 30% / 30% milestones. International clients pay via Payoneer, Contra (0% fee), Upwork, or Fiverr; Bangladeshi clients pay via bank transfer or bKash.",
  },
  {
    id: "existing-brand",
    category: "Process",
    question: "Can you work with our existing brand style, or do we need a full rebrand?",
    answer:
      "We work with both. If you already have a logo and brand guide, we design and build your new website or Next.js 16 web app around it. If you are starting from scratch, our Brand + Website bundle covers both in one sprint.",
  },
  {
    id: "post-launch-support",
    category: "Support",
    question: "Do you provide ongoing website or app support after launch?",
    answer:
      "Yes. Every website and web app includes a pre-launch checklist, full source-code and Figma handover, and 30 days of free post-launch support. After 30 days, you can manage it yourself, add our monthly Care Plan ($100/month or ৳3,000/month), or partner on a Growth Retainer ($500–$2,000/month or ৳20,000–৳60,000/month).",
  },
  {
    id: "what-we-dont-do",
    category: "Scope",
    question: "Do you use generic templates or offer standalone video editing?",
    answer:
      "No. Every brand identity, Figma system, and Next.js codebase is built for your goals rather than resold templates. To keep quality focused, we stick to brand systems, UI/UX, websites, e-commerce, web apps, and AI workflow automation, and do not offer standalone client video editing.",
  },
];

export const VERIFIED_SOCIALS = [
  { label: "LinkedIn", url: "https://www.linkedin.com/company/qorvaynology", group: "Social" },
  { label: "Instagram", url: "https://www.instagram.com/qorvaynology/", group: "Social" },
  { label: "X (Twitter)", url: "https://x.com/qorvaynology", group: "Social" },
  { label: "Facebook", url: "https://www.facebook.com/profile.php?id=61596735802619", group: "Social" },
  { label: "YouTube", url: "https://www.youtube.com/@Qorvaynology", group: "Social" },
  { label: "TikTok", url: "https://www.tiktok.com/@qorvaynology", group: "Social" },
  { label: "Behance", url: "https://www.behance.net/qorvaynology", group: "Portfolio" },
  { label: "Dribbble", url: "https://dribbble.com/qorvaynology", group: "Portfolio" },
  { label: "Figma", url: "https://www.figma.com/@qorvaynology", group: "Portfolio" },
  { label: "Medium", url: "https://medium.com/@qorvaynology", group: "Portfolio" },
  { label: "Contra", url: "https://contra.com/qorvaynology", group: "Hire" },
  { label: "Clutch", url: "https://clutch.co/profile/qorvaynology", group: "Hire" },
  { label: "Indie Hackers", url: "https://www.indiehackers.com/qorvaynology", group: "Community" },
  { label: "Linktree", url: "https://linktr.ee/qorvaynology", group: "Directory" },
];
