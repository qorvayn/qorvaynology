import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Calendar, Check, Phone } from "lucide-react";
import { SERVICE_LANDING_PAGES } from "@/data/servicePages";
import {
  BRAND_NAME,
  buildServiceLandingJsonLd,
  toCanonicalUrl,
} from "@/data/seo";
import { ContinuumMark } from "@/components/ContinuumMark";

export function generateStaticParams() {
  return SERVICE_LANDING_PAGES.map((srv) => ({ slug: srv.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = SERVICE_LANDING_PAGES.find((s) => s.slug === slug);
  if (!service) return {};

  const canonical = toCanonicalUrl(`/services/${service.slug}`);
  return {
    title: service.seoTitle,
    description: service.seoDescription,
    alternates: { canonical },
    openGraph: {
      type: "website",
      locale: "en_US",
      url: canonical,
      siteName: BRAND_NAME,
      title: `${service.seoTitle} | ${BRAND_NAME}`,
      description: service.seoDescription,
      images: [
        {
          url: service.heroImage,
          width: 1200,
          height: 630,
          alt: service.heroImageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${service.seoTitle} | ${BRAND_NAME}`,
      description: service.seoDescription,
      site: "@qorvaynology",
      creator: "@qorvaynology",
      images: [service.heroImage],
    },
  };
}

export default async function ServiceLandingRoute({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = SERVICE_LANDING_PAGES.find((s) => s.slug === slug);
  if (!service) notFound();

  const otherServices = SERVICE_LANDING_PAGES.filter(
    (s) => s.slug !== service.slug
  );
  const safeJsonLd = JSON.stringify(buildServiceLandingJsonLd(service)).replace(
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
          aria-label="Service navigation"
          className="max-w-[1180px] mx-auto px-5 sm:px-9 h-16 flex items-center justify-between gap-4"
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
              href="/#services"
              className="inline-flex items-center gap-1.5 text-xs font-mono-tech text-white/75 hover:text-white transition-colors min-h-[40px] px-2"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>ALL SERVICES</span>
            </Link>
            <a
              href="https://cal.com/qorvaynology"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 bg-[#2563EB] hover:bg-white text-white hover:text-[#040711] px-4 py-2 min-h-[40px] rounded-full text-xs font-semibold transition-colors"
            >
              <span>24h Scope</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </nav>
      </header>

      <main className="max-w-[1180px] mx-auto px-5 sm:px-9 py-10 sm:py-16">
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-2 font-mono-tech text-[11px] text-black/55 mb-6"
        >
          <Link href="/" className="hover:text-[#2563EB] transition-colors">
            Home
          </Link>
          <span>/</span>
          <Link
            href="/#services"
            className="hover:text-[#2563EB] transition-colors"
          >
            Services
          </Link>
          <span>/</span>
          <span className="text-[#0B1020] font-medium">{service.seoTitle}</span>
        </nav>

        {/* Hero Split */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pb-12 border-b border-black/12">
          <div className="lg:col-span-7">
            <p className="font-mono-tech text-[11px] tracking-[0.16em] text-[#1E3A8A]">
              {service.eyebrow}
            </p>
            <h1 className="mt-3 font-display text-3xl sm:text-5xl font-semibold tracking-tight text-[#0B1020] leading-[1.06]">
              {service.h1}
            </h1>
            <p className="mt-4 text-base text-black/75 leading-relaxed max-w-2xl">
              {service.lead}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3 text-xs font-mono-tech">
              <span className="px-3 py-1.5 bg-[#040711] text-white">
                {service.usdRange} · {service.bdtRange}
              </span>
              <span className="px-3 py-1.5 border border-black/15 text-[#0B1020]">
                TIMELINE: {service.timeline.toUpperCase()}
              </span>
              <span className="px-3 py-1.5 border border-black/15 text-[#0B1020]">
                30-DAY SUPPORT INCLUDED
              </span>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="https://cal.com/qorvaynology"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#2563EB] hover:bg-[#0B1020] text-white px-5 py-3 min-h-[44px] font-mono-tech text-[11px] tracking-[0.14em] font-semibold transition-colors"
              >
                <Calendar className="w-4 h-4" />
                <span>BOOK FREE 15–30 MIN CALL</span>
              </a>
              <Link
                href="/#contact"
                className="inline-flex items-center gap-2 border border-black/25 hover:border-black text-[#0B1020] px-5 py-3 min-h-[44px] font-mono-tech text-[11px] tracking-[0.14em] transition-colors"
              >
                <span>SEND PROJECT BRIEF</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
              <a
                href="https://wa.me/8801410831205"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-black/15 hover:border-[#2563EB] text-[#0B1020] px-4 py-3 min-h-[44px] font-mono-tech text-[11px] whitespace-nowrap transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-[#2563EB]" />
                <span>+880 1410-831205</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="overflow-hidden border border-black/15 bg-[#040711] p-2.5">
              <Image
                src={service.heroImage}
                alt={service.heroImageAlt}
                width={1200}
                height={675}
                priority
                fetchPriority="high"
                sizes="(max-width: 1024px) 100vw, 480px"
                className="w-full h-auto object-cover"
              />
            </div>
          </div>
        </section>

        {/* Deliverables */}
        <section className="py-12 border-b border-black/12">
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#0B1020]">
            What Ships in Every Engagement
          </h2>
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
            {service.deliverables.map((item, idx) => (
              <div
                key={idx}
                className="p-4 bg-white border border-black/12 flex items-start gap-3"
              >
                <Check className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5" />
                <span className="text-sm text-black/80 leading-relaxed">
                  {item}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Transparent 3-Tier USD & BDT Pricing */}
        <section className="py-12 border-b border-black/12">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#0B1020]">
                Transparent 3-Tier Pricing (USD &amp; BDT)
              </h2>
              <p className="mt-1.5 text-sm text-black/65">
                Under $3,000 (৳1,20,000): 50% upfront / 50% on delivery.
                $3,000+ (৳1,20,000+): 40% / 30% / 30% milestones.
              </p>
            </div>
            <Link
              href="/#pricing"
              className="font-mono-tech text-[11px] text-[#1E3A8A] hover:text-[#2563EB] transition-colors"
            >
              OPEN INTERACTIVE CALCULATOR →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {service.tiers.map((tier) => (
              <div
                key={tier.name}
                className="p-6 bg-white border border-black/15 flex flex-col justify-between"
              >
                <div>
                  <div className="font-mono-tech text-[10px] text-[#1E3A8A] uppercase tracking-[0.14em]">
                    {tier.name} Tier
                  </div>
                  <h3 className="mt-1 font-display text-lg font-semibold text-[#0B1020]">
                    {tier.subtitle}
                  </h3>
                  <div className="mt-4 pb-4 border-b border-black/10">
                    <div className="font-display text-3xl font-semibold text-[#0B1020]">
                      {tier.usd}
                    </div>
                    <div className="font-mono-tech text-xs text-black/55 mt-0.5">
                      Bangladesh Rate: {tier.bdt}
                    </div>
                  </div>
                  <ul className="mt-4 space-y-2.5 text-xs sm:text-sm text-black/75">
                    {tier.features.map((feat, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <Check className="w-3.5 h-3.5 text-[#2563EB] shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href="/#contact"
                  className="mt-6 w-full min-h-[42px] inline-flex items-center justify-center gap-2 bg-[#0B1020] hover:bg-[#2563EB] text-white font-mono-tech text-[10.5px] tracking-[0.14em] transition-colors"
                >
                  <span>REQUEST {tier.name.toUpperCase()} SCOPE</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            ))}
          </div>
        </section>

        {/* Shipped Proof */}
        <section className="py-12 border-b border-black/12">
          <div className="p-6 sm:p-8 studio-dark-surface text-white border border-black/15 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="max-w-2xl">
              <div className="font-mono-tech text-[10px] text-[#60A5FA] tracking-[0.16em]">
                SHIPPED QORVAYN PROOF
              </div>
              <h2 className="mt-2 font-display text-2xl font-semibold text-white">
                {service.proofProjectTitle}
              </h2>
              <p className="mt-2 text-sm text-white/75 leading-relaxed">
                {service.proofProjectSummary}
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                href={`/projects/${service.proofProjectSlug}`}
                className="inline-flex items-center gap-2 bg-[#2563EB] hover:bg-white text-white hover:text-[#040711] px-4 py-2.5 min-h-[42px] font-mono-tech text-[10.5px] tracking-[0.14em] font-semibold transition-colors"
              >
                <span>READ CASE STUDY</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
              {service.proofLiveUrl && (
                <a
                  href={service.proofLiveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-white/25 hover:border-white text-white px-4 py-2.5 min-h-[42px] font-mono-tech text-[10.5px] tracking-[0.14em] transition-colors"
                >
                  <span>LIVE URL</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
          </div>
        </section>

        {/* Service FAQ */}
        <section className="py-12 border-b border-black/12">
          <h2 className="font-display text-2xl font-semibold text-[#0B1020] mb-6">
            Common Questions
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {service.faqs.map((faq, idx) => (
              <div
                key={idx}
                className="p-5 bg-white border border-black/12 space-y-2"
              >
                <h3 className="font-display text-base font-semibold text-[#0B1020]">
                  {faq.question}
                </h3>
                <p className="text-sm text-black/75 leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Cross-Links to Other Services */}
        <section className="pt-12">
          <h2 className="font-display text-xl font-semibold text-[#0B1020] mb-5">
            Explore Other Qorvaynology Services
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {otherServices.map((other) => (
              <Link
                key={other.slug}
                href={`/services/${other.slug}`}
                className="p-5 bg-white border border-black/12 hover:border-[#2563EB] transition-colors flex flex-col justify-between gap-3"
              >
                <div>
                  <div className="font-mono-tech text-[10px] text-[#1E3A8A]">
                    {other.usdRange} · {other.timeline}
                  </div>
                  <h3 className="mt-1 font-display text-base font-semibold text-[#0B1020]">
                    {other.seoTitle}
                  </h3>
                </div>
                <span className="inline-flex items-center gap-1 font-mono-tech text-[10px] text-[#1E3A8A]">
                  <span>VIEW SERVICE</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </section>
      </main>

      <footer className="studio-dark-surface text-white/70 border-t border-white/10 py-8 mt-12">
        <div className="max-w-[1180px] mx-auto px-5 sm:px-9 flex flex-wrap items-center justify-between gap-4 text-xs">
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
