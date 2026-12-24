"use client";

import React, { useEffect, useState } from "react";
import {
  AlertCircle,
  ArrowUpRight,
  Calendar,
  Check,
  Loader2,
  Mail,
  Phone,
} from "lucide-react";

export const PROJECT_TYPE_OPTIONS = [
  "Launch Website ($800 – $2,500 / ৳35,000 – ৳1,00,000)",
  "Brand + Website Bundle ($1,200 – $3,500 / ৳60,000 – ৳1,80,000)",
  "Web App / MVP ($3,000 – $12,000+ / ৳1,20,000 – ৳4,80,000+)",
  "E-Commerce Store ($1,000 – $4,000 / ৳40,000 – ৳1,20,000)",
  "Brand Identity System ($400 – $1,200 / ৳25,000 – ৳60,000)",
  "UI/UX & Product Design ($500 – $2,500 / ৳20,000 – ৳1,00,000)",
  "AI Workflow Automation ($500 – $3,000 / ৳20,000 – ৳1,20,000)",
  "Care Plan ($100/mo / ৳3,000/mo)",
  "Growth Retainer ($500 – $2,000/mo / ৳20,000 – ৳60,000/mo)",
];

export const BUDGET_OPTIONS = [
  "$400 – $1,200 (৳25,000 – ৳60,000)",
  "$800 – $2,500 (৳35,000 – ৳1,00,000)",
  "$1,000 – $4,000 (৳40,000 – ৳1,20,000)",
  "$3,000 – $6,000 (৳1,20,000 – ৳2,40,000)",
  "$6,000 – $12,000+ (৳2,40,000 – ৳4,80,000+)",
  "Monthly Care / Retainer ($100 – $2,000/mo)",
];

export const TIMELINE_OPTIONS = [
  "ASAP (1–2 weeks)",
  "Standard (2–4 weeks)",
  "Product Sprint (1–2 months)",
  "Full MVP (2–3+ months)",
  "Flexible / Exploring scope",
];

function matchInitialProjectType(subject: string): string {
  const lower = subject.toLowerCase();
  if (lower.includes("web app") || lower.includes("mvp")) {
    return PROJECT_TYPE_OPTIONS[2];
  }
  if (lower.includes("bundle") || lower.includes("brand + website")) {
    return PROJECT_TYPE_OPTIONS[1];
  }
  if (lower.includes("e-commerce") || lower.includes("ecommerce")) {
    return PROJECT_TYPE_OPTIONS[3];
  }
  if (lower.includes("brand identity")) {
    return PROJECT_TYPE_OPTIONS[4];
  }
  if (lower.includes("ui/ux")) {
    return PROJECT_TYPE_OPTIONS[5];
  }
  if (lower.includes("ai")) {
    return PROJECT_TYPE_OPTIONS[6];
  }
  if (lower.includes("care plan")) {
    return PROJECT_TYPE_OPTIONS[7];
  }
  if (lower.includes("retainer")) {
    return PROJECT_TYPE_OPTIONS[8];
  }
  return PROJECT_TYPE_OPTIONS[0];
}

