import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Calendar } from "lucide-react";
import { INSIGHTS_LIST } from "@/data/studioData";
import {
  BRAND_NAME,
  buildInsightJsonLd,
  insightIsoDate,
  toCanonicalUrl,
} from "@/data/seo";
import { ContinuumMark } from "@/components/ContinuumMark";

export function generateStaticParams() {
  return INSIGHTS_LIST.map((article) => ({ slug: article.id }));
}

const INSIGHT_SEO_TITLES: Record<string, string> = {
  "custom-nextjs-ecommerce-cost-bangladesh-2026":
    "Next.js E-Commerce Cost in Bangladesh 2026",
  "why-we-built-snowvayn-without-shopify":
    "Why We Built SnowVayn Without Shopify",
  "inside-orbyn-realtime-stack": "Inside Orbyn's Next.js 15 & Supabase Stack",
  "continuum-identity-system": "The Continuum Monogram & Identity System",
  "qorvayn-way-of-building": "Why We Launched Qorvaynology Studio",
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = INSIGHTS_LIST.find((a) => a.id === slug);
  if (!article) return {};

  const canonical = toCanonicalUrl(`/insights/${article.id}`);
  const published = insightIsoDate(article);
  const ogImage =
    article.imageKind === "mark" ? "/og-image.png" : article.image;
  const seoTitle =
    INSIGHT_SEO_TITLES[article.id] ||
    (article.title.length > 42
      ? article.title.slice(0, 42).trimEnd()
      : article.title);

  return {
    title: seoTitle,
    description: article.excerpt,
    alternates: { canonical },
    openGraph: {
      type: "article",
      locale: "en_US",
      url: canonical,
      siteName: BRAND_NAME,
      title: `${seoTitle} | ${BRAND_NAME}`,
      description: article.excerpt,
      publishedTime: published,
      authors: [article.author],
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: article.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${seoTitle} | ${BRAND_NAME}`,
      description: article.excerpt,
      site: "@qorvaynology",
      creator: "@qorvaynology",
      images: [ogImage],
    },
  };
}

export default async function InsightArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = INSIGHTS_LIST.find((a) => a.id === slug);
  if (!article) notFound();

  const related = INSIGHTS_LIST.filter((a) => a.id !== article.id);
  const safeJsonLd = JSON.stringify(buildInsightJsonLd(article)).replace(
    /</g,
    "\\u003c"
  );

  return (
    <div className="min-h-screen paper-surface text-[#0B1020]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd }}
      />

      <header className="sticky top-0 z-40 bg-[#040711]/95 backdrop-blur-md border-b border-white/10 text-white">
        <nav
          aria-label="Studio note navigation"
          className="max-w-[960px] mx-auto px-5 sm:px-9 h-16 flex items-center justify-between gap-4"
        >
          <Link
            href="/"
            className="inline-flex items-center gap-2.5 text-white hover:text-[#60A5FA] transition-colors"
          >
            <ContinuumMark
              className="w-6 h-6"
              strokeColor="#FFFFFF"
              accentColor="#2563EB"
            />
            <span className="font-display text-sm sm:text-base font-semibold tracking-tight">
              Qorvaynology<sup className="text-[10px] ml-0.5">®</sup>
            </span>
          </Link>

          <div className="flex items-center gap-3">
            <Link
              href="/#insights"
              className="inline-flex items-center gap-1.5 text-xs font-mono-tech text-white/75 hover:text-white transition-colors min-h-[40px] px-2"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>ALL NOTES</span>
            </Link>
            <a
              href="https://cal.com/qorvaynology"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 bg-[#2563EB] hover:bg-white text-white hover:text-[#040711] px-4 py-2 min-h-[40px] rounded-full text-xs font-semibold transition-colors"
            >
              <span>Start a Project</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </nav>
      </header>

      <main className="max-w-[820px] mx-auto px-5 sm:px-9 py-10 sm:py-16">
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-2 font-mono-tech text-[11px] text-black/55 mb-6"
        >
          <Link href="/" className="hover:text-[#2563EB] transition-colors">
            Home
          </Link>
          <span>/</span>
          <Link
            href="/#insights"
            className="hover:text-[#2563EB] transition-colors"
          >
            Studio Notes
          </Link>
          <span>/</span>
          <span className="text-[#0B1020] font-medium">{article.category}</span>
        </nav>

        <article>
          <div className="flex flex-wrap items-center gap-3 font-mono-tech text-[11px] text-black/55">
            <time dateTime={insightIsoDate(article)}>
              {article.day} {article.month} {article.year}
            </time>
            <span>·</span>
            <span>{article.category}</span>
            <span>·</span>
            <span>{article.readTime}</span>
          </div>

          <h1 className="mt-3 font-display text-3xl sm:text-5xl font-semibold tracking-tight text-[#0B1020] leading-[1.08]">
            {article.title}
          </h1>

          <p className="mt-4 text-base sm:text-lg text-black/70 leading-relaxed">
            {article.excerpt}
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-3 text-xs text-black/65 pb-6 border-b border-black/12">
            <span className="font-semibold text-[#0B1020]">
              {article.author}
            </span>
            <span>
              {article.authorRole} · Qorvaynology Studio (QORVAYN)
            </span>
          </div>

          {article.id === "continuum-identity-system" ? (
            <div className="mt-8 border border-black/12 bg-white p-5 sm:p-6 space-y-5">
              <div className="font-mono-tech text-[10px] text-[#2563EB]">
                BRAND SPECIMEN · SCALE &amp; SURFACE POLARITY
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="p-4 bg-[#040711] text-white border border-black/15">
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
                        priority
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
                        priority
                        className="w-16 h-16 object-contain"
                      />
                      <span className="font-mono-tech text-[9px] text-white/60">
                        64px
                      </span>
                    </div>
                  </div>
                </div>
                <div className="p-4 bg-[#FFFFFF] text-[#0B1020] border border-black/15">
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
          ) : (
            <div className="mt-8 overflow-hidden border border-black/12 bg-[#040711]">
              <Image
                src={article.image}
                alt={article.title}
                width={1200}
                height={675}
                priority
                sizes="(max-width: 820px) 100vw, 820px"
                className="w-full h-auto object-cover"
              />
            </div>
          )}

          <div className="mt-8 space-y-5 text-base text-black/80 leading-[1.75]">
            {article.body.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>

          <section className="mt-10 p-6 bg-black/[0.035] border border-black/12">
            <h2 className="font-mono-tech text-[11px] text-[#1E3A8A] mb-3">
              KEY STUDIO TAKEAWAYS
            </h2>
            <ul className="space-y-2.5">
              {article.keyTakeaways.map((point, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 text-sm text-black/80"
                >
                  <span className="font-mono-tech text-[11px] text-black/45 mt-0.5">
                    0{idx + 1}
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </section>

          <div className="mt-10 pt-6 border-t border-black/12 flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="font-display text-base font-semibold text-[#0B1020]">
                Building a brand, website, or web app?
              </div>
              <div className="text-xs text-black/60">
                Start with a free 15–30 minute discovery call with Ryan Zannah.
              </div>
            </div>
            <div className="flex flex-wrap gap-2.5">
              <a
                href="https://cal.com/qorvaynology"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#2563EB] text-white px-5 py-2.5 min-h-[44px] rounded-full text-xs font-semibold hover:bg-[#0B1020] transition-colors"
              >
                <Calendar className="w-3.5 h-3.5" />
                <span>Book Discovery Call</span>
              </a>
              <Link
                href="/#contact"
                className="inline-flex items-center gap-2 bg-[#0B1020] text-white px-5 py-2.5 min-h-[44px] rounded-full text-xs font-medium hover:bg-[#1E293B] transition-colors"
              >
                <span>Send Project Brief</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </article>

        {/* More Studio Notes */}
        <section className="mt-14 pt-10 border-t border-black/15">
          <h2 className="font-display text-xl font-semibold text-[#0B1020] mb-5">
            More Studio Notes
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {related.map((item) => (
              <Link
                key={item.id}
                href={`/insights/${item.id}`}
                className="p-5 bg-white border border-black/12 hover:border-[#2563EB] transition-colors flex flex-col justify-between gap-3"
              >
                <div>
                  <div className="font-mono-tech text-[10px] text-[#1E3A8A]">
                    {item.day} {item.month} {item.year} · {item.category}
                  </div>
                  <h3 className="mt-1.5 font-display text-base font-semibold text-[#0B1020]">
                    {item.title}
                  </h3>
                </div>
                <span className="inline-flex items-center gap-1 font-mono-tech text-[10px] text-[#1E3A8A]">
                  <span>READ NOTE</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </section>
      </main>

      <footer className="studio-dark-surface text-white/70 border-t border-white/10 py-8 mt-12">
        <div className="max-w-[960px] mx-auto px-5 sm:px-9 flex flex-wrap items-center justify-between gap-4 text-xs">
          <span>Qorvaynology® · Design &amp; Technology Studio by QORVAYN</span>
          <div className="flex items-center gap-4">
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <Link
              href="/#projects"
              className="hover:text-white transition-colors"
            >
              Projects
            </Link>
            <Link
              href="/#pricing"
              className="hover:text-white transition-colors"
            >
              Pricing
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
