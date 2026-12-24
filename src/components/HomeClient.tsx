"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Calendar,
  Check,
  Layers,
  Minus,
  Plus,
  RefreshCw,
  X,
} from "lucide-react";
import {
  FAQ_ITEMS,
  HERO_SERVICES,
  INSIGHTS_LIST,
  InsightArticle,
  PRICING_PACKAGES,
  PROJECTS_LIST,
  ProjectCaseStudy,
  SCOPE_ADDONS,
  SERVICES_LIST,
  STUDIO_FACTS,
  TEAM_MEMBERS,
  VERIFIED_SOCIALS,
} from "@/data/studioData";
import {
  ContinuumMark,
  RegisteredMark,
  TeamAvatar,
} from "@/components/ContinuumMark";
import { ProjectArtwork } from "@/components/ProjectArtwork";
import { CaseStudyDrawer } from "@/components/CaseStudyDrawer";
import { ContactModal, InsightModal } from "@/components/StudioModals";
import { ProjectBriefForm } from "@/components/ProjectBriefForm";

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

function SectionIndex({
  num,
  label,
  tone = "dark",
}: {
  num: string;
  label: string;
  tone?: "dark" | "light";
}) {
  const ink = tone === "dark" ? "text-[#0A1633]/65" : "text-white/65";
  const rule = tone === "dark" ? "bg-[#1E3A8A]" : "bg-[#60A5FA]";
  return (
    <div
      className={`mb-4 flex items-center gap-3 font-mono-tech text-[11px] tracking-[0.16em] ${ink}`}
    >
      <span className={`h-px w-5 ${rule}`} />
      <span>
        {num} / {label}
      </span>
    </div>
  );
}

const SERVICE_SCOPE_COUNTS: Record<string, { num: string; unit: string }> = {
  "brand-identity": { num: "27", unit: "Assets" },
  "ui-ux-design": { num: "15", unit: "Screens+" },
  "websites-ecommerce": { num: "30", unit: "Days Care" },
  "fullstack-webapps": { num: "06", unit: "Modules+" },
  "ai-automation": { num: "24", unit: "Hr Scope" },
  "growth-retainer": { num: "04", unit: "Sprints/Mo" },
};

const DELIVERY_STAGES = [
  {
    num: "01",
    code: "STAGE 01 · DAY 01–02",
    title: "Discovery Call & Written 3-Tier Proposal",
    duration: "15–30 min call · Proposal in 24h",
    lead: "Ryan Zannah",
    leadRole: "Founder & CEO",
    leadInitials: "RZ",
    leadPhoto: "/team/ryan-zannah.jpg",
    summary:
      "Every project opens with a 15–30 minute discovery call to align on goals, users, and constraints. Within 24 hours, you get a written proposal with 3 scope tiers (Basic, Standard, Premium), timeline, and milestone schedule.",
    artifacts: [
      "Written 3-tier scope & investment breakdown (USD or BDT)",
      "Stack recommendation (Next.js 16, Supabase, Figma)",
      "Clear payment rule: under $3,000 (৳3,00,000) = 50/50 · $3,000+ (৳3,00,000+) = 40/30/30",
      "Shared project channel (WhatsApp, Slack, or Discord)",
    ],
  },
  {
    num: "02",
    code: "STAGE 02 · WEEK 01–02",
    title: "Visual System & Clickable Figma Prototype",
    duration: "1–2 weeks · UI sign-off before code",
    lead: "Siyami Muntaha Saba",
    leadRole: "Co-Founder & Head of Design",
    leadInitials: "SM",
    leadPhoto: "/team/siyami-muntaha-saba.jpg",
    summary:
      "Before writing frontend code, we design the interface system and clickable Figma prototype. You review desktop and mobile screens and sign off on flows so engineering runs without guesswork.",
    artifacts: [
      "Typography, colour polarity, and 1px grid tokens",
      "High-fidelity desktop & mobile Figma screens",
      "Interactive clickable prototype for stakeholder review",
      "Brand mark, responsive lockups, and asset library",
    ],
  },
  {
    num: "03",
    code: "STAGE 03 · WEEK 02–06",
    title: "Next.js 16 & Supabase Engineering Sprints",
    duration: "Weekly Friday demos · Live staging URL",
    lead: "Shoyetur Rahman Sayel & Tam Zayn",
    leadRole: "Design & Software Development · Head of Technology",
    leadInitials: "SS",
    leadPhoto: "/team/shoyetur-rahman-sayel.jpg",
    summary:
      "We build client sites and apps on Next.js 16, React 19, TypeScript, and Supabase (the same product discipline behind Orbyn's Next.js 15 live beta). Every Friday you get a live staging URL to test progress in your browser.",
    artifacts: [
      "Clean Next.js 16 App Router + TypeScript codebase",
      "Supabase PostgreSQL schema, Auth & Row-Level Security",
      "Responsive layout polish & Core Web Vitals tuning",
      "Friday staging deployment + written summary",
    ],
  },
  {
    num: "04",
    code: "STAGE 04 · LAUNCH + 30 DAYS",
    title: "Launch Cutover, Handover & 30-Day Support",
    duration: "30 days included post-launch care",
    lead: "Rahat Ehsan Sufi & Ryan Zannah",
    leadRole: "Operations & Studio Leadership",
    leadInitials: "RS",
    leadPhoto: "/team/rahat-ehsan-sufi.jpg",
    summary:
      "At launch, we configure DNS, SSL, security headers, and analytics, then hand over 100% of your GitHub repo and Figma files. Every build includes 30 days of post-launch support for fixes and onboarding.",
    artifacts: [
      "Custom domain DNS cutover, SSL & security headers",
      "Full GitHub repository, Figma source files & credentials",
      "Short walkthrough for your team to manage updates",
      "30 days of included post-launch engineering care",
    ],
  },
];