export function ProjectBriefForm({
  idPrefix = "brief",
  initialSubject = "",
  compact = false,
  showDirectButtons = true,
  stickyFooter = false,
}: {
  idPrefix?: string;
  initialSubject?: string;
  compact?: boolean;
  showDirectButtons?: boolean;
  stickyFooter?: boolean;
}) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [company, setCompany] = useState("");
  const [projectType, setProjectType] = useState(
    matchInitialProjectType(initialSubject)
  );
  const [budget, setBudget] = useState(BUDGET_OPTIONS[1]);
  const [timeline, setTimeline] = useState(TIMELINE_OPTIONS[1]);
  const [message, setMessage] = useState(initialSubject ? `${initialSubject}\n\n` : "");
  const [website, setWebsite] = useState(""); // Honeypot field

  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (initialSubject) {
      setProjectType(matchInitialProjectType(initialSubject));
      setMessage((prev) =>
        prev.trim().length === 0 ? `${initialSubject}\n\n` : prev
      );
    }
  }, [initialSubject]);

  const validateClient = (): Record<string, string> => {
    const errors: Record<string, string> = {};
    if (name.trim().length < 2) {
      errors.name = "Please enter your name.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
      errors.email = "Please enter a valid email address.";
    }
    if (!projectType) {
      errors.projectType = "Please choose a project type.";
    }
    if (!budget) {
      errors.budget = "Please select a budget range.";
    }
    if (!timeline) {
      errors.timeline = "Please choose a timeline.";
    }
    if (message.trim().length < 10) {
      errors.message = "Please add at least 10 characters about your project.";
    }
    return errors;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const clientErrors = validateClient();
    if (Object.keys(clientErrors).length > 0) {
      setFieldErrors(clientErrors);
      setStatus("error");
      setFeedback("Please fix the highlighted fields before submitting.");
      return;
    }

    setFieldErrors({});
    setStatus("submitting");
    setFeedback("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          whatsapp: whatsapp.trim(),
          company: company.trim(),
          projectType,
          budget,
          timeline,
          message: message.trim(),
          website,
        }),
      });

      const data = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        message?: string;
        error?: string;
        fieldErrors?: Record<string, string>;
      };

      if (!res.ok || !data.ok) {
        if (data.fieldErrors) setFieldErrors(data.fieldErrors);
        setStatus("error");
        setFeedback(
          data.error ||
            "Could not send your brief right now. Please try again or reach us via Cal.com / WhatsApp."
        );
        return;
      }

      setStatus("success");
      setFeedback(
        data.message ||
          "Project brief received. Ryan will review your scope and reply within 24 hours."
      );
    } catch {
      setStatus("error");
      setFeedback(
        "Network error while sending your brief. Please retry or reach us on Cal.com or WhatsApp."
      );
    }
  };

  const resetForm = () => {
    setName("");
    setEmail("");
    setWhatsapp("");
    setCompany("");
    setMessage("");
    setWebsite("");
    setFieldErrors({});
    setFeedback("");
    setStatus("idle");
  };

  const mailtoFallbackHref = `mailto:qorvaynology@gmail.com?subject=${encodeURIComponent(
    `Qorvaynology Project Brief: ${projectType} (${name || "Inquiry"})`
  )}&body=${encodeURIComponent(
    `Name: ${name}\nEmail: ${email}\nWhatsApp: ${whatsapp || "N/A"}\nCompany: ${company || "N/A"}\nProject Type: ${projectType}\nBudget: ${budget}\nTimeline: ${timeline}\n\nDetails:\n${message}`
  )}`;

  const inputBase =
    "w-full bg-white/[0.04] border border-white/15 px-3.5 py-2.5 text-xs text-white placeholder:text-white/35 focus:outline-none focus:border-[#2E6BFF] transition-colors";
  const selectBase =
    "w-full bg-[#070E21] border border-white/15 px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-[#2E6BFF] transition-colors";

  return (
    <div>
      {showDirectButtons && (
        <div className="flex flex-wrap gap-2.5 mb-5">
          <a
            href="https://cal.com/qorvaynology"
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 min-w-[200px] flex items-center justify-between gap-2 px-3 py-2.5 bg-[#2563EB]/15 border border-[#2563EB]/45 hover:bg-[#2563EB]/25 transition-colors text-xs"
          >
            <span className="flex items-center gap-2 font-medium text-[#60A5FA] whitespace-nowrap">
              <Calendar className="w-3.5 h-3.5 shrink-0" />
              <span>Book on Cal.com</span>
            </span>
            <ArrowUpRight className="w-3.5 h-3.5 text-[#60A5FA] shrink-0" />
          </a>
          <a
            href="https://wa.me/8801410831205"
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 min-w-[235px] flex items-center justify-between gap-2 px-3 py-2.5 bg-white/[0.04] border border-white/15 hover:border-white/35 transition-colors text-xs"
          >
            <span className="flex items-center gap-2 text-white/90 whitespace-nowrap">
              <Phone className="w-3.5 h-3.5 text-[#60A5FA] shrink-0" />
              <span className="whitespace-nowrap">WhatsApp (+880 1410-831205)</span>
            </span>
            <ArrowUpRight className="w-3.5 h-3.5 text-white/50 shrink-0" />
          </a>
          {!compact && (
            <a
              href="mailto:qorvaynology@gmail.com"
              className="flex-1 min-w-[215px] flex items-center justify-between gap-2 px-3 py-2.5 bg-white/[0.04] border border-white/15 hover:border-white/35 transition-colors text-xs"
            >
              <span className="flex items-center gap-2 text-white/90 min-w-0">
                <Mail className="w-3.5 h-3.5 text-white/55 shrink-0" />
                <span className="truncate">qorvaynology@gmail.com</span>
              </span>
            </a>
          )}
        </div>
      )}

      {status === "success" ? (
        <div
          role="status"
          aria-live="polite"
          className="p-6 bg-emerald-500/10 border border-emerald-400/35 text-left"
        >
          <div className="flex items-start gap-3">
            <div className="w-9 h-9 rounded-full bg-emerald-400/20 text-emerald-300 flex items-center justify-center shrink-0">
              <Check className="w-4 h-4" />
            </div>
            <div>
              <div className="font-display text-base sm:text-lg font-semibold text-white">
                Project brief sent
              </div>
              <p className="text-xs text-white/80 mt-1 leading-relaxed">
                {feedback}
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-3">
                <a
                  href="https://cal.com/qorvaynology"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#2E6BFF] text-white font-mono-tech text-[10px] tracking-[0.14em] hover:bg-white hover:text-[#070B16] transition-colors"
                >
                  <span>BOOK DISCOVERY CALL</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
                <button
                  type="button"
                  onClick={resetForm}
                  className="text-xs font-mono-tech text-white/65 hover:text-white underline cursor-pointer"
                >
                  Send another brief
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="space-y-3.5">
          {/* Honeypot field — hidden from humans, catches automated spam bots */}
          <div
            aria-hidden="true"
            className="absolute -left-[9999px] w-px h-px overflow-hidden opacity-0 pointer-events-none"
          >
            <label htmlFor={`${idPrefix}-website`}>Website</label>
            <input
              id={`${idPrefix}-website`}
              name="website"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={website}
              onChange={(e) => setWebsite(e.target.value)}
            />
          </div>

          {/* Row 1: Name + Work Email */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label
                htmlFor={`${idPrefix}-name`}
                className="block font-mono-tech text-[10px] text-white/60 mb-1.5"
              >
                YOUR NAME *
              </label>
              <input
                id={`${idPrefix}-name`}
                name="name"
                type="text"
                autoComplete="name"
                maxLength={120}
                required
                aria-invalid={Boolean(fieldErrors.name)}
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your full name"
                className={`${inputBase} ${
                  fieldErrors.name ? "border-rose-400/80" : ""
                }`}
              />
              {fieldErrors.name && (
                <p className="mt-1 text-[11px] text-rose-300">{fieldErrors.name}</p>
              )}
            </div>

            <div>
              <label
                htmlFor={`${idPrefix}-email`}
                className="block font-mono-tech text-[10px] text-white/60 mb-1.5"
              >
                EMAIL *
              </label>
              <input
                id={`${idPrefix}-email`}
                name="email"
                type="email"
                autoComplete="email"
                maxLength={160}
                required
                aria-invalid={Boolean(fieldErrors.email)}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
                className={`${inputBase} ${
                  fieldErrors.email ? "border-rose-400/80" : ""
                }`}
              />
              {fieldErrors.email && (
                <p className="mt-1 text-[11px] text-rose-300">{fieldErrors.email}</p>
              )}
            </div>
          </div>

          {/* Row 2: WhatsApp + Company */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label
                htmlFor={`${idPrefix}-whatsapp`}
                className="block font-mono-tech text-[10px] text-white/60 mb-1.5"
              >
                WHATSAPP / PHONE
              </label>
              <input
                id={`${idPrefix}-whatsapp`}
                name="whatsapp"
                type="tel"
                autoComplete="tel"
                maxLength={60}
                value={whatsapp}
                onChange={(e) => setWhatsapp(e.target.value)}
                placeholder="+880 1XXX-XXXXXX or international"
                className={inputBase}
              />
            </div>

            <div>
              <label
                htmlFor={`${idPrefix}-company`}
                className="block font-mono-tech text-[10px] text-white/60 mb-1.5"
              >
                COMPANY / BRAND
              </label>
              <input
                id={`${idPrefix}-company`}
                name="company"
                type="text"
                autoComplete="organization"
                maxLength={140}
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                placeholder="Company or venture name"
                className={inputBase}
              />
            </div>
          </div>

          {/* Row 3: Service / Project Type */}
          <div>
            <label
              htmlFor={`${idPrefix}-project-type`}
              className="block font-mono-tech text-[10px] text-white/60 mb-1.5"
            >
              SERVICE / PROJECT TYPE *
            </label>
            <select
              id={`${idPrefix}-project-type`}
              name="projectType"
              required
              value={projectType}
              onChange={(e) => setProjectType(e.target.value)}
              className={selectBase}
            >
              {PROJECT_TYPE_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>

          {/* Row 3: Budget Range + Timeline */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label
                htmlFor={`${idPrefix}-budget`}
                className="block font-mono-tech text-[10px] text-white/60 mb-1.5"
              >
                BUDGET RANGE *
              </label>
              <select
                id={`${idPrefix}-budget`}
                name="budget"
                required
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
                className={selectBase}
              >
                {BUDGET_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor={`${idPrefix}-timeline`}
                className="block font-mono-tech text-[10px] text-white/60 mb-1.5"
              >
                TARGET TIMELINE *
              </label>
              <select
                id={`${idPrefix}-timeline`}
                name="timeline"
                required
                value={timeline}
                onChange={(e) => setTimeline(e.target.value)}
                className={selectBase}
              >
                {TIMELINE_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Row 4: Message */}
          <div>
            <label
              htmlFor={`${idPrefix}-message`}
              className="block font-mono-tech text-[10px] text-white/60 mb-1.5"
            >
              PROJECT GOALS &amp; DETAILS *
            </label>
            <textarea
              id={`${idPrefix}-message`}
              name="message"
              required
              maxLength={3000}
              rows={compact ? 3 : 4}
              aria-invalid={Boolean(fieldErrors.message)}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Tell us what you want to design or build, current URL if any, and key goals..."
              className={`${inputBase} ${
                fieldErrors.message ? "border-rose-400/80" : ""
              }`}
            />
            {fieldErrors.message && (
              <p className="mt-1 text-[11px] text-rose-300">
                {fieldErrors.message}
              </p>
            )}
          </div>

          {/* Error Banner */}
          {status === "error" && feedback && (
            <div
              role="alert"
              className="p-3.5 bg-rose-500/10 border border-rose-400/40 text-xs text-rose-100 flex items-start gap-2.5"
            >
              <AlertCircle className="w-4 h-4 text-rose-300 shrink-0 mt-0.5" />
              <div className="space-y-1.5">
                <p>{feedback}</p>
                <a
                  href={mailtoFallbackHref}
                  className="inline-flex items-center gap-1 text-[#93C5FD] underline hover:text-white"
                >
                  <span>Or open pre-filled email to qorvaynology@gmail.com</span>
                  <ArrowUpRight className="w-3 h-3" />
                </a>
              </div>
            </div>
          )}

          {/* Submit Footer (opaque sticky bar inside modals so inputs never bleed behind it) */}
          <div
            className={`${
              stickyFooter
                ? "sticky bottom-0 z-20 -mx-5 sm:-mx-8 px-5 sm:px-8 py-4 bg-[#050B1C] border-t border-white/15 mt-4 shadow-[0_-8px_24px_rgba(4,7,17,0.85)]"
                : "pt-1"
            } flex flex-col sm:flex-row sm:items-center justify-between gap-3`}
          >
            <span className="text-[11px] text-white/60">
              3-tier proposal in 24h · Under $3k (৳1.2L): 50/50 · $3k+ (৳1.2L+): 40/30/30
            </span>
            <button
              type="submit"
              disabled={status === "submitting"}
              className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2.5 bg-[#2563EB] hover:bg-white text-white hover:text-[#070B16] disabled:opacity-60 disabled:cursor-not-allowed px-6 py-2.5 font-mono-tech text-[10.5px] tracking-[0.14em] font-semibold transition-colors cursor-pointer shrink-0"
            >
              {status === "submitting" ? (
                <>
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  <span>SENDING BRIEF...</span>
                </>
              ) : (
                <>
                  <span>SEND PROJECT BRIEF</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </>
              )}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
