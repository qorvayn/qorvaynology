"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

interface MediaConfig {
  video?: string;
  poster?: string;
  altVideo?: string;
  altPoster?: string;
  pill: string;
  title: string;
  caption: string;
  liveUrl?: string;
  liveLabel?: string;
}

const MEDIA_MAP: Record<string, MediaConfig> = {
  orbyn: {
    video: "/media/orbyn-demo.mp4",
    poster: "/media/orbyn-poster.jpg",
    pill: "ORBYN · LIVE BETA",
    title: "Orbyn",
    caption: "24h timezone dial, two skies & realtime couples app (Next.js 15)",
    liveUrl: "https://orbyn-drab.vercel.app",
    liveLabel: "orbyn-drab.vercel.app",
  },
  "qorvayn-ecosystem": {
    video: "/media/qorvayn-demo.mp4",
    poster: "/media/qorvayn-poster.jpg",
    pill: "QORVAYN · ECOSYSTEM",
    title: "QORVAYN",
    caption: "5-product venture grid: RYNEKA, eSkypixx, GoalWear, Orbyn, SnowVayn",
    liveUrl: "https://www.qorvayn.tech",
    liveLabel: "qorvayn.tech",
  },
  "snowvayn-sunvayn": {
    video: "/media/snowvayn-winter.mp4",
    poster: "/media/snowvayn-winter-poster.jpg",
    altVideo: "/media/snowvayn-pdp.mp4",
    altPoster: "/media/snowvayn-pdp-poster.jpg",
    pill: "SNOWVAYN · LIVE STORE",
    title: "SnowVayn / SunVayn",
    caption: "Dark winter storefront & light ice-white product showcase",
    liveUrl: "https://snowvayn.shop",
    liveLabel: "snowvayn.shop",
  },
  "qorvaynology-continuum": {
    pill: "CONTINUUM · BRAND SYSTEM",
    title: "Continuum Identity",
    caption: "Unbroken q -> y monogram & 27-file studio identity pack",
    liveUrl: "https://www.qorvaynology.com",
    liveLabel: "qorvaynology.com",
  },
  "aether-clinic-concept": {
    pill: "CONCEPT · HEALTHCARE UX",
    title: "Aether Diagnostics (Concept)",
    caption: "3-step specialist discovery & mobile booking flow",
  },
};

