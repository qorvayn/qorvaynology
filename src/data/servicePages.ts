export interface ServiceLandingTier {
  name: "Basic" | "Standard" | "Premium";
  subtitle: string;
  usd: string;
  bdt: string;
  usdAmount: number;
  bdtAmount: number;
  features: string[];
}

export interface ServiceLandingPage {
  slug: string;
  serviceId: string;
  seoTitle: string;
  seoDescription: string;
  eyebrow: string;
  h1: string;
  lead: string;
  timeline: string;
  usdRange: string;
  bdtRange: string;
  heroImage: string;
  heroImageAlt: string;
  deliverables: string[];
  tiers: ServiceLandingTier[];
  proofProjectSlug: string;
  proofProjectTitle: string;
  proofProjectSummary: string;
  proofLiveUrl?: string;
  faqs: { question: string; answer: string }[];
}

export const SERVICE_LANDING_PAGES: ServiceLandingPage[] = [
  {
    slug: "nextjs-web-apps",
    serviceId: "fullstack-webapps",
    seoTitle: "Next.js & Supabase Web App Studio",
    seoDescription:
      "Custom Next.js 16, React 19 & Supabase web app and MVP studio in Bangladesh working worldwide. Transparent USD/BDT tiers, Friday demos, and 30-day support.",
    eyebrow: "FULL-STACK ENGINEERING · NEXT.JS 16 & SUPABASE",
    h1: "Next.js & Supabase Web App & MVP Development Studio",
    lead: "We design and engineer production SaaS MVPs, customer portals, and real-time web applications in Next.js 16, React 19, TypeScript, and Supabase. Built by the five-person QORVAYN product team behind Orbyn.",
    timeline: "4–10 weeks",
    usdRange: "$3,000 – $12,000+",
    bdtRange: "৳1,20,000 – ৳4,80,000+",
    heroImage: "/media/orbyn-poster.jpg",
    heroImageAlt:
      "Orbyn live Next.js and Supabase Realtime couples web app built by QORVAYN",
    deliverables: [
      "Product discovery, user flows & PostgreSQL database schema design",
      "Tokenized Figma UI/UX system & interactive clickable prototype",
      "Supabase Auth, Row-Level Security (RLS), Realtime & Edge API routes",
      "Next.js 16 App Router, React 19 & strict TypeScript production build",
      "Payment integration (Stripe, SSLCommerz, Payoneer) & Vercel deployment",
      "Full source-code handover + 30 days of included post-launch support",
    ],
    tiers: [
      {
        name: "Basic",
        subtitle: "Clickable Prototype + Frontend MVP UI",
        usd: "$3,000",
        bdt: "৳1,20,000",
        usdAmount: 3000,
        bdtAmount: 120000,
        features: [
          "Product discovery workshop & user flow architecture",
          "Complete Figma UI/UX design system & prototype",
          "Production Next.js 16 + TypeScript frontend views",
          "40% / 30% / 30% milestones + 30 days post-launch support",
        ],
      },
      {
        name: "Standard",
        subtitle: "Full-Stack MVP (Auth + Database + Core Flows)",
        usd: "$6,000",
        bdt: "৳2,40,000",
        usdAmount: 6000,
        bdtAmount: 240000,
        features: [
          "Everything in Basic + Supabase Auth & PostgreSQL schema",
          "Core product workflows, dashboard & user roles (RLS)",
          "Stripe / SSLCommerz / Payoneer payment flow",
          "Vercel production deployment + 30 days support",
        ],
      },
      {
        name: "Premium",
        subtitle: "Production SaaS + Realtime / AI Modules",
        usd: "$12,000+",
        bdt: "৳4,80,000+",
        usdAmount: 12000,
        bdtAmount: 480000,
        features: [
          "Multi-module production web app (Realtime, AI, admin portal)",
          "Custom API integrations, automated workflows & audit logs",
          "Performance testing, security hardening & documentation",
          "40% / 30% / 30% milestones + 30 days support",
        ],
      },
    ],
    proofProjectSlug: "orbyn",
    proofProjectTitle: "Orbyn (Live Beta)",
    proofProjectSummary:
      "QORVAYN's in-house long-distance couples web app engineered with Next.js 15, React 19, Supabase Realtime, Row-Level Security, and on-device browser vision for a two-person Photobooth.",
    proofLiveUrl: "https://orbyn-drab.vercel.app",
    faqs: [
      {
        question: "How are Full-Stack Web App & MVP builds billed?",
        answer:
          "Projects $3,000 (৳1,20,000) and over use 40% kickoff, 30% mid-build milestone, and 30% final delivery billing. Projects under $3,000 (৳1,20,000) are billed 50% upfront and 50% on delivery.",
      },
      {
        question: "Do we receive full ownership of the code and Supabase schema?",
        answer:
          "Yes. Upon final payment, you receive full ownership of the Git repository, Figma files, database migrations, and deployment configuration, backed by 30 days of included post-launch support.",
      },
    ],
  },
  {
    slug: "ecommerce-development",
    serviceId: "websites-ecommerce",
    seoTitle: "Next.js E-Commerce Store Development",
    seoDescription:
      "Custom Next.js 16 e-commerce storefronts with bKash, SSLCommerz, and Stripe checkout. Transparent $1,000–$4,000 (৳40k–৳1.2L) packages with 30-day support.",
    eyebrow: "CUSTOM COMMERCE · NEXT.JS 16, BKASH & STRIPE",
    h1: "Custom Next.js E-Commerce Storefront Development",
    lead: "Fast, conversion-focused online stores engineered in Next.js 16 and Tailwind CSS without bloated Shopify themes or WordPress plugins. Built for local Bangladesh (bKash, SSLCommerz, courier sync) and global Stripe commerce.",
    timeline: "2–4 weeks",
    usdRange: "$1,000 – $4,000",
    bdtRange: "৳40,000 – ৳1,20,000",
    heroImage: "/media/snowvayn-winter-poster.jpg",
    heroImageAlt:
      "SnowVayn custom Next.js apparel storefront engineered by QORVAYN",
    deliverables: [
      "Mobile-first custom storefront UI & high-clarity product detail pages",
      "Product catalog, sizing/variant selectors, cart & frictionless checkout",
      "bKash / SSLCommerz (Bangladesh) and Stripe (international) payments",
      "Order dashboard, coupon logic & courier workflow integration",
      "Technical SEO, OpenGraph, Product schema & Core Web Vitals tuning",
      "Pre-launch QA checklist + 30 days of included post-launch support",
    ],
    tiers: [
      {
        name: "Basic",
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
        name: "Standard",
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
        name: "Premium",
        subtitle: "Headless / Seasonal Flagship Commerce",
        usd: "$4,000",
        bdt: "৳1,20,000",
        usdAmount: 4000,
        bdtAmount: 120000,
        features: [
          "Bespoke headless Next.js 16 storefront & Figma system",
          "Customer accounts, order tracking & multi-currency support",
          "Custom merchandising modules & Core Web Vitals tuning",
          "40% / 30% / 30% milestones + 30 days support",
        ],
      },
    ],
    proofProjectSlug: "snowvayn-sunvayn",
    proofProjectTitle: "SnowVayn / SunVayn (Live Store)",
    proofProjectSummary:
      "QORVAYN's dual-season apparel brand and custom storefront at snowvayn.shop featuring tokenized dark-winter and light ice-white product views, hover back-views, and unretouched fabric specs.",
    proofLiveUrl: "https://snowvayn.shop",
    faqs: [
      {
        question: "Can you integrate bKash, Nagad/SSLCommerz, and Stripe?",
        answer:
          "Yes. For Bangladesh stores we integrate bKash and SSLCommerz plus cash-on-delivery and local courier flows. For global stores we wire Stripe Checkout and multi-currency pricing.",
      },
      {
        question: "What happens after our 30 days of free post-launch support?",
        answer:
          "You own the full codebase and can self-manage anytime, or stay on our monthly Care Plan ($100/month or ৳3,000/month) for ongoing hosting help, updates, and uptime checks.",
      },
    ],
  },
  {
    slug: "brand-identity",
    serviceId: "brand-identity",
    seoTitle: "Brand Identity Design Studio Bangladesh",
    seoDescription:
      "Custom logo systems, dark/light colour polarity, typography rules, and Brand Guidelines PDF crafted from scratch. $400–$1,200 (৳25k–৳60k) in 1–2 weeks.",
    eyebrow: "VISUAL IDENTITY · LOGOS, TYPE & GUIDELINES",
    h1: "Brand Identity & Visual System Design Studio",
    lead: "Calm, enduring brand systems built to stay legible from a 16px browser favicon to full-bleed packaging and flagship web products. Designed from scratch by Qorvaynology's design leads.",
    timeline: "1–2 weeks",
    usdRange: "$400 – $1,200",
    bdtRange: "৳25,000 – ৳60,000",
    heroImage: "/media/qorvayn-poster.jpg",
    heroImageAlt:
      "QORVAYN multi-venture brand architecture and visual identity system",
    deliverables: [
      "Primary monogram, wordmark & responsive lockups (SVG, PNG, JPG, PDF)",
      "Dark & light surface colour polarity system with accessibility contrast specs",
      "Typography pairing, scale hierarchy & editorial grid rules",
      "Comprehensive Brand Guidelines PDF & social launch templates",
      "Optional Figma UI component kit for seamless website handoff",
      "Full commercial ownership upon final milestone payment",
    ],
    tiers: [
      {
        name: "Basic",
        subtitle: "Core Logo + Colour & Type System",
        usd: "$400",
        bdt: "৳25,000",
        usdAmount: 400,
        bdtAmount: 25000,
        features: [
          "2 initial logo concepts & 2 refinement rounds",
          "Primary mark, wordmark & favicon (SVG, PNG, JPG)",
          "Core colour palette & typography selection sheet",
          "50% upfront / 50% on delivery + full ownership",
        ],
      },
      {
        name: "Standard",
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
        name: "Premium",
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
    proofProjectSlug: "qorvaynology-continuum",
    proofProjectTitle: "Continuum Identity System",
    proofProjectSummary:
      "Our own studio monogram joining q and y in one unbroken geometric stroke across Deep Navy (#040711) and Crisp White (#FFFFFF), shipped as a 27-file multi-format asset pack.",
    proofLiveUrl: "https://www.qorvaynology.com",
    faqs: [
      {
        question: "What file formats are included in a Brand Identity handover?",
        answer:
          "Every package includes production vector SVGs, print-ready PDFs, transparent PNGs, and JPGs across dark, light, and monochrome variants, plus your Brand Guidelines PDF on Standard and Premium.",
      },
      {
        question: "Can we combine Brand Identity with a custom Next.js website?",
        answer:
          "Yes. Our Brand + Website Bundle ($1,200–$3,500 / ৳60,000–৳1,80,000) delivers your complete identity system and custom Next.js 16 launch website in one 3–5 week sprint.",
      },
    ],
  },
  {
    slug: "ui-ux-design",
    serviceId: "ui-ux-design",
    seoTitle: "Figma UI/UX Product Design Studio",
    seoDescription:
      "Tokenized Figma design systems, user flows, and developer-ready web and mobile UI/UX prototypes built by the QORVAYN product team. $500–$2,500 (৳20k–৳1L).",
    eyebrow: "PRODUCT DESIGN · FIGMA SYSTEMS & PROTOTYPES",
    h1: "Figma UI/UX & Digital Product Design Studio",
    lead: "We turn complex product workflows into crisp, developer-ready Figma component libraries and responsive prototypes—designed by product builders who also write production Next.js and TypeScript.",
    timeline: "1–3 weeks",
    usdRange: "$500 – $2,500",
    bdtRange: "৳20,000 – ৳1,00,000",
    heroImage: "/media/orbyn-poster.jpg",
    heroImageAlt:
      "Figma UI/UX product interface design for Orbyn web application",
    deliverables: [
      "UX audit, user journeys, information architecture & low-fi wireframes",
      "Tokenized Figma design system (variables, typography, spacing, states)",
      "Responsive desktop and mobile high-fidelity screens",
      "Interactive clickable prototypes for stakeholder or investor demos",
      "Developer-ready specs, accessibility contrast checks & motion notes",
      "Direct optional handoff to our Next.js 16 engineering pod",
    ],
    tiers: [
      {
        name: "Basic",
        subtitle: "UX Audit + Core Flow Redesign (Up to 5 Screens)",
        usd: "$500",
        bdt: "৳20,000",
        usdAmount: 500,
        bdtAmount: 20000,
        features: [
          "UX friction audit & streamlined user flow map",
          "Up to 5 responsive desktop + mobile Figma screens",
          "Core typography, colour & spacing tokens",
          "50% upfront / 50% on delivery",
        ],
      },
      {
        name: "Standard",
        subtitle: "Product UI/UX + Clickable Prototype (8–15 Screens)",
        usd: "$1,200",
        bdt: "৳48,000",
        usdAmount: 1200,
        bdtAmount: 48000,
        features: [
          "End-to-end flows, wireframes & 8–15 polished screens",
          "Reusable Figma component library & interactive states",
          "Clickable desktop + mobile prototype for testing",
          "Developer handoff specs & responsive breakpoints",
        ],
      },
      {
        name: "Premium",
        subtitle: "Full Multi-Platform Design System (20+ Screens)",
        usd: "$2,500",
        bdt: "৳1,00,000",
        usdAmount: 2500,
        bdtAmount: 100000,
        features: [
          "Complete tokenized Figma Design System (dark + light modes)",
          "20+ application screens covering edge & empty states",
          "Motion guidance, accessibility specs & design QA",
          "Seamless handoff into Next.js / React engineering",
        ],
      },
    ],
    proofProjectSlug: "aether-clinic-concept",
    proofProjectTitle: "Aether Diagnostics (Concept) & Orbyn",
    proofProjectSummary:
      "From Orbyn's real-time dual-timezone couples interface to our Aether Diagnostics (Concept) redesign condensing 8+ legacy clinic form fields into 3 mobile booking steps.",
    proofLiveUrl: "https://orbyn-drab.vercel.app",
    faqs: [
      {
        question: "Can our own developers build from your Figma files?",
        answer:
          "Yes. Every Figma file is organized with variables, auto-layout, component variants, and explicit hover/focus/error states so any frontend engineering team can implement cleanly.",
      },
      {
        question: "How fast do we get a written quote after reaching out?",
        answer:
          "After a free 15–30 minute discovery call, we send a written 3-tier scope proposal (Basic, Standard, Premium) with fixed timelines and milestones within 24 hours.",
      },
    ],
  },
];