export default function QorvaynologyHomePage() {
  const [activeHeroService, setActiveHeroService] =
    useState<string>("websites-ecommerce");
  const [openServiceId, setOpenServiceId] = useState<string>("brand-identity");
  const [selectedProjectCategory, setSelectedProjectCategory] =
    useState<string>("All");
  const [activeCaseStudy, setActiveCaseStudy] =
    useState<ProjectCaseStudy | null>(null);
  const [activeInsight, setActiveInsight] = useState<InsightArticle | null>(
    null
  );
  const [contactOpen, setContactOpen] = useState<boolean>(false);
  const [contactSubject, setContactSubject] = useState<string>("");
  const [menuOpen, setMenuOpen] = useState<boolean>(false);
  const [headerScrolled, setHeaderScrolled] = useState<boolean>(false);

  // Interactive Scope & Investment Calculator
  const [currency, setCurrency] = useState<"USD" | "BDT">("USD");
  const [selectedPkgId, setSelectedPkgId] = useState<string>("launch-website");
  const [selectedTierIdx, setSelectedTierIdx] = useState<number>(1);
  const [selectedAddons, setSelectedAddons] = useState<Record<string, boolean>>(
    () => Object.fromEntries(SCOPE_ADDONS.map((a) => [a.id, false]))
  );

  // Delivery stage index (0..3) and Team member index (0..4)
  const [activeStageIdx, setActiveStageIdx] = useState<number>(0);
  const [activeTeamIdx, setActiveTeamIdx] = useState<number>(0);

  // FAQ accordion: ONLY #01 open by default; all 6 answers stay mounted in DOM for SEO & a11y
  const [openFaqIds, setOpenFaqIds] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(FAQ_ITEMS.map((item, i) => [item.id, i === 0]))
  );
  const faqButtonRefs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    const onScroll = () => setHeaderScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Escape key closes Navigation Menu overlay
  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  const openContactWith = (subject = "") => {
    setContactSubject(subject);
    setContactOpen(true);
  };

  const toggleFaq = (id: string) => {
    setOpenFaqIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const allFaqsOpen = FAQ_ITEMS.every((item) => !!openFaqIds[item.id]);
  const toggleAllFaqs = () => {
    const nextState = !allFaqsOpen;
    setOpenFaqIds(
      Object.fromEntries(FAQ_ITEMS.map((item) => [item.id, nextState]))
    );
  };

  const handleFaqKeyDown = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    idx: number
  ) => {
    const count = FAQ_ITEMS.length;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      faqButtonRefs.current[(idx + 1) % count]?.focus();
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      faqButtonRefs.current[(idx - 1 + count) % count]?.focus();
    } else if (e.key === "Home") {
      e.preventDefault();
      faqButtonRefs.current[0]?.focus();
    } else if (e.key === "End") {
      e.preventDefault();
      faqButtonRefs.current[count - 1]?.focus();
    }
  };

  const toggleAddon = (id: string) => {
    setSelectedAddons((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const currentPackage =
    PRICING_PACKAGES.find((p) => p.id === selectedPkgId) || PRICING_PACKAGES[0];
  const currentTier =
    currentPackage.tiers[selectedTierIdx] || currentPackage.tiers[1];
  const activeService =
    SERVICES_LIST.find((s) => s.id === openServiceId) || SERVICES_LIST[0];
  const activeStage = DELIVERY_STAGES[activeStageIdx] || DELIVERY_STAGES[0];
  const activeMember = TEAM_MEMBERS[activeTeamIdx] || TEAM_MEMBERS[0];

  // Package-scoped add-ons: hide web-only add-ons on Brand Identity and exclude hidden ones from totals
  const visibleAddons = SCOPE_ADDONS.filter((addon) =>
    addon.applicablePackages.includes(selectedPkgId)
  );

  const oneTimeAddonUsd = visibleAddons.reduce(
    (sum, addon) =>
      !addon.recurring && selectedAddons[addon.id] ? sum + addon.usd : sum,
    0
  );
  const oneTimeAddonBdt = visibleAddons.reduce(
    (sum, addon) =>
      !addon.recurring && selectedAddons[addon.id] ? sum + addon.bdt : sum,
    0
  );

  const hasCarePlan =
    visibleAddons.some((a) => a.id === "care-plan") &&
    !!selectedAddons["care-plan"];
  const totalEstimateUsd = currentTier.usdAmount + oneTimeAddonUsd;
  const totalEstimateBdt = currentTier.bdtAmount + oneTimeAddonBdt;
  const totalEstimate = currency === "USD" ? totalEstimateUsd : totalEstimateBdt;

  // One payment rule everywhere: under $3,000 (৳3,00,000) = 50/50; $3,000+ (৳3,00,000+) = 40/30/30
  const isThreeMilestone =
    currency === "USD" ? totalEstimateUsd >= 3000 : totalEstimateBdt >= 300000;
  const milestoneHeading =
    currency === "USD"
      ? isThreeMilestone
        ? "$3,000+ · 40% / 30% / 30% MILESTONES"
        : "UNDER $3,000 · 50% UPFRONT / 50% ON DELIVERY"
      : isThreeMilestone
        ? "৳3,00,000+ · 40% / 30% / 30% MILESTONES"
        : "UNDER ৳3,00,000 · 50% UPFRONT / 50% ON DELIVERY";

  const formatMoney = (amount: number) =>
    currency === "USD"
      ? `$${amount.toLocaleString("en-US")}`
      : `৳${amount.toLocaleString("en-IN")}`;

  const activeAddonNames = visibleAddons
    .filter((a) => selectedAddons[a.id])
    .map((a) => a.label);

  const filteredProjects =
    selectedProjectCategory === "All"
      ? PROJECTS_LIST
      : PROJECTS_LIST.filter((p) =>
          p.category
            .toLowerCase()
            .includes(selectedProjectCategory.toLowerCase())
        );

  return (
    <div className="min-h-screen bg-[#040711] text-white selection:bg-[#2563EB] selection:text-white">
      {/* =====================================================================
          FIXED STICKY HEADER — Solid Frosted Navy Backdrop (Zero Collisions)
      ===================================================================== */}
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-[background-color,border-color] duration-200 ${
          headerScrolled
            ? "bg-[#040711]/95 backdrop-blur-md border-b border-white/10 shadow-[0_6px_24px_rgba(0,0,0,0.35)]"
            : "bg-[#040711]/75 backdrop-blur-sm border-b border-white/8"
        }`}
      >
        <nav
          aria-label="Primary navigation"
          className="max-w-[1400px] mx-auto px-4 sm:px-8 h-[64px] flex items-center justify-between gap-2 sm:gap-4"
        >
          {/* Left: Continuum Mark + Unified Qorvaynology® Wordmark */}
          <a
            href="#top"
            aria-label="Qorvaynology Home"
            className="group inline-flex items-center gap-2 sm:gap-2.5 text-white shrink-0 min-h-[44px]"
          >
            <ContinuumMark
              className="w-7 h-7 sm:w-8 sm:h-8 transition-transform duration-300 group-hover:scale-105"
              strokeColor="#FFFFFF"
              accentColor="#2563EB"
            />
            <span className="font-display text-sm sm:text-[15px] font-semibold tracking-[-0.03em] text-white">
              Qorvaynology
              <RegisteredMark className="text-[10px] ml-0.5 text-white/80" />
            </span>
          </a>

          {/* Right: Start a Project 24H Pill + Menu Trigger (44px accessible touch targets) */}
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => openContactWith("Discovery Call: Header CTA")}
              className="group min-h-[44px] sm:min-h-[40px] px-3.5 sm:px-4 rounded-full border border-white/25 bg-[#0B1020]/90 hover:border-[#2563EB] hover:bg-[#111B36] flex items-center gap-2 sm:gap-2.5 text-xs font-medium text-white transition-colors cursor-pointer"
            >
              <span className="whitespace-nowrap">Start a Project</span>
              <span className="inline-flex items-center gap-1.5 pl-2 border-l border-white/15 font-mono-tech text-[9.5px] text-[#93C5FD] whitespace-nowrap">
                <span>24H</span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#2563EB] group-hover:scale-125 transition-transform" />
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={menuOpen}
              className="min-h-[44px] min-w-[44px] sm:min-h-[40px] sm:min-w-[40px] rounded-full border border-white/20 hover:border-white/50 bg-[#0B1020]/90 flex items-center justify-center gap-1 cursor-pointer transition-colors"
            >
              <span className="w-1 h-1 rounded-full bg-white" />
              <span className="w-1 h-1 rounded-full bg-white" />
              <span className="w-1 h-1 rounded-full bg-white" />
            </button>
          </div>
        </nav>
      </header>

      {/* =====================================================================
          FULL-SCREEN NAVIGATION MENU OVERLAY (Accessible Dialog + Escape Close)
      ===================================================================== */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="nav-overlay"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation directory"
            initial={{ opacity: 0, y: "-3%" }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: "-3%" }}
            transition={{ duration: 0.3, ease: EASE_OUT_EXPO }}
            className="fixed inset-0 z-50 studio-dark-surface text-white flex flex-col justify-between p-4 pb-6 sm:p-10 h-[100dvh] overflow-y-auto"
          >
            <div className="max-w-[1354px] w-full mx-auto flex items-center justify-between border-b border-white/15 pb-3 shrink-0">
              <div className="flex items-center gap-2.5">
                <ContinuumMark
                  className="w-7 h-7"
                  strokeColor="#FFFFFF"
                  accentColor="#2563EB"
                />
                <span className="font-mono-tech text-[11px] text-white/70">
                  QORVAYNOLOGY® · DIRECTORY
                </span>
              </div>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Close navigation menu"
                className="inline-flex items-center gap-2 px-4 py-2 min-h-[40px] rounded-full border border-white/25 text-xs hover:bg-white hover:text-[#040711] transition-colors cursor-pointer"
              >
                <span>Close</span>
                <X className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="max-w-[1354px] w-full mx-auto grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-8 my-auto py-3 sm:py-6">
              <nav
                aria-label="Section directory"
                className="md:col-span-7 flex flex-col gap-0 sm:gap-2"
              >
                {[
                  { idx: "00", label: "Overview", href: "#top" },
                  { idx: "01", label: "Studio & Origin", href: "#studio" },
                  { idx: "02", label: "Capabilities", href: "#services" },
                  { idx: "03", label: "Selected Work", href: "#projects" },
                  { idx: "04", label: "Scope & Pricing", href: "#pricing" },
                  { idx: "05", label: "Delivery Process", href: "#method" },
                  { idx: "06", label: "Team", href: "#team" },
                  { idx: "07", label: "Studio Notes", href: "#insights" },
                  { idx: "08", label: "FAQ", href: "#faq" },
                ].map((item) => (
                  <a
                    key={item.idx}
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="group flex items-baseline gap-3.5 py-0.5 sm:py-1 text-lg sm:text-3xl font-display font-semibold tracking-[-0.03em] text-white/80 hover:text-white transition-colors"
                  >
                    <span className="font-mono-tech text-[11px] text-[#60A5FA] opacity-80">
                      /{item.idx}
                    </span>
                    <span className="group-hover:translate-x-1.5 transition-transform">
                      {item.label}
                    </span>
                  </a>
                ))}
              </nav>

              <div className="md:col-span-5 flex flex-col justify-between border-t md:border-t-0 md:border-l border-white/15 pt-4 md:pt-0 md:pl-8">
                <div>
                  <div className="font-mono-tech text-[11px] text-[#60A5FA] mb-1.5">
                    DIRECT CONTACT
                  </div>
                  <p className="font-display text-base sm:text-lg font-medium text-white">
                    The five-person QORVAYN product team, available for selected client builds.
                  </p>
                  <div className="mt-2.5 space-y-1 text-xs text-white/75">
                    <div>Kushtia &amp; Dhaka, Bangladesh · Remote Worldwide</div>
                    <div>
                      <a
                        href="mailto:qorvaynology@gmail.com"
                        className="underline hover:text-white"
                      >
                        qorvaynology@gmail.com
                      </a>
                    </div>
                    <div className="whitespace-nowrap">+880 1410-831205</div>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-2.5">
                    <a
                      href="https://cal.com/qorvaynology"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 bg-[#2563EB] text-white px-4 py-2.5 min-h-[40px] rounded-full text-xs font-semibold hover:bg-white hover:text-[#040711] transition-colors"
                    >
                      <Calendar className="w-3.5 h-3.5" />
                      <span>Book Discovery Call</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setMenuOpen(false);
                        openContactWith("Project Brief from Menu");
                      }}
                      className="inline-flex items-center gap-2 border border-white/25 px-4 py-2.5 min-h-[40px] rounded-full text-xs font-medium hover:bg-white hover:text-[#040711] transition-colors cursor-pointer"
                    >
                      <span>Send Project Brief</span>
                    </button>
                  </div>
                </div>

                <div className="mt-3.5 sm:mt-5 pt-3 sm:pt-4 border-t border-white/15">
                  <div className="font-mono-tech text-[10px] text-white/50 mb-1.5">
                    OFFICIAL PROFILES
                  </div>
                  <div className="flex flex-wrap gap-x-3.5 gap-y-1.5 text-xs text-white/80">
                    {VERIFIED_SOCIALS.map((s) => (
                      <a
                        key={s.label}
                        href={s.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-[#60A5FA] transition-colors"
                      >
                        {s.label}
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="max-w-[1354px] w-full mx-auto flex flex-wrap items-center justify-between gap-x-4 gap-y-1.5 text-[10px] sm:text-[11px] font-mono-tech text-white/45 pt-3 border-t border-white/15 shrink-0">
              <span>QORVAYNOLOGY® · EST. NOV 2026</span>
              <span>QORVAYN · BANGLADESH</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* =====================================================================
          MAIN SEMANTIC LANDMARK
      ===================================================================== */}
      <main id="main-content">
        {/* ===================================================================
            SECTION 00: HERO — Elite Agency Authority + Primary CTAs
        =================================================================== */}
        <section
          id="top"
          aria-label="Qorvaynology Studio Overview"
          className="relative w-full studio-dark-surface pt-20 pb-8 sm:pt-28 sm:pb-16 lg:min-h-[640px] lg:flex lg:flex-col lg:justify-between overflow-hidden"
        >
          <div aria-hidden="true" className="studio-grid-bg absolute inset-0 opacity-75 pointer-events-none" />

          <div className="relative z-10 max-w-[1354px] w-full mx-auto px-5 sm:px-9 flex flex-col justify-between gap-6 sm:gap-12 my-auto">
            {/* Eyebrow & Brand Authority */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="font-mono-tech text-[10px] sm:text-[11px] tracking-[0.16em] text-[#60A5FA]">
                QORVAYNOLOGY® · DESIGN &amp; WEB APP STUDIO BY QORVAYN
              </p>
              <p className="text-xs font-medium text-white/75">
                Free 15–30 min discovery call · Written 3-tier scope in 24h
              </p>
            </div>

            {/* Main Positioning Headline + 2 Primary CTAs + Core Disciplines */}
            <div className="grid grid-cols-1 lg:grid-cols-12 items-end gap-8">
              <div className="lg:col-span-8">
                <h1 className="font-display font-semibold text-white text-[clamp(2.15rem,5.2vw,68px)] leading-[1.04] tracking-[-0.038em] max-w-[18ch] text-balance">
                  Brand systems, Figma UI/UX &amp; production Next.js web apps.
                </h1>

                <p className="mt-4 text-sm sm:text-base text-white/75 max-w-[560px] leading-relaxed">
                  Built by the five-person product team shipping Orbyn and
                  SnowVayn. One unified studio for strategy, design, full-stack
                  engineering, and launch.
                </p>

                <div className="mt-6 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                  <button
                    type="button"
                    onClick={() => openContactWith("Discovery Call: Hero CTA")}
                    className="min-h-[46px] px-6 py-3 bg-[#2563EB] hover:bg-white text-white hover:text-[#040711] font-mono-tech text-[11px] tracking-[0.14em] font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                  >
                    <span>Start a Project — 24h Scope</span>
                    <ArrowUpRight className="w-4 h-4 shrink-0" />
                  </button>
                  <a
                    href="#projects"
                    className="min-h-[46px] px-6 py-3 border border-white/25 hover:border-white text-white hover:bg-white/10 font-mono-tech text-[11px] tracking-[0.14em] inline-flex items-center justify-center gap-2 transition-colors"
                  >
                    <span>View Selected Work ↓</span>
                  </a>
                </div>
              </div>

              <div className="lg:col-span-4 space-y-2 border-t lg:border-t-0 lg:border-l border-white/12 pt-5 lg:pt-0 lg:pl-7">
                <div className="font-mono-tech text-[10px] text-white/50 mb-2">
                  CORE DISCIPLINES
                </div>
                {HERO_SERVICES.map((srv, idx) => {
                  const isActive = activeHeroService === srv.id;
                  return (
                    <a
                      key={srv.id}
                      href="#services"
                      onMouseEnter={() => setActiveHeroService(srv.id)}
                      onClick={() => setOpenServiceId(srv.id)}
                      className="group flex items-center justify-between text-xs sm:text-sm font-medium text-white/85 hover:text-white min-h-[40px] py-2 border-b border-white/10 transition-colors"
                    >
                      <span className="flex items-center gap-2.5">
                        <span className="font-mono-tech text-[10px] text-[#60A5FA]">
                          0{idx + 1}
                        </span>
                        <span>{srv.label}</span>
                      </span>
                      <span
                        className={`w-4 h-[2px] transition-colors ${
                          isActive
                            ? "bg-[#2563EB]"
                            : "bg-white/25 group-hover:bg-white/75"
                        }`}
                      />
                    </a>
                  );
                })}
              </div>
            </div>

            {/* Bottom Agency Credibility Strip */}
            <div className="pt-4 border-t border-white/15 flex flex-wrap items-center justify-between gap-3 font-mono-tech text-[9.5px] sm:text-[10px] tracking-[0.14em] text-white/75">
              <div>STUDIO EST. NOV 2026 · QORVAYN FOUNDED 10 MAR 2026</div>
              <div>
                BASED IN BANGLADESH · WORKING WORLDWIDE · 30-DAY POST-LAUNCH
                SUPPORT
              </div>
            </div>
          </div>
        </section>

        <div aria-hidden="true" className="hero-to-light-bridge" />

        {/* ===================================================================
            SECTION 01: STUDIO & ORIGIN
        =================================================================== */}
        <section
          id="studio"
          aria-labelledby="heading-studio"
          className="paper-surface text-[#0A1633] py-9 sm:py-18 border-b border-[#0A1633]/10"
        >
          <div className="max-w-[1354px] mx-auto px-5 sm:px-9">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-8 items-start">
              {/* Left 4 Columns: Thesis & 5-Builder Pod Summary */}
              <div className="lg:col-span-4 lg:sticky lg:top-24">
                <SectionIndex num="01" label="STUDIO &amp; ORIGIN" />

                <h2
                  id="heading-studio"
                  className="font-display text-2xl sm:text-4xl font-semibold leading-[1.08] tracking-[-0.035em] text-[#0A1633]"
                >
                  Built by the team shipping QORVAYN&apos;s own software.
                </h2>

                <p className="mt-3 text-sm leading-[1.65] text-[#525D73]">
                  QORVAYN was founded on 10 March 2026 in Bangladesh by Ryan
                  Zannah and Siyami Muntaha Saba. Qorvaynology brings our
                  five-person product design and engineering pod directly to
                  client builds.
                </p>

                <div className="mt-5 p-3.5 bg-[#EFF4FF]/80 border border-[#1E3A8A]/15 flex items-center justify-between">
                  <div className="flex -space-x-2">
                    {TEAM_MEMBERS.map((m, idx) => (
                      <TeamAvatar
                        key={m.id}
                        initials={m.initials}
                        name={m.name}
                        photo={m.photo}
                        tone={m.tone}
                        size="xs"
                        priority={idx === 0}
                      />
                    ))}
                  </div>
                  <a
                    href="#team"
                    className="font-mono-tech text-[10px] tracking-[0.14em] text-[#1E3A8A] hover:text-[#2563EB] transition-colors"
                  >
                    MEET THE 05 BUILDERS →
                  </a>
                </div>
              </div>

              {/* Right 8 Columns: Facts Matrix + Ecosystem Directory */}
              <div className="lg:col-span-8">
                <div className="grid grid-cols-1 sm:grid-cols-3 border border-[#0A1633]/12 divide-y sm:divide-y-0 sm:divide-x divide-[#0A1633]/12 bg-white">
                  {STUDIO_FACTS.map((fact, idx) => (
                    <div
                      key={fact.title}
                      className="p-4 sm:p-6 flex flex-col justify-between"
                    >
                      <div className="font-mono-tech text-[10px] tracking-[0.16em] text-[#525D73]">
                        0{idx + 1} / STUDIO FACT
                      </div>

                      <div className="my-4 font-display text-4xl sm:text-5xl font-semibold leading-none tracking-[-0.04em] text-[#0A1633] flex items-start">
                        <span>{fact.value}</span>
                        {fact.sup && (
                          <span className="text-xl font-semibold text-[#2563EB] ml-0.5 -mt-0.5">
                            {fact.sup}
                          </span>
                        )}
                      </div>

                      <div>
                        <h3 className="text-xs font-semibold text-[#0A1633]">
                          {fact.title}
                        </h3>
                        <p className="mt-1 text-xs leading-[1.55] text-[#525D73]">
                          {fact.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Group Directory Spec Table */}
                <div className="mt-8">
                  <div className="flex items-center justify-between pb-2.5 border-b border-[#0A1633]/15 font-mono-tech text-[10px] tracking-[0.16em] text-[#525D73]">
                    <span>QORVAYN GROUP DIRECTORY</span>
                    <span>STATUS</span>
                  </div>

                  <div className="divide-y divide-[#0A1633]/10 border-b border-[#0A1633]/15 text-xs sm:text-sm">
                    {[
                      {
                        idx: "01",
                        name: "QORVAYN",
                        role: "Parent technology company (qorvayn.tech)",
                        status: "Parent Entity",
                        href: "https://www.qorvayn.tech",
                      },
                      {
                        idx: "02",
                        name: "Orbyn",
                        role: "Shared web app for long-distance couples (orbyn-drab.vercel.app)",
                        status: "Live Beta",
                        href: "https://orbyn-drab.vercel.app",
                      },
                      {
                        idx: "03",
                        name: "SnowVayn / SunVayn",
                        role: "Seasonal winter & summer apparel storefront (snowvayn.shop)",
                        status: "Live Store",
                        href: "https://snowvayn.shop",
                      },
                      {
                        idx: "04",
                        name: "Qorvaynology®",
                        role: "Client design & technology studio (Brand, UI/UX, Web Apps)",
                        status: "Active Studio",
                        href: null,
                      },
                    ].map((row) => (
                      <div
                        key={row.name}
                        className="py-3.5 grid grid-cols-1 sm:grid-cols-12 gap-1.5 sm:gap-4 items-center"
                      >
                        <div className="sm:col-span-4 flex items-center gap-2.5">
                          <span className="font-mono-tech text-[10px] text-[#1E3A8A]">
                            /{row.idx}
                          </span>
                          {row.href ? (
                            <a
                              href={row.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 font-display font-semibold text-[#0A1633] hover:text-[#2563EB] underline underline-offset-4 decoration-[#1E3A8A]/30 transition-colors"
                            >
                              <span>{row.name}</span>
                              <ArrowUpRight className="w-3.5 h-3.5 text-[#1E3A8A]" />
                            </a>
                          ) : (
                            <span className="font-display font-semibold text-[#0A1633]">
                              {row.name}
                            </span>
                          )}
                        </div>
                        <div className="sm:col-span-5 text-xs text-[#525D73]">
                          {row.role}
                        </div>
                        <div className="sm:col-span-3 flex sm:justify-end">
                          <span className="font-mono-tech text-[10px] px-2 py-0.5 border border-[#1E3A8A]/25 bg-[#EFF4FF] text-[#1E3A8A]">
                            {row.status}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ===================================================================
            SECTION 02: CAPABILITIES MATRIX
        =================================================================== */}
        <section
          id="services"
          aria-labelledby="heading-services"
          className="paper-surface text-[#0A1633] py-9 sm:py-18 border-b border-[#0A1633]/10"
        >
          <div className="max-w-[1354px] mx-auto px-5 sm:px-9">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-10">
              <div className="lg:col-span-7">
                <SectionIndex num="02" label="CAPABILITIES MATRIX" />
                <h2
                  id="heading-services"
                  className="font-display text-[clamp(2.4rem,6vw,76px)] font-semibold leading-[0.95] tracking-[-0.04em] text-[#0A1633]"
                >
                  Services
                </h2>
                <p className="mt-3 font-display text-base sm:text-lg font-medium text-[#0A1633]/80">
                  Six disciplines delivered by one integrated product pod.
                </p>
              </div>
              <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col items-start sm:items-center lg:items-end justify-between gap-3">
                <p className="text-xs sm:text-sm text-[#525D73] max-w-[360px] lg:text-right">
                  Select a capability below to inspect deliverables, timelines,
                  and USD or BDT ranges.
                </p>
                <div className="inline-flex items-center p-1 border border-[#0A1633]/15 bg-white">
                  <button
                    type="button"
                    onClick={() => setCurrency("USD")}
                    className={`min-h-[38px] sm:min-h-[32px] px-3.5 py-1.5 font-mono-tech text-[10px] transition-colors cursor-pointer ${
                      currency === "USD"
                        ? "bg-[#0A1633] text-white"
                        : "text-[#525D73] hover:text-[#0A1633]"
                    }`}
                  >
                    USD ($)
                  </button>
                  <button
                    type="button"
                    onClick={() => setCurrency("BDT")}
                    className={`min-h-[38px] sm:min-h-[32px] px-3.5 py-1.5 font-mono-tech text-[10px] transition-colors cursor-pointer ${
                      currency === "BDT"
                        ? "bg-[#1E3A8A] text-white"
                        : "text-[#525D73] hover:text-[#0A1633]"
                    }`}
                  >
                    BDT (৳)
                  </button>
                </div>
              </div>
            </div>

            {/* 6-Cell 1px Hairline Matrix */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border border-[#0A1633]/15 divide-y md:divide-x divide-[#0A1633]/15 bg-white">
              {SERVICES_LIST.map((srv) => {
                const isSelected = activeService.id === srv.id;
                const scopeStat = SERVICE_SCOPE_COUNTS[srv.id] || {
                  num: "12",
                  unit: "Items",
                };

                return (
                  <button
                    key={srv.id}
                    type="button"
                    onClick={() => setOpenServiceId(srv.id)}
                    className={`text-left p-4 sm:p-6 flex flex-col justify-between transition-colors cursor-pointer relative ${
                      isSelected
                        ? "bg-[#EFF4FF]"
                        : "bg-white hover:bg-[#F8FAFF]"
                    }`}
                  >
                    {isSelected && (
                      <span className="absolute top-0 left-0 right-0 h-[3px] bg-[#2563EB]" />
                    )}

                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <span className="font-mono-tech text-[10px] tracking-[0.15em] text-[#1E3A8A]">
                          {srv.index} · {srv.timeline.toUpperCase()}
                        </span>
                        <span className="font-mono-tech text-[10px] px-2 py-0.5 border border-[#0A1633]/15 text-[#0A1633]">
                          {scopeStat.num} {scopeStat.unit}
                        </span>
                      </div>

                      <h3 className="mt-4 font-display text-xl font-semibold tracking-[-0.03em] text-[#0A1633]">
                        {srv.title}
                      </h3>
                      <p className="mt-1.5 text-xs leading-[1.6] text-[#525D73]">
                        {srv.summary}
                      </p>
                    </div>

                    <div className="mt-6 pt-3.5 border-t border-[#0A1633]/10 flex items-center justify-between">
                      <div>
                        <div className="font-mono-tech text-[10px] text-[#525D73]">
                          TYPICAL BAND
                        </div>
                        <div className="font-display text-base font-semibold text-[#0A1633]">
                          {currency === "USD" ? srv.usdRange : srv.bdtRange}
                        </div>
                      </div>
                      <span
                        className={`font-mono-tech text-[10px] tracking-[0.14em] ${
                          isSelected
                            ? "text-[#1E3A8A] font-semibold"
                            : "text-[#525D73]"
                        }`}
                      >
                        {isSelected ? "ACTIVE ●" : "INSPECT →"}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Interactive Capability Blueprint Bar */}
            <div className="mt-4 sm:mt-5 border border-[#1E3A8A]/30 bg-[#07122E] text-white p-4 sm:p-8">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                <div className="lg:col-span-4 flex items-center gap-4">
                  <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-[#040711] border border-white/15 p-3.5 flex items-center justify-center shrink-0">
                    <Image
                      src="/brand/qorvaynology-mark-dark-bg.svg"
                      alt="Qorvaynology Continuum mark"
                      width={56}
                      height={56}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div>
                    <div className="font-mono-tech text-[10px] tracking-[0.16em] text-[#60A5FA]">
                      {activeService.index} / SPECIFICATION
                    </div>
                    <h3 className="mt-1 font-display text-xl sm:text-2xl font-semibold tracking-[-0.03em] text-white">
                      {activeService.title}
                    </h3>
                    <div className="mt-1 text-xs text-white/70">
                      {activeService.timeline} ·{" "}
                      {currency === "USD"
                        ? activeService.usdRange
                        : activeService.bdtRange}
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-5 border-t lg:border-t-0 lg:border-l border-white/12 pt-4 lg:pt-0 lg:pl-7">
                  <div className="font-mono-tech text-[10px] tracking-[0.16em] text-white/55 mb-2.5">
                    DELIVERABLES &amp; HANDOVER
                  </div>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-white/90">
                    {activeService.deliverables.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="font-mono-tech text-[10px] text-[#60A5FA] mt-0.5">
                          0{idx + 1}
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="lg:col-span-3 border-t lg:border-t-0 lg:border-l border-white/12 pt-4 lg:pt-0 lg:pl-7 flex flex-col justify-between gap-3.5">
                  <div>
                    <div className="font-mono-tech text-[10px] tracking-[0.16em] text-white/55">
                      RELATED BUILDS
                    </div>
                    <div className="mt-1 text-xs text-white/85">
                      {activeService.relatedProjects.join(" · ")}
                    </div>
                  </div>

                  <div className="space-y-2">
                    {({
                      "brand-identity": "/services/brand-identity",
                      "ui-ux-design": "/services/ui-ux-design",
                      "websites-ecommerce": "/services/ecommerce-development",
                      "fullstack-webapps": "/services/nextjs-web-apps",
                    } as Record<string, string>)[activeService.id] && (
                      <Link
                        href={
                          (
                            {
                              "brand-identity": "/services/brand-identity",
                              "ui-ux-design": "/services/ui-ux-design",
                              "websites-ecommerce":
                                "/services/ecommerce-development",
                              "fullstack-webapps": "/services/nextjs-web-apps",
                            } as Record<string, string>
                          )[activeService.id]
                        }
                        className="w-full min-h-[42px] py-2.5 px-4 border border-white/25 hover:border-white text-white font-mono-tech text-[10.5px] tracking-[0.14em] flex items-center justify-between transition-colors"
                      >
                        <span>VIEW FULL SERVICE PAGE</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </Link>
                    )}

                    <button
                      type="button"
                      onClick={() =>
                        openContactWith(
                          `Capability Inquiry: ${activeService.title} (${
                            currency === "USD"
                              ? activeService.usdRange
                              : activeService.bdtRange
                          })`
                        )
                      }
                      className="w-full min-h-[42px] py-2.5 px-4 bg-[#2563EB] hover:bg-white text-white hover:text-[#0A1633] font-mono-tech text-[10.5px] tracking-[0.14em] flex items-center justify-between transition-colors cursor-pointer"
                    >
                      <span>SCOPE THIS CAPABILITY</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Dedicated Crawlable Service Landing Links */}
              <div className="mt-5 pt-4 border-t border-white/12 flex flex-wrap items-center gap-2 text-[10.5px] font-mono-tech">
                <span className="text-white/50 mr-1">SERVICE PAGES:</span>
                {[
                  { label: "Next.js Web Apps", href: "/services/nextjs-web-apps" },
                  { label: "E-Commerce Stores", href: "/services/ecommerce-development" },
                  { label: "Brand Identity", href: "/services/brand-identity" },
                  { label: "Figma UI/UX", href: "/services/ui-ux-design" },
                ].map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 min-h-[34px] border border-white/15 text-white/80 hover:border-[#60A5FA] hover:text-white transition-colors"
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="w-3 h-3" />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ===================================================================
            SECTION 03: SELECTED WORK (Real Video Recordings + Clean Frames)
        =================================================================== */}
        <section
          id="projects"
          aria-labelledby="heading-projects"
          className="studio-dark-surface text-white py-9 sm:py-18 border-b border-white/10"
        >
          <div className="max-w-[1354px] mx-auto px-5 sm:px-9">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 items-end mb-6 sm:mb-12">
              <div className="lg:col-span-6">
                <SectionIndex
                  num="03"
                  label="SELECTED WORK &amp; VENTURES"
                  tone="light"
                />
                <h2
                  id="heading-projects"
                  className="font-display text-[clamp(2.4rem,6vw,76px)] font-semibold leading-[0.95] tracking-[-0.04em] text-white"
                >
                  Projects
                </h2>
              </div>

              <div className="lg:col-span-6 flex flex-col lg:items-end justify-end gap-3">
                <p className="text-xs sm:text-sm text-white/70 max-w-[440px] lg:text-right">
                  Real QORVAYN products shipped live (Orbyn, SnowVayn, QORVAYN),
                  plus clearly labeled studio concept work.
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {[
                    { label: `All (0${PROJECTS_LIST.length})`, filter: "All" },
                    { label: "Brand Systems", filter: "Brand" },
                    { label: "Web Apps & UI/UX", filter: "App" },
                    { label: "Commerce", filter: "Commerce" },
                  ].map((cat) => {
                    const active = selectedProjectCategory === cat.filter;
                    return (
                      <button
                        key={cat.filter}
                        type="button"
                        onClick={() => setSelectedProjectCategory(cat.filter)}
                        className={`min-h-[40px] sm:min-h-[34px] px-3.5 py-2 font-mono-tech text-[10px] tracking-[0.14em] border transition-colors cursor-pointer ${
                          active
                            ? "bg-[#2563EB] text-white border-[#2563EB]"
                            : "bg-[#050B1C]/80 text-white/70 border-white/15 hover:border-white/40 hover:text-white"
                        }`}
                      >
                        {cat.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="space-y-5 sm:space-y-12">
              {filteredProjects.map((project, idx) => (
                <article
                  key={project.id}
                  onClick={() => setActiveCaseStudy(project)}
                  className="border border-white/15 bg-[#050B1C]/90 cursor-pointer group hover:border-[#2563EB]/60 transition-colors"
                >
                  {/* Top Spec Bar */}
                  <div className="px-4 sm:px-6 py-3 border-b border-white/12 flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className="font-mono-tech text-[10px] text-[#60A5FA] shrink-0">
                        0{idx + 1} / {project.badge.toUpperCase()}
                      </span>
                      <span className="text-white/25">·</span>
                      <h3 className="font-display text-base sm:text-lg font-semibold text-white truncate">
                        {project.title}
                      </h3>
                      <span className="hidden md:inline text-xs text-white/55 truncate">
                        {project.subtitle}
                      </span>
                    </div>

                    <div className="flex items-center gap-2 sm:gap-3 shrink-0">
                      <span className="hidden sm:inline font-mono-tech text-[10px] text-white/55">
                        {project.dateLabel}
                      </span>
                      <Link
                        href={`/projects/${project.id}`}
                        onClick={(e) => e.stopPropagation()}
                        className="font-mono-tech text-[10px] px-2.5 py-1.5 min-h-[34px] inline-flex items-center gap-1 border border-white/15 text-white/75 hover:border-white hover:text-white transition-colors"
                      >
                        <span>PAGE</span>
                        <ArrowUpRight className="w-3 h-3" />
                      </Link>
                      <span className="font-mono-tech text-[10px] px-2.5 py-1.5 min-h-[34px] inline-flex items-center bg-[#1E3A8A]/45 border border-[#2563EB]/40 text-white group-hover:bg-[#2563EB] transition-colors">
                        CASE STUDY →
                      </span>
                    </div>
                  </div>

                  {/* Real Video / Poster Showcase */}
                  <div className="p-3 sm:p-5">
                    <ProjectArtwork projectId={project.id} variant="hero" />
                  </div>

                  {/* Bottom 4-Cell Spec Strip */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-white/12 divide-y sm:divide-y-0 sm:divide-x divide-white/12 text-xs">
                    <div className="p-2.5 sm:px-5">
                      <div className="font-mono-tech text-[10px] text-white/45">
                        OWNER / STATUS
                      </div>
                      <div className="mt-0.5 font-medium text-white">
                        {project.clientOrOwner}
                      </div>
                    </div>
                    <div className="p-2.5 sm:px-5">
                      <div className="font-mono-tech text-[10px] text-white/45">
                        DISCIPLINE
                      </div>
                      <div className="mt-0.5 font-medium text-white">
                        {project.category}
                      </div>
                    </div>
                    <div className="p-2.5 sm:px-5">
                      <div className="font-mono-tech text-[10px] text-white/45">
                        STACK
                      </div>
                      <div className="mt-0.5 font-mono-tech text-[10.5px] text-[#60A5FA] break-words">
                        {project.stack}
                      </div>
                    </div>
                    <div className="p-2.5 sm:px-5 flex items-center justify-between">
                      <div>
                        <div className="font-mono-tech text-[10px] text-white/45">
                          KEY FACT
                        </div>
                        <div className="mt-0.5 font-semibold text-white">
                          {project.metrics[0]?.value} {project.metrics[0]?.label}
                        </div>
                      </div>
                      <ArrowUpRight className="w-4 h-4 text-[#60A5FA] shrink-0" />
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ===================================================================
            SECTION 04: INTERACTIVE SCOPE & INVESTMENT CALCULATOR
        =================================================================== */}
        <section
          id="pricing"
          aria-labelledby="heading-pricing"
          className="bg-[#040711] text-white py-9 sm:py-18 border-b border-white/10"
        >
          <div className="max-w-[1354px] mx-auto px-5 sm:px-9">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 items-end mb-6 sm:mb-10">
              <div className="lg:col-span-7">
                <SectionIndex
                  num="04"
                  label="SCOPE &amp; INVESTMENT CALCULATOR"
                  tone="light"
                />
                <h2
                  id="heading-pricing"
                  className="font-display text-[clamp(2.4rem,6vw,76px)] font-semibold leading-[0.95] tracking-[-0.04em] text-white"
                >
                  Pricing
                </h2>
                <p className="mt-3 font-display text-base sm:text-lg font-medium text-white/80">
                  Transparent 3-tier packages with live USD and BDT milestone
                  math.
                </p>
              </div>
              <div className="lg:col-span-5 flex lg:justify-end">
                <p className="text-xs sm:text-sm text-white/65 max-w-[400px] lg:text-right">
                  Choose a package, tier, and optional add-ons below to preview
                  exact kickoff and delivery milestones.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 items-start">
              {/* Left 7 Cols: Interactive Calculator */}
              <div className="lg:col-span-7 border border-[#2563EB]/35 bg-[#07122E]/85 p-4 sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-white/12">
                  <div>
                    <div className="font-mono-tech text-[10px] tracking-[0.16em] text-[#60A5FA]">
                      STEP 01 / SELECT PACKAGE &amp; CURRENCY
                    </div>
                    <div className="mt-1 text-xs text-white/65">
                      International (USD) &amp; Bangladesh (BDT) rate cards
                    </div>
                  </div>

                  <div className="inline-flex items-center p-1 bg-[#040711] border border-white/15">
                    <button
                      type="button"
                      onClick={() => setCurrency("USD")}
                      className={`min-h-[38px] sm:min-h-[32px] px-3.5 py-1.5 font-mono-tech text-[11px] transition-colors cursor-pointer ${
                        currency === "USD"
                          ? "bg-white text-[#0A1633] font-semibold"
                          : "text-white/75 hover:text-white"
                      }`}
                    >
                      USD ($)
                    </button>
                    <button
                      type="button"
                      onClick={() => setCurrency("BDT")}
                      className={`min-h-[38px] sm:min-h-[32px] px-3.5 py-1.5 font-mono-tech text-[11px] transition-colors cursor-pointer ${
                        currency === "BDT"
                          ? "bg-[#2563EB] text-white font-semibold"
                          : "text-white/75 hover:text-white"
                      }`}
                    >
                      BDT (৳)
                    </button>
                  </div>
                </div>

                {/* Package Buttons */}
                <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {PRICING_PACKAGES.map((pkg, idx) => {
                    const active = selectedPkgId === pkg.id;
                    const isFullWidth =
                      PRICING_PACKAGES.length % 2 === 1 &&
                      idx === PRICING_PACKAGES.length - 1;
                    return (
                      <button
                        key={pkg.id}
                        type="button"
                        onClick={() => {
                          setSelectedPkgId(pkg.id);
                          setSelectedAddons({});
                        }}
                        className={`p-3.5 text-left border transition-colors cursor-pointer ${
                          isFullWidth ? "sm:col-span-2" : ""
                        } ${
                          active
                            ? "bg-[#1E3A8A]/55 border-[#2563EB] text-white"
                            : "bg-[#050B1C]/70 border-white/12 text-white/80 hover:border-white/35"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-display text-sm font-semibold">
                            {pkg.name}
                          </span>
                          <span className="font-mono-tech text-[10px] text-[#60A5FA] shrink-0">
                            {pkg.timeline}
                          </span>
                        </div>
                        <p className="mt-1 text-[11px] text-white/60 line-clamp-2">
                          {pkg.summary}
                        </p>
                      </button>
                    );
                  })}
                </div>

                {/* Step 2: 3-Tier Selector */}
                <div className="mt-6 pt-5 border-t border-white/12">
                  <div className="font-mono-tech text-[10px] tracking-[0.16em] text-[#60A5FA] mb-3">
                    STEP 02 / CHOOSE TIER
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 border border-white/15 divide-y sm:divide-y-0 sm:divide-x divide-white/15">
                    {currentPackage.tiers.map((t, idx) => {
                      const active = selectedTierIdx === idx;
                      return (
                        <button
                          key={t.tierName}
                          type="button"
                          onClick={() => setSelectedTierIdx(idx)}
                          className={`p-3.5 text-left transition-colors cursor-pointer flex sm:block items-center justify-between gap-3 ${
                            active
                              ? "bg-white text-[#0A1633]"
                              : "bg-[#050B1C]/70 text-white/80 hover:bg-white/5"
                          }`}
                        >
                          <div>
                            <div className="font-mono-tech text-[10px] tracking-[0.14em] opacity-75">
                              0{idx + 1} / {t.tierName.toUpperCase()}
                            </div>
                            <div className="mt-0.5 text-[11px] opacity-80">
                              {t.subtitle}
                            </div>
                          </div>
                          <div className="sm:mt-1.5 font-display text-lg sm:text-xl font-semibold shrink-0">
                            {currency === "USD" ? t.usd : t.bdt}
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  <div className="mt-4 p-4 bg-[#050B1C]/75 border border-white/10">
                    <div className="font-mono-tech text-[10px] text-white/55 mb-2">
                      INCLUDED IN {currentPackage.name.toUpperCase()} (
                      {currentTier.tierName.toUpperCase()})
                    </div>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-white/90">
                      {currentTier.features.map((feat, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="text-[#60A5FA] font-bold">+</span>
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Step 3: Package-Scoped Optional Add-Ons */}
                <div className="mt-6 pt-5 border-t border-white/12">
                  <div className="font-mono-tech text-[10px] tracking-[0.16em] text-[#60A5FA] mb-3">
                    STEP 03 / OPTIONAL ADD-ONS FOR {currentPackage.name.toUpperCase()}
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {visibleAddons.map((addon) => {
                      const checked = !!selectedAddons[addon.id];
                      const priceText =
                        currency === "USD"
                          ? `+$${addon.usd}${addon.recurring ? "/mo" : ""}`
                          : `+৳${addon.bdt.toLocaleString("en-IN")}${
                              addon.recurring ? "/mo" : ""
                            }`;
                      return (
                        <button
                          key={addon.id}
                          type="button"
                          onClick={() => toggleAddon(addon.id)}
                          className={`p-3 border text-left flex items-center justify-between gap-2.5 transition-colors cursor-pointer ${
                            checked
                              ? "bg-[#1E3A8A]/50 border-[#2563EB] text-white"
                              : "bg-[#050B1C]/60 border-white/12 text-white/75 hover:border-white/30"
                          }`}
                        >
                          <span className="flex items-center gap-2 text-xs">
                            <span
                              className={`w-4 h-4 flex items-center justify-center border shrink-0 ${
                                checked
                                  ? "bg-[#2563EB] border-[#2563EB] text-white"
                                  : "border-white/30"
                              }`}
                            >
                              {checked && <Check className="w-3 h-3" />}
                            </span>
                            <span>{addon.label}</span>
                          </span>
                          <span className="font-mono-tech text-[10px] text-[#60A5FA] shrink-0">
                            {priceText}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Step 4: Live Estimate & Localized USD/BDT Milestones */}
                <div className="mt-6 pt-5 border-t border-[#2563EB]/40 bg-[#040711]/90 p-5">
                  <div className="flex flex-wrap items-baseline justify-between gap-4">
                    <div>
                      <div className="font-mono-tech text-[10px] tracking-[0.16em] text-[#60A5FA]">
                        ESTIMATED PROJECT INVESTMENT
                      </div>
                      <div className="mt-1 font-display text-3xl sm:text-4xl font-semibold tracking-[-0.03em] text-white">
                        {formatMoney(totalEstimate)}
                        {selectedPkgId === "webapp-mvp" &&
                          selectedTierIdx === 2 && (
                            <span className="text-2xl text-[#60A5FA]">+</span>
                          )}
                      </div>
                      {hasCarePlan && (
                        <div className="mt-1 font-mono-tech text-[10px] text-[#60A5FA]">
                          + {currency === "USD" ? "$100/mo" : "৳3,000/mo"} CARE
                          PLAN
                        </div>
                      )}
                    </div>

                    <div className="sm:text-right">
                      <div className="font-mono-tech text-[10px] text-white/55">
                        TIMELINE
                      </div>
                      <div className="mt-0.5 font-display text-base font-semibold text-white">
                        {currentPackage.timeline}
                      </div>
                      <div className="text-[11px] text-white/60">
                        + 30 days support included
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 pt-4 border-t border-white/10">
                    <div className="font-mono-tech text-[10px] text-white/60 mb-2">
                      PAYMENT SCHEDULE ({milestoneHeading})
                    </div>
                    {isThreeMilestone ? (
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
                        <div className="p-2.5 bg-white/[0.04] border border-white/10 flex sm:block items-center justify-between">
                          <div className="font-mono-tech text-[10px] text-[#60A5FA]">
                            40% KICKOFF
                          </div>
                          <div className="font-semibold sm:mt-0.5">
                            {formatMoney(Math.round(totalEstimate * 0.4))}
                          </div>
                        </div>
                        <div className="p-2.5 bg-white/[0.04] border border-white/10 flex sm:block items-center justify-between">
                          <div className="font-mono-tech text-[10px] text-[#60A5FA]">
                            30% MIDPOINT
                          </div>
                          <div className="font-semibold sm:mt-0.5">
                            {formatMoney(Math.round(totalEstimate * 0.3))}
                          </div>
                        </div>
                        <div className="p-2.5 bg-white/[0.04] border border-white/10 flex sm:block items-center justify-between">
                          <div className="font-mono-tech text-[10px] text-[#60A5FA]">
                            30% LAUNCH
                          </div>
                          <div className="font-semibold sm:mt-0.5">
                            {formatMoney(
                              totalEstimate -
                                Math.round(totalEstimate * 0.4) -
                                Math.round(totalEstimate * 0.3)
                            )}
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                        <div className="p-2.5 bg-white/[0.04] border border-white/10 flex sm:block items-center justify-between">
                          <div className="font-mono-tech text-[10px] text-[#60A5FA]">
                            50% UPFRONT
                          </div>
                          <div className="font-semibold sm:mt-0.5">
                            {formatMoney(Math.round(totalEstimate * 0.5))}
                          </div>
                        </div>
                        <div className="p-2.5 bg-white/[0.04] border border-white/10 flex sm:block items-center justify-between">
                          <div className="font-mono-tech text-[10px] text-[#60A5FA]">
                            50% ON DELIVERY
                          </div>
                          <div className="font-semibold sm:mt-0.5">
                            {formatMoney(
                              totalEstimate - Math.round(totalEstimate * 0.5)
                            )}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      openContactWith(
                        `Configured Scope: ${currentPackage.name} (${
                          currentTier.tierName
                        }), Est. ${formatMoney(totalEstimate)}${
                          activeAddonNames.length
                            ? ` + [${activeAddonNames.join(", ")}]`
                            : ""
                        }`
                      )
                    }
                    className="mt-4 w-full py-3 px-4 bg-[#2563EB] hover:bg-white text-white hover:text-[#0A1633] font-mono-tech text-[10.5px] tracking-[0.14em] font-semibold flex items-center justify-between gap-2 transition-colors cursor-pointer"
                  >
                    <span>LOCK IN THIS SCOPE FOR DISCOVERY CALL</span>
                    <ArrowUpRight className="w-4 h-4 shrink-0" />
                  </button>
                </div>
              </div>

              {/* Right 5 Cols: Sticky Live Summary Cards (Zero Price Desync, Zero Desktop Dead Space) */}
              <div className="lg:col-span-5 space-y-4 sm:space-y-5 lg:sticky lg:top-24 self-start">
                <div className="border border-[#2563EB]/30 bg-[#07122E]/70 p-4 sm:p-6">
                  <div className="flex items-center justify-between pb-3 border-b border-white/12">
                    <span className="font-mono-tech text-[10px] tracking-[0.16em] text-[#60A5FA]">
                      /01 · FIXED-SCOPE ENGAGEMENT
                    </span>
                    <span className="font-mono-tech text-[10px] text-white/60">
                      {currentPackage.timeline}
                    </span>
                  </div>

                  <div className="mt-5 flex items-start gap-4">
                    <div className="w-16 h-16 rounded-2xl bg-[#040711] border border-[#2563EB]/40 flex flex-col items-center justify-center shrink-0">
                      <Layers className="w-6 h-6 text-[#60A5FA]" />
                      <span className="font-mono-tech text-[8px] text-white/60 mt-1">
                        FIXED
                      </span>
                    </div>
                    <div className="min-w-0">
                      <div className="font-mono-tech text-[10px] text-[#60A5FA]">
                        {currentPackage.name.toUpperCase()} ·{" "}
                        {currentTier.tierName.toUpperCase()}
                      </div>
                      <div className="mt-0.5 font-display text-3xl font-semibold text-white">
                        {formatMoney(totalEstimate)}
                        {selectedPkgId === "webapp-mvp" &&
                          selectedTierIdx === 2 && (
                            <span className="text-xl text-[#60A5FA]">+</span>
                          )}
                      </div>
                      {hasCarePlan && (
                        <div className="mt-1 inline-block font-mono-tech text-[9.5px] px-2 py-0.5 bg-[#2563EB]/20 border border-[#2563EB]/45 text-[#93C5FD]">
                          + {currency === "USD" ? "$100/mo" : "৳3,000/mo"} CARE
                        </div>
                      )}
                      {activeAddonNames.length > 0 && (
                        <div className="mt-1.5 text-[11px] text-white/60">
                          Includes {activeAddonNames.length} selected add-on
                          {activeAddonNames.length > 1 ? "s" : ""}
                        </div>
                      )}
                      <p className="mt-2 text-xs text-white/70 leading-relaxed">
                        Written scope, weekly Friday staging demos, full GitHub
                        &amp; Figma ownership, and 30 days of included support.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="border border-white/15 bg-[#050B1C]/85 p-6">
                  <div className="flex items-center justify-between pb-3 border-b border-white/12">
                    <span className="font-mono-tech text-[10px] tracking-[0.16em] text-[#60A5FA]">
                      /02 · DEDICATED MONTHLY POD
                    </span>
                    <span className="font-mono-tech text-[10px] text-white/60">
                      ONGOING
                    </span>
                  </div>

                  <div className="mt-5 flex items-start gap-4">
                    <div className="w-16 h-16 rounded-2xl bg-[#040711] border border-white/20 flex flex-col items-center justify-center shrink-0">
                      <RefreshCw className="w-6 h-6 text-[#60A5FA]" />
                      <span className="font-mono-tech text-[8px] text-white/60 mt-1">
                        CARE
                      </span>
                    </div>
                    <div>
                      <div className="font-mono-tech text-[10px] text-[#60A5FA]">
                        MONTHLY CARE PLAN
                      </div>
                      <div className="mt-0.5 font-display text-3xl font-semibold text-white">
                        {currency === "USD" ? "$100/mo" : "৳3,000/mo"}
                      </div>
                      <p className="mt-2 text-xs text-white/70 leading-relaxed">
                        Hosting help, updates, bug fixes &amp; uptime checks.
                        Need ongoing feature sprints &amp; creative? Growth
                        Retainers run{" "}
                        {currency === "USD"
                          ? "$500–$2,000/mo"
                          : "৳20,000–৳60,000/mo"}
                        .
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 pt-4 border-t border-white/12 flex flex-wrap items-center justify-between gap-3">
                    <span className="text-xs text-white/60">
                      Pause or cancel between monthly cycles
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        openContactWith("Monthly Care Plan / Growth Retainer")
                      }
                      className="min-h-[42px] px-4 py-2.5 border border-[#2563EB]/60 bg-[#0F2557]/80 hover:bg-white text-white hover:text-[#0A1633] font-mono-tech text-[10px] tracking-[0.14em] transition-colors cursor-pointer"
                    >
                      INQUIRE CARE PLAN →
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ===================================================================
            SECTION 05: DELIVERY PROCESS
        =================================================================== */}
        <section
          id="method"
          aria-labelledby="heading-method"
          className="paper-surface text-[#0A1633] py-9 sm:py-18 border-b border-[#0A1633]/10"
        >
          <div className="max-w-[1354px] mx-auto px-5 sm:px-9">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-10 items-start">
              <div className="lg:col-span-5">
                <SectionIndex num="05" label="DELIVERY PROCESS" />
                <h2
                  id="heading-method"
                  className="font-display text-2xl sm:text-4xl font-semibold leading-[1.06] tracking-[-0.035em] text-[#0A1633]"
                >
                  From discovery call to handover in four fixed stages.
                </h2>
                <p className="mt-3 text-xs sm:text-sm leading-[1.65] text-[#525D73]">
                  Every project runs on written checkpoints and Friday staging
                  builds so you always see real progress.
                </p>

                <div className="mt-6 border border-[#0A1633]/15 divide-y divide-[#0A1633]/15 bg-white">
                  {DELIVERY_STAGES.map((st, idx) => {
                    const active = activeStageIdx === idx;
                    return (
                      <button
                        key={st.num}
                        type="button"
                        onClick={() => setActiveStageIdx(idx)}
                        className={`w-full p-4 text-left flex items-center justify-between gap-3 transition-colors cursor-pointer ${
                          active
                            ? "bg-[#0A1633] text-white"
                            : "bg-white text-[#0A1633] hover:bg-[#EFF4FF]"
                        }`}
                      >
                        <div className="flex items-start gap-3">
                          <span
                            className={`font-mono-tech text-[11px] mt-0.5 ${
                              active ? "text-[#60A5FA]" : "text-[#1E3A8A]"
                            }`}
                          >
                            /{st.num}
                          </span>
                          <div>
                            <div className="font-display text-sm font-semibold">
                              {st.title}
                            </div>
                            <div
                              className={`text-[11px] mt-0.5 ${
                                active ? "text-white/65" : "text-[#525D73]"
                              }`}
                            >
                              {st.duration}
                            </div>
                          </div>
                        </div>
                        <span className="font-mono-tech text-[10px] shrink-0">
                          {active ? "ACTIVE ●" : "VIEW →"}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="lg:col-span-7">
                <div className="border border-[#0A1633]/15 bg-white p-4 sm:p-8">
                  <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#0A1633]/12">
                    <span className="font-mono-tech text-[11px] tracking-[0.16em] text-[#1E3A8A]">
                      {activeStage.code}
                    </span>
                    <span className="font-mono-tech text-[10px] px-2.5 py-1 bg-[#EFF4FF] text-[#1E3A8A] border border-[#1E3A8A]/20">
                      {activeStage.duration}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-xl sm:text-2xl font-semibold tracking-[-0.03em] text-[#0A1633]">
                    {activeStage.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-[1.65] text-[#525D73]">
                    {activeStage.summary}
                  </p>

                  <div className="mt-6 pt-5 border-t border-[#0A1633]/12">
                    <div className="font-mono-tech text-[10px] tracking-[0.16em] text-[#525D73] mb-3">
                      STAGE DELIVERABLES
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {activeStage.artifacts.map((art, i) => (
                        <div
                          key={i}
                          className="p-3 bg-[#F8FAFF] border border-[#0A1633]/10 flex items-start gap-2.5 text-xs text-[#0A1633]"
                        >
                          <span className="font-mono-tech text-[10px] text-[#1E3A8A] mt-0.5">
                            0{i + 1}
                          </span>
                          <span className="font-medium">{art}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-5 pt-4 border-t border-[#0A1633]/12 flex flex-wrap items-center justify-between gap-3 text-xs text-[#525D73]">
                    <div>
                      <span className="font-semibold text-[#0A1633]">
                        Stage Lead: {activeStage.lead}
                      </span>{" "}
                      · {activeStage.leadRole}
                    </div>
                    <span className="font-mono-tech text-[10px] text-[#1E3A8A]">
                      WRITTEN SIGN-OFF CHECKPOINT
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ===================================================================
            SECTION 06: TEAM — Clean Hit-Targets + All 5 Real Portraits
        =================================================================== */}
        <section
          id="team"
          aria-labelledby="heading-team"
          className="studio-dark-surface text-white py-9 sm:py-18 border-b border-white/10"
        >
          <div className="max-w-[1354px] w-full mx-auto px-5 sm:px-9">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-8">
              <div className="lg:col-span-7">
                <SectionIndex
                  num="06"
                  label="CORE PRODUCT POD"
                  tone="light"
                />
                <h2
                  id="heading-team"
                  className="font-display text-[clamp(2.4rem,6vw,76px)] font-semibold leading-[0.95] tracking-[-0.04em] text-white"
                >
                  Team
                </h2>
                <p className="mt-2.5 font-display text-base sm:text-lg font-medium text-white/80">
                  Five builders behind QORVAYN and Qorvaynology.
                </p>
              </div>
              <div className="lg:col-span-5 flex lg:justify-end">
                <p className="text-xs sm:text-sm text-white/65 max-w-[380px] lg:text-right">
                  Select any team member below to view their role, focus areas,
                  and note.
                </p>
              </div>
            </div>

            {/* Active Spotlight Card with Clean Non-Overlapping Selector Buttons */}
            <div className="border border-white/15 bg-[#050B1C]/90 p-4 sm:p-8 mb-4 sm:mb-6">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-white/12">
                <div
                  role="tablist"
                  aria-label="Select team member"
                  className="flex flex-wrap items-center gap-2 sm:gap-3"
                >
                  {TEAM_MEMBERS.map((member, idx) => {
                    const isSelected = idx === activeTeamIdx;
                    return (
                      <button
                        key={member.id}
                        type="button"
                        role="tab"
                        aria-selected={isSelected}
                        aria-label={`Select ${member.name}`}
                        onClick={() => setActiveTeamIdx(idx)}
                        className={`relative z-10 inline-flex items-center gap-2.5 px-2.5 py-1.5 min-h-[44px] rounded-full border transition-colors cursor-pointer ${
                          isSelected
                            ? "bg-[#1E3A8A]/60 border-[#2563EB] text-white"
                            : "bg-[#040711]/70 border-white/15 text-white/75 hover:border-white/40 hover:text-white"
                        }`}
                      >
                        <TeamAvatar
                          initials={member.initials}
                          name={member.name}
                          photo={member.photo}
                          tone={member.tone}
                          size="xs"
                          active={isSelected}
                        />
                        <span className="font-mono-tech text-[10px] pr-1 whitespace-nowrap">
                          {member.initials}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setActiveTeamIdx((prev) =>
                        prev === 0 ? TEAM_MEMBERS.length - 1 : prev - 1
                      )
                    }
                    className="min-h-[40px] px-3.5 py-2 border border-white/20 hover:border-white font-mono-tech text-[10px] text-white/85 hover:text-white transition-colors cursor-pointer"
                  >
                    ← PREV
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveTeamIdx((prev) =>
                        prev === TEAM_MEMBERS.length - 1 ? 0 : prev + 1
                      )
                    }
                    className="min-h-[40px] px-3.5 py-2 border border-white/20 hover:border-white font-mono-tech text-[10px] text-white/85 hover:text-white transition-colors cursor-pointer"
                  >
                    NEXT →
                  </button>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                <div className="lg:col-span-5 flex items-center gap-4">
                  <TeamAvatar
                    initials={activeMember.initials}
                    name={activeMember.name}
                    photo={activeMember.photo}
                    tone={activeMember.tone}
                    size="lg"
                    active
                  />
                  <div>
                    <div className="font-mono-tech text-[10px] tracking-[0.15em] text-[#60A5FA]">
                      0{activeTeamIdx + 1} / 0{TEAM_MEMBERS.length} ·{" "}
                      {activeMember.location.toUpperCase()}
                    </div>
                    <h3 className="mt-1 font-display text-xl sm:text-2xl font-semibold text-white">
                      {activeMember.name}
                    </h3>
                    <div className="text-xs text-white/75 mt-0.5">
                      {activeMember.role}
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-7">
                  <p className="font-display text-base sm:text-lg font-medium leading-[1.5] text-white/90">
                    &ldquo;{activeMember.quote}&rdquo;
                  </p>
                  <div className="mt-3.5 flex flex-wrap gap-2">
                    {activeMember.focusAreas.map((area) => (
                      <span
                        key={area}
                        className="font-mono-tech text-[10px] px-2.5 py-1 bg-[#1E3A8A]/35 border border-[#2563EB]/35 text-[#93C5FD]"
                      >
                        {area}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* 5-Member Roster Matrix */}
            <div className="border border-white/15 bg-[#050B1C]/80">
              <div className="grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-white/15 border-b border-white/15">
                {TEAM_MEMBERS.slice(0, 2).map((member, idx) => {
                  const isSelected = idx === activeTeamIdx;
                  return (
                    <button
                      key={member.id}
                      type="button"
                      onClick={() => setActiveTeamIdx(idx)}
                      className={`p-3.5 sm:p-5 text-left transition-colors cursor-pointer relative ${
                        isSelected
                          ? "bg-[#0F2557]/75"
                          : "hover:bg-white/[0.04]"
                      }`}
                    >
                      {isSelected && (
                        <span className="absolute top-0 left-0 right-0 h-[2px] bg-[#2563EB]" />
                      )}
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <TeamAvatar
                            initials={member.initials}
                            name={member.name}
                            photo={member.photo}
                            tone={member.tone}
                            size="sm"
                          />
                          <div>
                            <div className="font-display text-base font-semibold text-white">
                              {member.name}
                            </div>
                            <div className="text-xs text-[#60A5FA]">
                              {member.role}
                            </div>
                          </div>
                        </div>
                        <span className="font-mono-tech text-[10px] text-white/45 shrink-0">
                          /0{idx + 1} · LEAD
                        </span>
                      </div>
                      <div className="mt-3 pt-2.5 border-t border-white/10 flex items-center justify-between text-[11px] text-white/60">
                        <span>{member.division}</span>
                        <span className="font-mono-tech text-[10px] text-white/45">
                          {member.location}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-white/15">
                {TEAM_MEMBERS.slice(2).map((member, offset) => {
                  const idx = offset + 2;
                  const isSelected = idx === activeTeamIdx;
                  return (
                    <button
                      key={member.id}
                      type="button"
                      onClick={() => setActiveTeamIdx(idx)}
                      className={`p-3.5 sm:p-5 text-left transition-colors cursor-pointer relative ${
                        isSelected
                          ? "bg-[#0F2557]/75"
                          : "hover:bg-white/[0.04]"
                      }`}
                    >
                      {isSelected && (
                        <span className="absolute top-0 left-0 right-0 h-[2px] bg-[#2563EB]" />
                      )}
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <TeamAvatar
                            initials={member.initials}
                            name={member.name}
                            photo={member.photo}
                            tone={member.tone}
                            size="sm"
                          />
                          <div>
                            <div className="font-display text-base font-semibold text-white">
                              {member.name}
                            </div>
                            <div className="text-xs text-[#60A5FA]">
                              {member.role}
                            </div>
                          </div>
                        </div>
                        <span className="font-mono-tech text-[10px] text-white/45 shrink-0">
                          /0{idx + 1}
                        </span>
                      </div>
                      <div className="mt-3 pt-2.5 border-t border-white/10 flex items-center justify-between text-[11px] text-white/60">
                        <span>{member.division}</span>
                        <span className="font-mono-tech text-[10px] text-white/45">
                          {member.location}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* ===================================================================
            SECTION 07: STUDIO NOTES (INSIGHTS — Real Media + Official Mark)
        =================================================================== */}
        <section
          id="insights"
          aria-labelledby="heading-insights"
          className="paper-surface text-[#0A1633] py-9 sm:py-18 border-b border-[#0A1633]/10"
        >
          <div className="max-w-[1354px] mx-auto px-5 sm:px-9">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-10">
              <div className="lg:col-span-7">
                <SectionIndex
                  num="07"
                  label="STUDIO NOTES &amp; ARCHITECTURE"
                />
                <h2
                  id="heading-insights"
                  className="font-display text-[clamp(2.4rem,6vw,76px)] font-semibold leading-[0.95] tracking-[-0.04em] text-[#0A1633]"
                >
                  Insights
                </h2>
              </div>
              <div className="lg:col-span-5 flex lg:justify-end">
                <p className="text-xs sm:text-sm text-[#525D73] max-w-[380px] lg:text-right">
                  Engineering and design notes from shipping Orbyn, SnowVayn,
                  and Qorvaynology.
                </p>
              </div>
            </div>

            <div className="divide-y divide-[#0A1633]/12 border-t border-b border-[#0A1633]/15">
              {INSIGHTS_LIST.map((article, idx) => (
                <article
                  key={article.id}
                  onClick={() => setActiveInsight(article)}
                  className="py-4 sm:py-6 grid grid-cols-1 lg:grid-cols-12 gap-3 sm:gap-5 items-center cursor-pointer group hover:bg-[#EFF4FF]/60 px-3 -mx-3 transition-colors"
                >
                  <div className="lg:col-span-2 flex lg:flex-col justify-between items-baseline gap-2">
                    <span className="font-mono-tech text-[10px] tracking-[0.15em] text-[#1E3A8A]">
                      /0{idx + 1} · {article.category.toUpperCase()}
                    </span>
                    <div className="flex items-baseline gap-1.5 mt-1">
                      <span className="font-display text-2xl font-semibold text-[#0A1633]">
                        {article.day}
                      </span>
                      <span className="font-mono-tech text-[10.5px] text-[#525D73]">
                        {article.month} {article.year} · {article.readTime}
                      </span>
                    </div>
                  </div>

                  <div className="lg:col-span-2 flex items-center">
                    <div
                      className={`relative w-24 h-16 sm:w-28 sm:h-18 rounded-xl overflow-hidden border border-[#0A1633]/12 shrink-0 ${
                        article.imageKind === "mark"
                          ? "bg-[#050B1C] p-3 flex items-center justify-center"
                          : "bg-[#040711]"
                      }`}
                    >
                      <Image
                        src={article.image}
                        alt={article.title}
                        width={112}
                        height={72}
                        sizes="112px"
                        className={
                          article.imageKind === "mark"
                            ? "w-full h-full object-contain"
                            : "w-full h-full object-cover object-top group-hover:scale-105 transition-transform"
                        }
                      />
                    </div>
                  </div>

                  <div className="lg:col-span-6">
                    <h3 className="font-display text-lg sm:text-xl font-semibold tracking-[-0.025em] text-[#0A1633] group-hover:text-[#1E3A8A] transition-colors">
                      {article.title}
                    </h3>
                    <p className="mt-1.5 text-xs sm:text-sm text-[#525D73] leading-relaxed">
                      {article.excerpt}
                    </p>
                  </div>

                  <div className="lg:col-span-2 flex lg:flex-col items-center lg:items-end justify-between gap-2">
                    <div className="text-xs font-medium text-[#0A1633]">
                      {article.author}
                    </div>
                    <div className="flex items-center gap-3">
                      <Link
                        href={`/insights/${article.id}`}
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-1 font-mono-tech text-[10px] tracking-[0.14em] text-[#525D73] hover:text-[#2563EB] transition-colors min-h-[36px]"
                      >
                        <span>ARTICLE</span>
                        <ArrowUpRight className="w-3 h-3" />
                      </Link>
                      <span className="inline-flex items-center gap-1 font-mono-tech text-[10px] tracking-[0.14em] text-[#1E3A8A] group-hover:translate-x-1 transition-transform">
                        <span>READ NOTE</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ===================================================================
            SECTION 08: FAQ ACCORDION (Only #01 Open Initially; All 6 In DOM)
        =================================================================== */}
        <section
          id="faq"
          aria-labelledby="heading-faq"
          className="paper-surface text-[#0A1633] py-9 sm:py-18"
        >
          <div className="max-w-[1354px] mx-auto px-5 sm:px-9">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-8 items-start">
              <div className="lg:col-span-4">
                <SectionIndex num="08" label="QUESTIONS &amp; TERMS" />
                <h2
                  id="heading-faq"
                  className="font-display text-[clamp(2.4rem,6vw,72px)] font-semibold leading-[0.95] tracking-[-0.04em] text-[#0A1633]"
                >
                  FAQ
                </h2>
                <p className="mt-3 text-xs sm:text-sm leading-[1.6] text-[#525D73]">
                  Answers on timelines, payment milestones, ownership, and
                  post-launch support. Have another question? Jump to the{" "}
                  <a
                    href="#contact"
                    className="text-[#1E3A8A] underline underline-offset-4 hover:text-[#2563EB]"
                  >
                    project brief below
                  </a>
                  .
                </p>
              </div>

              <div className="lg:col-span-8">
                <div className="flex items-center justify-between pb-3 text-[10px] font-mono-tech text-[#525D73]">
                  <span>{FAQ_ITEMS.length} QUESTIONS</span>
                  <button
                    type="button"
                    onClick={toggleAllFaqs}
                    className="text-[#1E3A8A] hover:text-[#2563EB] underline underline-offset-4 cursor-pointer"
                  >
                    {allFaqsOpen ? "COLLAPSE ALL" : "EXPAND ALL"}
                  </button>
                </div>

                <div className="divide-y divide-[#0A1633]/15 border-t border-b border-[#0A1633]/15">
                  {FAQ_ITEMS.map((faq, idx) => {
                    const isOpen = !!openFaqIds[faq.id];
                    const buttonId = `faq-trigger-${faq.id}`;
                    const panelId = `faq-panel-${faq.id}`;
                    return (
                      <div key={faq.id} className="py-3.5 sm:py-5">
                        <h3 className="m-0">
                          <button
                            ref={(el) => {
                              faqButtonRefs.current[idx] = el;
                            }}
                            id={buttonId}
                            type="button"
                            aria-expanded={isOpen}
                            aria-controls={panelId}
                            onClick={() => toggleFaq(faq.id)}
                            onKeyDown={(e) => handleFaqKeyDown(e, idx)}
                            className="w-full min-h-[44px] py-1 flex items-center justify-between gap-5 text-left cursor-pointer group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2"
                          >
                            <span className="flex items-baseline gap-3">
                              <span className="font-mono-tech text-[10px] text-[#1E3A8A]">
                                /0{idx + 1}
                              </span>
                              <span className="font-display text-base sm:text-lg font-semibold tracking-[-0.02em] text-[#0A1633] group-hover:text-[#2563EB] transition-colors">
                                {faq.question}
                              </span>
                            </span>
                            <span
                              aria-hidden="true"
                              className="text-[#0A1633] shrink-0"
                            >
                              {isOpen ? (
                                <Minus className="w-4 h-4 stroke-[2.2]" />
                              ) : (
                                <Plus className="w-4 h-4 stroke-[2.2]" />
                              )}
                            </span>
                          </button>
                        </h3>

                        <div
                          id={panelId}
                          role="region"
                          aria-labelledby={buttonId}
                          aria-hidden={!isOpen}
                          className={`grid transition-[grid-template-rows,opacity] duration-250 ease-out ${
                            isOpen
                              ? "grid-rows-[1fr] opacity-100"
                              : "grid-rows-[0fr] opacity-0"
                          }`}
                        >
                          <div className="overflow-hidden">
                            <p className="pt-2.5 pl-7 text-xs sm:text-sm leading-[1.65] text-[#525D73] max-w-[650px]">
                              {faq.answer}
                            </p>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* =====================================================================
          SECTION 09: FOOTER — Clean Dark Studio Surface + Full Brief Form
      ===================================================================== */}
      <footer
        id="contact"
        className="relative studio-dark-surface text-white pt-10 sm:pt-20 pb-8 sm:pb-10 border-t border-white/10 overflow-hidden"
      >
        <div aria-hidden="true" className="studio-grid-bg absolute inset-0 opacity-60 pointer-events-none" />

        <div className="relative z-10 max-w-[1354px] mx-auto px-5 sm:px-9">
          {/* Top Manifesto & Direct Booking */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 items-start pb-6 sm:pb-10 border-b border-white/12">
            <div className="lg:col-span-4 flex items-center gap-3">
              <ContinuumMark
                className="w-8 h-8"
                strokeColor="#FFFFFF"
                accentColor="#2563EB"
              />
              <div>
                <div className="font-mono-tech text-[10px] tracking-[0.16em] text-[#60A5FA]">
                  09 / START A PROJECT
                </div>
                <div className="text-xs text-white/65">
                  Qorvaynology® · Built by QORVAYN
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <p className="font-display text-lg sm:text-xl font-medium leading-[1.4] tracking-[-0.025em] text-white/95 max-w-[440px]">
                Qorvaynology designs brands and builds websites and web apps for
                businesses in Bangladesh and abroad.
              </p>

              <div className="mt-4 flex items-center gap-3">
                <TeamAvatar
                  initials="RZ"
                  name="Ryan Zannah"
                  photo="/team/ryan-zannah.jpg"
                  size="sm"
                />
                <div>
                  <div className="text-xs font-semibold text-white">
                    Ryan Zannah
                  </div>
                  <div className="text-[11px] text-white/55">
                    Founder &amp; CEO · QORVAYN
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-3 lg:text-right">
              <p className="text-xs font-medium leading-[1.6] text-white/80">
                Kushtia &amp; Dhaka, Bangladesh
                <br />
                Remote worldwide · QORVAYN
              </p>
              <a
                href="https://cal.com/qorvaynology"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3.5 min-h-[42px] inline-flex items-center gap-2 px-4 py-2.5 bg-[#2563EB] hover:bg-white text-white hover:text-[#0A1633] font-mono-tech text-[10px] tracking-[0.14em] transition-colors"
              >
                <span>BOOK ON CAL.COM</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Middle Contact Channels, Directory & Full Brief Form */}
          <div className="py-6 sm:py-10 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
            <div className="lg:col-span-5 space-y-5 sm:space-y-8">
              <div className="space-y-2">
                <div className="font-mono-tech text-[10px] tracking-[0.16em] text-white/50 mb-2">
                  DIRECT CHANNELS
                </div>
                <div className="text-sm font-medium text-white/85 whitespace-nowrap">
                  <a
                    href="https://wa.me/8801410831205"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#60A5FA] transition-colors"
                  >
                    +880 1410-831205 (WhatsApp / Call)
                  </a>
                </div>
                <div>
                  <a
                    href="mailto:qorvaynology@gmail.com"
                    className="font-display text-lg font-semibold tracking-[-0.025em] text-white hover:text-[#60A5FA] transition-colors"
                  >
                    qorvaynology@gmail.com
                  </a>
                </div>
                <div className="pt-1 flex flex-wrap gap-4">
                  <a
                    href="https://cal.com/qorvaynology"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#60A5FA] hover:underline"
                  >
                    <span>cal.com/qorvaynology</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                  <a
                    href="https://wa.me/8801410831205"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-white/75 hover:text-white hover:underline whitespace-nowrap"
                  >
                    <span>WhatsApp Studio</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-6 pt-5 border-t border-white/12">
                <div>
                  <div className="font-mono-tech text-[10px] tracking-[0.16em] text-white/50 mb-3">
                    DIRECTORY
                  </div>
                  <ul className="space-y-2 text-xs sm:text-sm font-semibold text-white">
                    {[
                      { label: "Overview", href: "#top" },
                      { label: "Studio", href: "#studio" },
                      { label: "Services", href: "#services" },
                      { label: "Projects", href: "#projects" },
                      { label: "Pricing", href: "#pricing" },
                      { label: "Insights", href: "#insights" },
                      { label: "FAQ", href: "#faq" },
                    ].map((link) => (
                      <li key={link.href}>
                        <a
                          href={link.href}
                          className="text-white/75 hover:text-[#60A5FA] transition-colors"
                        >
                          {link.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <div className="font-mono-tech text-[10px] tracking-[0.16em] text-white/50 mb-3">
                    PROFILES
                  </div>
                  <ul className="space-y-2 text-xs font-medium text-white/80">
                    {VERIFIED_SOCIALS.slice(0, 8).map((soc) => (
                      <li key={soc.label}>
                        <a
                          href={soc.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hover:text-[#60A5FA] transition-colors"
                        >
                          {soc.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 border border-white/15 bg-[#040711]/85 p-5 sm:p-7">
              <div className="font-mono-tech text-[10px] tracking-[0.16em] text-[#60A5FA] mb-1">
                START A PROJECT BRIEF
              </div>
              <p className="text-xs text-white/65 mb-4">
                Share your scope, budget, and timeline, or book a free 15–30 min
                discovery call directly.
              </p>
              <ProjectBriefForm
                idPrefix="footer-brief"
                compact
                showDirectButtons
              />
            </div>
          </div>

          {/* Unified Wordmark */}
          <div className="pt-6 pb-8 border-t border-white/12">
            <div className="font-display font-semibold text-white text-[clamp(2.2rem,7vw,92px)] leading-none tracking-[-0.04em] select-none">
              Qorvaynology
              <RegisteredMark className="text-[clamp(0.9rem,2vw,24px)] ml-1 text-[#60A5FA]" />
            </div>
          </div>

          {/* Bottom Attribution Bar */}
          <div className="pt-5 border-t border-white/15 grid grid-cols-2 lg:grid-cols-12 gap-5 text-[12px] text-white/55">
            <div className="lg:col-span-4">
              <div>© 2026</div>
              <div className="text-white font-medium mt-0.5">
                Qorvaynology Studio · Est. Nov 2026
              </div>
            </div>
            <div className="lg:col-span-2">
              <div className="text-white font-medium">Kushtia &amp; Dhaka</div>
              <div className="mt-0.5">Bangladesh</div>
            </div>
            <div className="lg:col-span-2">
              <div>Delivery Standard</div>
              <div className="text-white font-medium mt-0.5">
                30-Day Post-Launch Support
              </div>
            </div>
            <div className="lg:col-span-4">
              <div>Parent Company</div>
              <div className="text-white font-medium mt-0.5">
                <a
                  href="https://www.qorvayn.tech"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#60A5FA] underline underline-offset-4 decoration-white/25 transition-colors"
                >
                  QORVAYN (qorvayn.tech)
                </a>{" "}
                · Founded 10 March 2026
              </div>
            </div>
          </div>
        </div>
      </footer>

      {/* =====================================================================
          DRAWERS & MODALS
      ===================================================================== */}
      <CaseStudyDrawer
        project={activeCaseStudy}
        onClose={() => setActiveCaseStudy(null)}
        onOpenContact={(subject) => openContactWith(subject)}
      />

      <InsightModal
        article={activeInsight}
        onClose={() => setActiveInsight(null)}
        onOpenContact={(subject) => openContactWith(subject)}
      />

      <ContactModal
        isOpen={contactOpen}
        initialSubject={contactSubject}
        onClose={() => setContactOpen(false)}
      />
    </div>
  );
}
