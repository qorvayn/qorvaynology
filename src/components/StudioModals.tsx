"use client";

import React, { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowUpRight, X } from "lucide-react";
import { InsightArticle } from "@/data/studioData";
import { ContinuumMark } from "./ContinuumMark";
import { ProjectBriefForm } from "./ProjectBriefForm";

export function InsightModal({
  article,
  onClose,
  onOpenContact,
}: {
  article: InsightArticle | null;
  onClose: () => void;
  onOpenContact: (subject?: string) => void;
}) {
  useEffect(() => {
    if (!article) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [article, onClose]);

  return (
    <AnimatePresence>
      {article && (
        <motion.div
          key="insight-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={article.title}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-50 flex justify-end bg-black/75 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            key={article.id}
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 300, damping: 34, mass: 0.9 }}
            className="relative w-full max-w-3xl h-full overflow-y-auto paper-surface text-[#0B1020] shadow-2xl border-l border-black/15 px-6 sm:px-12 py-8 md:py-12"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-6 border-b border-black/12">
              <button
                onClick={onClose}
                className="inline-flex items-center gap-2 text-xs font-medium text-[#0B1020] hover:text-[#2E6BFF] transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>All Insights</span>
              </button>
              <div className="flex items-center gap-3">
                <Link
                  href={`/insights/${article.id}`}
                  className="inline-flex items-center gap-1.5 text-xs font-mono-tech text-[#1E3A8A] hover:text-[#2563EB] transition-colors"
                >
                  <span>Full Article</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
                <button
                  onClick={onClose}
                  aria-label="Close insight"
                  className="w-8 h-8 rounded-full border border-black/15 flex items-center justify-center hover:bg-black hover:text-white transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.45 }}
              className="mt-8"
            >
              <div className="flex items-center gap-3 font-mono-tech text-[11px] text-black/55">
                <span>
                  {article.day} {article.month} {article.year}
                </span>
                <span>·</span>
                <span>{article.category}</span>
                <span>·</span>
                <span>{article.readTime}</span>
              </div>

              <h2 className="mt-3 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#0B1020] leading-tight">
                {article.title}
              </h2>

              <div className="mt-4 flex items-center gap-3 text-xs text-black/65 pb-6 border-b border-black/10">
                <span className="font-medium text-[#0B1020]">{article.author}</span>
                <span>{article.authorRole} · Qorvaynology</span>
              </div>

              {article.id === "continuum-identity-system" && (
                <div className="mt-7 border border-black/12 bg-white p-5 sm:p-6 space-y-5">
                  <div className="font-mono-tech text-[10px] text-[#2563EB]">
                    BRAND SPECIMEN · SCALE &amp; SURFACE POLARITY
                  </div>

                  {/* Polarity & Scale Cards: 16px Favicon vs 64px Display */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="p-4 bg-[#040711] text-white border border-black/15 flex items-center justify-between gap-4">
                      <div>
                        <div className="font-mono-tech text-[9.5px] text-[#93C5FD]">
                          DARK POLARITY · #040711
                        </div>
                        <div className="mt-3 flex items-end gap-5">
                          <div className="flex flex-col items-center gap-1.5">
                            <Image
                              src="/brand/qorvaynology-mark-dark-bg.svg"
                              alt="Qorvaynology Continuum monogram at 16px favicon scale on dark navy"
                              width={16}
                              height={16}
                              className="w-4 h-4 object-contain"
                            />
                            <span className="font-mono-tech text-[9px] text-white/60">
                              16px
                            </span>
                          </div>
                          <div className="flex flex-col items-center gap-1.5">
                            <Image
                              src="/brand/qorvaynology-mark-dark-bg.svg"
                              alt="Qorvaynology Continuum monogram at 64px display scale on dark navy"
                              width={64}
                              height={64}
                              className="w-16 h-16 object-contain"
                            />
                            <span className="font-mono-tech text-[9px] text-white/60">
                              64px
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="p-4 bg-[#FFFFFF] text-[#0B1020] border border-black/15 flex items-center justify-between gap-4">
                      <div>
                        <div className="font-mono-tech text-[9.5px] text-[#1E3A8A]">
                          LIGHT POLARITY · #FFFFFF
                        </div>
                        <div className="mt-3 flex items-end gap-5">
                          <div className="flex flex-col items-center gap-1.5">
                            <Image
                              src="/brand/qorvaynology-mark-light-bg.svg"
                              alt="Qorvaynology Continuum monogram at 16px favicon scale on white"
                              width={16}
                              height={16}
                              className="w-4 h-4 object-contain"
                            />
                            <span className="font-mono-tech text-[9px] text-black/55">
                              16px
                            </span>
                          </div>
                          <div className="flex flex-col items-center gap-1.5">
                            <Image
                              src="/brand/qorvaynology-mark-light-bg.svg"
                              alt="Qorvaynology Continuum monogram at 64px display scale on white"
                              width={64}
                              height={64}
                              className="w-16 h-16 object-contain"
                            />
                            <span className="font-mono-tech text-[9px] text-black/55">
                              64px
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Live Colour Swatch Chips */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                    {[
                      { name: "Deep Navy", hex: "#040711" },
                      { name: "Studio Slate", hex: "#0B1020" },
                      { name: "Crisp White", hex: "#FFFFFF" },
                      { name: "Electric Accent", hex: "#2563EB" },
                    ].map((sw) => (
                      <div
                        key={sw.hex}
                        className="p-2.5 border border-black/12 bg-[#F8FAFF] flex items-center gap-2.5"
                      >
                        <span
                          aria-hidden="true"
                          className="w-6 h-6 rounded border border-black/15 shrink-0"
                          style={{ backgroundColor: sw.hex }}
                        />
                        <div className="min-w-0">
                          <div className="text-[11px] font-semibold text-[#0B1020] truncate">
                            {sw.name}
                          </div>
                          <div className="font-mono-tech text-[9.5px] text-black/55">
                            {sw.hex}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="mt-8 space-y-5 text-sm sm:text-base text-black/80 leading-relaxed">
                {article.body.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>

              <div className="mt-10 p-6 bg-black/[0.035] border border-black/12">
                <div className="font-mono-tech text-[11px] text-[#2E6BFF] mb-3">
                  KEY STUDIO TAKEAWAYS
                </div>
                <ul className="space-y-2.5">
                  {article.keyTakeaways.map((point, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-xs sm:text-sm text-black/80"
                    >
                      <span className="font-mono-tech text-[11px] text-black/45 mt-0.5">
                        0{idx + 1}
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-10 pt-6 border-t border-black/12 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <div className="font-display text-base font-semibold text-[#0B1020]">
                    Building a brand, website, or web app?
                  </div>
                  <div className="text-xs text-black/60">
                    Start with a free 15–30 minute discovery call with Ryan Zannah.
                  </div>
                </div>
                <button
                  onClick={() => {
                    onClose();
                    onOpenContact(`Discovery Call: Read "${article.title}"`);
                  }}
                  className="inline-flex items-center gap-2.5 bg-[#0B1020] text-white px-5 py-2.5 rounded-full text-xs font-medium hover:bg-[#1E293B] transition-colors cursor-pointer"
                >
                  <span>Start a Project</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-[#2E6BFF]" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function ContactModal({
  isOpen,
  initialSubject = "",
  onClose,
}: {
  isOpen: boolean;
  initialSubject?: string;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="contact-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="contact-modal-heading"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
          onClick={onClose}
        >
          <motion.div
            key="contact-dialog"
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ type: "spring", stiffness: 320, damping: 30 }}
            className="relative w-full max-w-2xl studio-dark-surface text-white border border-white/15 shadow-2xl max-h-[90vh] flex flex-col overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="shrink-0 flex items-center justify-between gap-3 px-5 sm:px-8 py-4 border-b border-white/12 bg-[#040711]/90">
              <div className="flex items-center gap-2.5 min-w-0">
                <ContinuumMark className="w-6 h-6 shrink-0" strokeColor="#FFFFFF" accentColor="#2563EB" />
                <span className="font-mono-tech text-[10.5px] sm:text-[11px] text-white/80 whitespace-nowrap truncate">
                  START A PROJECT
                  <span className="hidden sm:inline"> · QORVAYNOLOGY STUDIO</span>
                </span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close contact dialog"
                className="w-8 h-8 shrink-0 rounded-full border border-white/15 flex items-center justify-center hover:bg-white hover:text-black transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-5 sm:px-8 pt-5 pb-0">
              <h3
                id="contact-modal-heading"
                className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-white"
              >
                Tell us what you&apos;re building.
              </h3>
              <p className="mt-1 mb-4 text-xs sm:text-sm text-white/65">
                Start with a free 15–30 minute discovery call and a written 3-tier proposal within 24 hours.
              </p>

              <ProjectBriefForm
                idPrefix="modal-brief"
                initialSubject={initialSubject}
                showDirectButtons
                stickyFooter
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
