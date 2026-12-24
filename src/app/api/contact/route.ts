import { NextRequest, NextResponse } from "next/server";

interface ContactPayload {
  name?: string;
  email?: string;
  whatsapp?: string;
  company?: string;
  projectType?: string;
  budget?: string;
  timeline?: string;
  message?: string;
  website?: string; // Honeypot field — must stay empty for real users
}

const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000; // 15 minutes
const RATE_LIMIT_MAX_REQUESTS = 5;
const ipRequests = new Map<string, number[]>();

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function getClientIp(req: NextRequest): string {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  return req.headers.get("x-real-ip")?.trim() || "unknown";
}

function checkRateLimit(ip: string): { allowed: boolean; retryAfterSec: number } {
  const now = Date.now();
  const windowStart = now - RATE_LIMIT_WINDOW_MS;
  const recent = (ipRequests.get(ip) || []).filter((ts) => ts > windowStart);

  if (recent.length >= RATE_LIMIT_MAX_REQUESTS) {
    const oldestInWindow = recent[0] ?? now;
    const retryAfterSec = Math.max(
      1,
      Math.ceil((oldestInWindow + RATE_LIMIT_WINDOW_MS - now) / 1000)
    );
    ipRequests.set(ip, recent);
    return { allowed: false, retryAfterSec };
  }

  recent.push(now);
  ipRequests.set(ip, recent);

  // Prevent unbounded memory growth across long-running instances
  if (ipRequests.size > 2000) {
    for (const [key, timestamps] of ipRequests.entries()) {
      const active = timestamps.filter((ts) => ts > windowStart);
      if (active.length === 0) ipRequests.delete(key);
      else ipRequests.set(key, active);
    }
  }

  return { allowed: true, retryAfterSec: 0 };
}

