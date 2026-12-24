import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Calendar } from "lucide-react";
import { ContinuumMark } from "@/components/ContinuumMark";

export default function NotFound() {
  return (
    <main className="min-h-screen studio-dark-surface text-white flex flex-col justify-between px-5 sm:px-9 py-10">
      <div className="max-w-[960px] w-full mx-auto flex items-center justify-between border-b border-white/15 pb-5">
        <Link
          href="/"
          className="inline-flex items-center gap-2.5 text-white hover:text-[#60A5FA] transition-colors"
        >
          <ContinuumMark
            className="w-7 h-7"
            strokeColor="#FFFFFF"
            accentColor="#2563EB"
          />
          <span className="font-display text-base font-semibold tracking-tight">
            Qorvaynology<sup className="text-[10px] ml-0.5">®</sup>
          </span>
        </Link>
        <span className="font-mono-tech text-[10px] text-white/55">
          HTTP 404 · PAGE NOT FOUND
        </span>
      </div>

      <div className="max-w-[960px] w-full mx-auto my-auto py-16">
        <p className="font-mono-tech text-[11px] tracking-[0.16em] text-[#60A5FA]">
          ERROR 404 · MISSING ROUTE
        </p>
        <h1 className="mt-3 font-display text-4xl sm:text-6xl font-semibold tracking-tight text-white max-w-[16ch] leading-[1.05]">
          This page does not exist on Qorvaynology.
        </h1>
        <p className="mt-4 text-sm sm:text-base text-white/70 max-w-xl leading-relaxed">
          The URL you followed may have moved or been mistyped. Return to the
          studio homepage to inspect our services, shipped QORVAYN projects, and
          transparent USD/BDT scope calculator.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 bg-[#2563EB] hover:bg-white text-white hover:text-[#040711] px-5 py-3 min-h-[44px] font-mono-tech text-[11px] tracking-[0.14em] font-semibold transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>BACK TO HOMEPAGE</span>
          </Link>
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 border border-white/25 hover:border-white text-white px-5 py-3 min-h-[44px] font-mono-tech text-[11px] tracking-[0.14em] transition-colors"
          >
            <span>VIEW SELECTED WORK</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
          <a
            href="https://cal.com/qorvaynology"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border border-white/15 hover:border-[#60A5FA] text-white/85 hover:text-white px-5 py-3 min-h-[44px] font-mono-tech text-[11px] tracking-[0.14em] transition-colors"
          >
            <Calendar className="w-4 h-4 text-[#60A5FA]" />
            <span>BOOK DISCOVERY CALL</span>
          </a>
        </div>
      </div>

      <div className="max-w-[960px] w-full mx-auto pt-5 border-t border-white/15 flex flex-wrap items-center justify-between gap-3 font-mono-tech text-[10px] text-white/45">
        <span>QORVAYNOLOGY® · EST. NOV 2026</span>
        <span>KUSHTIA &amp; DHAKA, BANGLADESH · WORKING WORLDWIDE</span>
      </div>
    </main>
  );
}