export function ProjectArtwork({
  projectId,
  variant = "hero",
  inDrawer = false,
}: {
  projectId: string;
  variant?: "hero" | "detailA" | "detailB";
  inDrawer?: boolean;
}) {
  const [viewMode, setViewMode] = useState<"winter" | "light">("winter");
  const config = MEDIA_MAP[projectId] || MEDIA_MAP.orbyn;

  if (variant === "detailA") {
    return (
      <div className="relative w-full h-full min-h-[210px] bg-[#070B16] text-white p-6 flex flex-col justify-between overflow-hidden rounded-[8px] border border-[#0B1020]/15">
        <div className="studio-grid-bg absolute inset-0 opacity-60" />
        <div className="relative z-10 flex items-center justify-between text-[11px] font-mono-tech text-white/70">
          <span>SYSTEM ARCHITECTURE</span>
          <span className="text-[#60A5FA]">PRODUCTION SPEC</span>
        </div>
        <div className="relative z-10 my-auto py-4">
          <p className="text-xs uppercase tracking-widest text-white/55 mb-1.5">
            Engineering Stack
          </p>
          <p className="font-display text-lg md:text-xl font-semibold text-white leading-snug">
            {projectId === "orbyn"
              ? "Orbyn: Next.js 15 App Router, React 19 & Supabase Realtime"
              : "Studio Standard: Next.js 16 App Router, React 19 & TypeScript"}
          </p>
          <p className="text-xs text-white/75 mt-2 leading-relaxed">
            Built cleanly without page builders, with fast route transitions and full source-code ownership at handover.
          </p>
        </div>
        <div className="relative z-10 flex items-center justify-between text-[10px] font-mono-tech text-white/50 border-t border-white/15 pt-3">
          <span>QORVAYNOLOGY POD</span>
          <span>VERCEL EDGE</span>
        </div>
      </div>
    );
  }

  if (variant === "detailB") {
    return (
      <div className="relative w-full h-full min-h-[210px] bg-[#0B1020] text-white p-6 flex flex-col justify-between overflow-hidden rounded-[8px] border border-[#0B1020]/15">
        <div className="relative z-10 flex items-center justify-between text-[11px] font-mono-tech text-white/70">
          <span>DESIGN &amp; HANDOVER</span>
          <span className="text-[#60A5FA]">30-DAY SUPPORT</span>
        </div>
        <div className="relative z-10 my-auto py-4 grid grid-cols-2 gap-3">
          <div className="p-3.5 bg-white/[0.06] border border-white/15 rounded-[6px]">
            <div className="text-[10px] font-mono-tech text-[#60A5FA]">DESIGN TOKENS</div>
            <div className="text-xs font-medium text-white mt-1">
              Deep Navy &amp; Crisp White Surface Polarity
            </div>
          </div>
          <div className="p-3.5 bg-white/[0.06] border border-white/15 rounded-[6px]">
            <div className="text-[10px] font-mono-tech text-[#60A5FA]">LAUNCH SLA</div>
            <div className="text-xs font-medium text-white mt-1">
              Pre-Launch Checklist + 30 Days Included Care
            </div>
          </div>
        </div>
        <div className="relative z-10 flex items-center justify-between text-[10px] font-mono-tech text-white/50 border-t border-white/15 pt-3">
          <span>KUSHTIA &amp; DHAKA, BD</span>
          <span>CONTINUUM STANDARD</span>
        </div>
      </div>
    );
  }

  const isDualSnowVayn = projectId === "snowvayn-sunvayn" && Boolean(config.altVideo);
  const activeVideoSrc =
    isDualSnowVayn && viewMode === "light" ? config.altVideo : config.video;
  const activePosterSrc =
    isDualSnowVayn && viewMode === "light" ? config.altPoster : config.poster;

  return (
    <div className="w-full space-y-2.5">
      {/* Clean segmented control bar ABOVE the video frame for SnowVayn / SunVayn */}
      {isDualSnowVayn && (
        <div
          onClick={(e) => e.stopPropagation()}
          className={`flex flex-wrap items-center justify-between gap-2 px-3 py-2 border ${
            inDrawer
              ? "bg-[#0B1020] border-black/15 text-white"
              : "bg-[#040711] border-white/12 text-white"
          }`}
        >
          <span className="font-mono-tech text-[10px] text-white/65">
            STOREFRONT VIEW MODE
          </span>
          <div
            role="group"
            aria-label="SnowVayn storefront view switcher"
            className="inline-flex border border-white/15 bg-[#081024] p-0.5"
          >
            <button
              type="button"
              onClick={() => setViewMode("winter")}
              aria-pressed={viewMode === "winter"}
              className={`px-2.5 py-1 font-mono-tech text-[10px] whitespace-nowrap transition-colors cursor-pointer ${
                viewMode === "winter"
                  ? "bg-[#2563EB] text-white font-semibold"
                  : "text-white/70 hover:text-white"
              }`}
            >
              Winter Dark
            </button>
            <button
              type="button"
              onClick={() => setViewMode("light")}
              aria-pressed={viewMode === "light"}
              style={viewMode === "light" ? { color: "#040711" } : undefined}
              className={`px-2.5 py-1 font-mono-tech text-[10px] whitespace-nowrap transition-colors cursor-pointer ${
                viewMode === "light"
                  ? "bg-[#F1F5F9] text-slate-950 font-semibold"
                  : "text-white/75 hover:text-white"
              }`}
            >
              Light Product View
            </button>
          </div>
        </div>
      )}

      {/* Main Media Frame */}
      <div
        className={`relative w-full ${
          inDrawer
            ? "aspect-[16/10] sm:aspect-video"
            : "h-[240px] sm:h-[420px] lg:h-[520px]"
        } rounded-[8px] overflow-hidden bg-[#040711] text-white select-none group border border-white/10`}
      >
        {activeVideoSrc ? (
          <video
            key={activeVideoSrc}
            src={activeVideoSrc}
            poster={activePosterSrc}
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
            className="w-full h-full object-cover object-top"
          />
        ) : projectId === "qorvaynology-continuum" ? (
          <div className="w-full h-full studio-dark-surface studio-grid-bg flex items-center justify-center p-6">
            <div className="flex items-center gap-5 sm:gap-7">
              <div className="w-20 h-20 sm:w-28 sm:h-28 rounded-2xl bg-[#0B1020] border border-white/15 flex items-center justify-center p-4 shadow-xl shrink-0">
                <Image
                  src="/brand/qorvaynology-mark-dark-bg.svg"
                  alt="Qorvaynology Continuum monogram"
                  width={80}
                  height={80}
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="text-left">
                <div className="font-mono-tech text-[10px] text-[#60A5FA]">
                  CONCEPT 02 · UNBROKEN LINE (q → y)
                </div>
                <div className="font-display text-2xl sm:text-5xl font-semibold tracking-tight mt-1">
                  qorvaynolog<span className="text-[#60A5FA]">y</span>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="w-full h-full studio-dark-surface studio-grid-bg flex items-center justify-center p-5 sm:p-8">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-3 max-w-2xl w-full">
              {[
                { s: "01", t: "Department", d: "Specialty Finder" },
                { s: "02", t: "Live Schedule", d: "Instant Slots" },
                { s: "03", t: "WhatsApp / SMS", d: "Zero Call Queue" },
              ].map((card) => (
                <div
                  key={card.s}
                  className="p-3 sm:p-4 bg-[#0B1020]/95 border border-white/15 rounded-lg flex sm:block items-center justify-between gap-3"
                >
                  <div className="font-mono-tech text-[10px] text-[#60A5FA]">
                    STEP {card.s}
                  </div>
                  <div className="font-display text-xs sm:text-base font-semibold sm:mt-1">
                    {card.t}
                  </div>
                  <div className="text-[11px] text-white/60 sm:mt-0.5">
                    {card.d}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Outside drawer only: 1 subtle top-left tag + clean bottom bar */}
        {!inDrawer && (
          <>
            <div className="pointer-events-none absolute top-3 left-3 sm:top-5 sm:left-5 z-10">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#040711]/85 backdrop-blur-md border border-white/15 text-[10px] font-mono-tech text-white/90">
                <span className="w-1.5 h-1.5 rounded-full bg-[#2563EB]" />
                <span>{config.pill}</span>
              </span>
            </div>

            <div className="absolute bottom-0 left-0 right-0 z-10 px-4 py-3 sm:px-6 sm:py-3.5 bg-[#040711]/90 backdrop-blur-sm border-t border-white/10 flex items-center justify-between gap-3">
              <div className="min-w-0">
                <div className="font-display text-sm sm:text-xl font-semibold tracking-[-0.025em] text-white truncate">
                  {config.title}
                </div>
                <div className="hidden sm:block text-xs text-white/70 truncate">
                  {config.caption}
                </div>
              </div>
              <div className="shrink-0 flex items-center gap-3">
                {config.liveUrl && config.liveLabel && (
                  <a
                    href={config.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="hidden md:inline-flex items-center gap-1 font-mono-tech text-[10px] text-[#93C5FD] hover:text-white underline underline-offset-4"
                  >
                    <span>{config.liveLabel}</span>
                    <ArrowUpRight className="w-3 h-3" />
                  </a>
                )}
                <span className="font-mono-tech text-[10px] sm:text-[11px] text-white group-hover:text-[#60A5FA] transition-colors whitespace-nowrap">
                  <span className="hidden sm:inline">View </span>case study →
                </span>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