function sanitize(value: unknown, maxLen: number): string {
  if (typeof value !== "string") return "";
  return value.trim().replace(/\r\n/g, "\n").slice(0, maxLen);
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function POST(req: NextRequest) {
  let raw: ContactPayload;
  try {
    raw = (await req.json()) as ContactPayload;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload. Please try again." },
      { status: 400 }
    );
  }

  // Honeypot spam trap: bots fill hidden fields; return silent 200 without sending email
  if (typeof raw.website === "string" && raw.website.trim().length > 0) {
    return NextResponse.json({
      ok: true,
      message: "Project brief received. We will reply within 24 hours.",
    });
  }

  // Per-IP sliding window rate limiting
  const ip = getClientIp(req);
  const rate = checkRateLimit(ip);
  if (!rate.allowed) {
    return NextResponse.json(
      {
        ok: false,
        error:
          "Too many submissions from your network. Please wait a few minutes or book directly on Cal.com.",
      },
      {
        status: 429,
        headers: { "Retry-After": String(rate.retryAfterSec) },
      }
    );
  }

  // Validate fields
  const name = sanitize(raw.name, 120);
  const email = sanitize(raw.email, 160);
  const whatsapp = sanitize(raw.whatsapp, 60);
  const company = sanitize(raw.company, 140);
  const projectType = sanitize(raw.projectType, 180);
  const budget = sanitize(raw.budget, 120);
  const timeline = sanitize(raw.timeline, 120);
  const message = sanitize(raw.message, 3000);

  const fieldErrors: Record<string, string> = {};
  if (name.length < 2) {
    fieldErrors.name = "Please enter your name (at least 2 characters).";
  }
  if (!EMAIL_REGEX.test(email)) {
    fieldErrors.email = "Please enter a valid email address.";
  }
  if (!projectType) {
    fieldErrors.projectType = "Please select a project type.";
  }
  if (!budget) {
    fieldErrors.budget = "Please select a budget range.";
  }
  if (!timeline) {
    fieldErrors.timeline = "Please select a target timeline.";
  }
  if (message.length < 10) {
    fieldErrors.message =
      "Please share a short summary of your goals (at least 10 characters).";
  }

  if (Object.keys(fieldErrors).length > 0) {
    return NextResponse.json(
      {
        ok: false,
        error: "Please review the highlighted fields and try again.",
        fieldErrors,
      },
      { status: 400 }
    );
  }

  const recipientEmail =
    process.env.CONTACT_TO_EMAIL || "qorvaynology@gmail.com";
  const resendApiKey = process.env.RESEND_API_KEY?.trim();
  const resendFrom =
    process.env.CONTACT_FROM_EMAIL?.trim() ||
    "Qorvaynology Studio <onboarding@resend.dev>";
  const formspreeEndpoint =
    process.env.FORMSPREE_ENDPOINT?.trim() ||
    (process.env.FORMSPREE_FORM_ID?.trim()
      ? `https://formspree.io/f/${process.env.FORMSPREE_FORM_ID.trim()}`
      : "");

  const subjectLine = `Qorvaynology Project Brief: ${projectType} — ${name}${
    company ? ` (${company})` : ""
  }`;

  const textBody = [
    "New Project Brief from qorvaynology.com",
    "---------------------------------------",
    `Name: ${name}`,
    `Email: ${email}`,
    `WhatsApp: ${whatsapp || "Not provided"}`,
    `Company: ${company || "Not specified"}`,
    `Project Type: ${projectType}`,
    `Budget Range: ${budget}`,
    `Timeline: ${timeline}`,
    "",
    "Message:",
    message,
  ].join("\n");

  const htmlBody = `
    <div style="font-family: Inter, -apple-system, BlinkMacSystemFont, sans-serif; color: #0B1020; line-height: 1.6; max-width: 640px;">
      <h2 style="margin: 0 0 12px; color: #050B1C;">New Project Brief — Qorvaynology®</h2>
      <table style="width: 100%; border-collapse: collapse; margin-bottom: 16px; font-size: 14px;">
        <tr><td style="padding: 8px 0; border-bottom: 1px solid #E5E7EB; color: #525D73; width: 140px;">Name</td><td style="padding: 8px 0; border-bottom: 1px solid #E5E7EB; font-weight: 600;">${escapeHtml(name)}</td></tr>
        <tr><td style="padding: 8px 0; border-bottom: 1px solid #E5E7EB; color: #525D73;">Email</td><td style="padding: 8px 0; border-bottom: 1px solid #E5E7EB;">${escapeHtml(email)}</td></tr>
        <tr><td style="padding: 8px 0; border-bottom: 1px solid #E5E7EB; color: #525D73;">WhatsApp</td><td style="padding: 8px 0; border-bottom: 1px solid #E5E7EB;">${escapeHtml(whatsapp || "Not provided")}</td></tr>
        <tr><td style="padding: 8px 0; border-bottom: 1px solid #E5E7EB; color: #525D73;">Company</td><td style="padding: 8px 0; border-bottom: 1px solid #E5E7EB;">${escapeHtml(company || "Not specified")}</td></tr>
        <tr><td style="padding: 8px 0; border-bottom: 1px solid #E5E7EB; color: #525D73;">Project Type</td><td style="padding: 8px 0; border-bottom: 1px solid #E5E7EB; font-weight: 600;">${escapeHtml(projectType)}</td></tr>
        <tr><td style="padding: 8px 0; border-bottom: 1px solid #E5E7EB; color: #525D73;">Budget Range</td><td style="padding: 8px 0; border-bottom: 1px solid #E5E7EB;">${escapeHtml(budget)}</td></tr>
        <tr><td style="padding: 8px 0; border-bottom: 1px solid #E5E7EB; color: #525D73;">Timeline</td><td style="padding: 8px 0; border-bottom: 1px solid #E5E7EB;">${escapeHtml(timeline)}</td></tr>
      </table>
      <div style="padding: 14px; background: #F8FAFF; border: 1px solid #DCE6FF; white-space: pre-wrap; font-size: 14px;">${escapeHtml(message)}</div>
    </div>
  `;

  try {
    // Option A: Resend API (recommended — zero npm dependency, direct to qorvaynology@gmail.com)
    if (resendApiKey) {
      const resendRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: resendFrom,
          to: [recipientEmail],
          reply_to: email,
          subject: subjectLine,
          text: textBody,
          html: htmlBody,
        }),
      });

      if (!resendRes.ok) {
        const errText = await resendRes.text();
        console.error("[contact/resend] Delivery failed:", resendRes.status, errText);
        return NextResponse.json(
          {
            ok: false,
            error:
              "We could not deliver your brief right now. Please email qorvaynology@gmail.com directly or book on Cal.com.",
          },
          { status: 502 }
        );
      }

      return NextResponse.json({
        ok: true,
        provider: "resend",
        message:
          "Your project brief has been sent to qorvaynology@gmail.com. Ryan will reply within 24 hours.",
      });
    }

    // Option B: Formspree relay if configured instead of Resend
    if (formspreeEndpoint) {
      const fsRes = await fetch(formspreeEndpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          _subject: subjectLine,
          name,
          email,
          whatsapp: whatsapp || "Not provided",
          company: company || "Not specified",
          projectType,
          budget,
          timeline,
          message,
        }),
      });

      if (!fsRes.ok) {
        const errText = await fsRes.text();
        console.error("[contact/formspree] Delivery failed:", fsRes.status, errText);
        return NextResponse.json(
          {
            ok: false,
            error:
              "We could not deliver your brief right now. Please email qorvaynology@gmail.com directly or book on Cal.com.",
          },
          { status: 502 }
        );
      }

      return NextResponse.json({
        ok: true,
        provider: "formspree",
        message:
          "Your project brief has been sent to qorvaynology@gmail.com. Ryan will reply within 24 hours.",
      });
    }

    // Neither email provider key is configured yet
    console.warn(
      "[contact] Neither RESEND_API_KEY nor FORMSPREE_FORM_ID is configured in environment variables."
    );
    return NextResponse.json(
      {
        ok: false,
        code: "EMAIL_PROVIDER_NOT_CONFIGURED",
        error:
          "Email delivery is awaiting server API key setup. Please send your brief directly via email, WhatsApp, or Cal.com below.",
      },
      { status: 503 }
    );
  } catch (err) {
    console.error("[contact] Unexpected error:", err);
    return NextResponse.json(
      {
        ok: false,
        error:
          "A network error occurred while sending your brief. Please try again or reach us via Cal.com / WhatsApp.",
      },
      { status: 500 }
    );
  }
}
