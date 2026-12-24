import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Calendar } from "lucide-react";
import { PROJECTS_LIST, TEAM_MEMBERS } from "@/data/studioData";
import {
  BRAND_NAME,
  SITE_URL,
  buildProjectJsonLd,
  toCanonicalUrl,
} from "@/data/seo";
import { ContinuumMark, TeamAvatar } from "@/components/ContinuumMark";
import { ProjectArtwork } from "@/components/ProjectArtwork";

export function generateStaticParams() {
  return PROJECTS_LIST.map((project) => ({ slug: project.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS_LIST.find((p) => p.id === slug);
  if (!project) return {};

  const canonical = toCanonicalUrl(`/projects/${project.id}`);
  const title = `${project.title} — ${project.badge} Case Study`;
  const description =
    project.summary.length > 158
      ? `${project.summary.slice(0, 155).trimEnd()}...`
      : project.summary;
  const ogImage = project.poster || "/og-image.png";

  return {
    title,
    description,
    alternates: { canonical },
    openGraph: {
      type: "article",
      locale: "en_US",
      url: canonical,
      siteName: BRAND_NAME,
      title: `${title} | ${BRAND_NAME}`,
      description,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: `${project.title} — ${project.subtitle}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${BRAND_NAME}`,
      description,
      site: "@qorvaynology",
      creator: "@qorvaynology",
      images: [ogImage],
    },
  };
}

export default async function ProjectCaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = PROJECTS_LIST.find((p) => p.id === slug);
  if (!project) notFound();

  const related = PROJECTS_LIST.filter((p) => p.id !== project.id).slice(0, 3);
  const safeJsonLd = JSON.stringify(buildProjectJsonLd(project)).replace(
    /</g,
    "\\u003c"
  );

  return (
    <div className="min-h-screen paper-surface text-[#0B1020]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd }}
      />

      {/* Sticky Top Header */}
      <header className="sticky top-0 z-40 bg-[#040711]/95 backdrop-blur-md border-b border-white/10 text-white">
        <nav
          aria-label="Case study navigation"
          className="max-w-[1160px] mx-auto px-5 sm:px-9 h-16 flex items-center justify-between gap-4"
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
              href="/#projects"
              className="inline-flex items-center gap-1.5 text-xs font-mono-tech text-white/75 hover:text-white transition-colors min-h-[40px] px-2"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>ALL PROJECTS</span>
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

      <main className="max-w-[1160px] mx-auto px-5 sm:px-9 py-10 sm:py-16">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-2 font-mono-tech text-[11px] text-black/55 mb-6"
        >
          <Link href="/" className="hover:text-[#2563EB] transition-colors">
            Home
          </Link>
          <span>/</span>
          <Link
            href="/#projects"
            className="hover:text-[#2563EB] transition-colors"
          >
            Projects
          </Link>
          <span>/</span>
          <span className="text-[#0B1020] font-medium">{project.title}</span>
        </nav>

        {/* Header */}
        <div className="mb-8 sm:mb-10">
          <div className="flex flex-wrap items-center gap-3 mb-3">
            <span className="font-mono-tech text-[11px] px-2.5 py-1 border border-black/15 bg-black/[0.03]">
              {project.badge}
            </span>
            <span className="font-mono-tech text-[11px] text-black/55">
              {project.dateLabel} · {project.category}
            </span>
          </div>
          <h1 className="font-display text-4xl sm:text-6xl font-semibold tracking-tight text-[#0B1020] leading-[1.04]">
            {project.title}
          </h1>
          <p className="mt-3 text-base sm:text-xl text-black/70 max-w-3xl">
            {project.subtitle}
          </p>
        </div>

        {/* Main Showcase Media */}
        <div className="w-full overflow-hidden border border-black/15 bg-[#040711] p-3 sm:p-4">
          <ProjectArtwork projectId={project.id} variant="hero" inDrawer />
        </div>

        {/* About & Spec Table */}
        <section className="mt-12 grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          <div className="md:col-span-4 space-y-4">
            <h2 className="font-mono-tech text-[11px] text-black/55 uppercase tracking-[0.14em]">
              About the Project
            </h2>
            <div className="flex items-center gap-2.5 pt-2">
              <div className="flex -space-x-2">
                {TEAM_MEMBERS.slice(0, 3).map((m, idx) => (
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
              <div className="text-[11px] leading-tight text-black/65">
                <div className="font-medium text-[#0B1020]">
                  Qorvaynology Pod
                </div>
                <div>QORVAYN Product Team</div>
              </div>
            </div>
          </div>

          <div className="md:col-span-8">
            <p className="font-display text-lg sm:text-xl font-medium leading-relaxed text-[#0B1020]">
              {project.summary}
            </p>

            <div className="mt-8 divide-y divide-black/12 border-t border-b border-black/12 text-xs sm:text-sm">
              <div className="py-3.5 flex items-center justify-between gap-4">
                <span className="text-black/55">Year</span>
                <span className="font-medium text-[#0B1020] text-right">
                  {project.year}
                </span>
              </div>
              <div className="py-3.5 flex items-center justify-between gap-4">
                <span className="text-black/55">Owner / Status</span>
                <span className="font-medium text-[#0B1020] text-right">
                  {project.clientOrOwner}
                </span>
              </div>
              <div className="py-3.5 flex items-center justify-between gap-4">
                <span className="text-black/55">Services</span>
                <span className="font-medium text-[#0B1020] text-right">
                  {project.services}
                </span>
              </div>
              <div className="py-3.5 flex items-center justify-between gap-4">
                <span className="text-black/55">Tech Stack</span>
                <span className="font-mono-tech text-[11px] text-[#0B1020] text-right">
                  {project.stack}
                </span>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link
                href="/#contact"
                className="inline-flex items-center gap-2.5 bg-[#0B1020] text-white px-5 py-2.5 min-h-[44px] rounded-full text-xs font-medium hover:bg-[#1E293B] transition-colors"
              >
                <span>Request a Similar Build</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#60A5FA]" />
              </Link>

              {project.liveUrl && project.liveUrl !== SITE_URL && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-full border border-black/20 text-xs font-medium text-[#0B1020] hover:border-black transition-colors"
                >
                  <span>Visit Live Site</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              )}

              <a
                href="https://cal.com/qorvaynology"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-full border border-[#2563EB]/35 text-xs font-medium text-[#1E3A8A] hover:bg-[#2563EB] hover:text-white transition-colors"
              >
                <Calendar className="w-3.5 h-3.5" />
                <span>Book Discovery Call</span>
              </a>
            </div>
          </div>
        </section>

        {/* Architecture Cards */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <ProjectArtwork projectId={project.id} variant="detailA" />
          <ProjectArtwork projectId={project.id} variant="detailB" />
        </div>

        {/* Goals & Architecture */}
        <section className="mt-12 grid grid-cols-1 md:grid-cols-12 gap-8 items-start pt-8 border-t border-black/12">
          <div className="md:col-span-4">
            <h2 className="font-mono-tech text-[11px] text-black/55 uppercase tracking-[0.14em]">
              Goals &amp; Architecture
            </h2>
          </div>
          <div className="md:col-span-8">
            <p className="text-sm sm:text-base text-black/80 leading-relaxed">
              {project.problemAndGoal}
            </p>
            <ul className="mt-6 space-y-3">
              {project.architectureAndExecution.map((item, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-3 text-xs sm:text-sm text-black/75 leading-relaxed"
                >
                  <span className="font-mono-tech text-[11px] text-[#2563EB] mt-0.5">
                    0{idx + 1}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t border-black/12">
              {project.metrics.map((m, idx) => (
                <div key={idx}>
                  <div className="text-[11px] font-mono-tech text-black/55">
                    {m.label}
                  </div>
                  <div className="font-display text-3xl font-semibold text-[#0B1020] mt-1">
                    {m.value}
                  </div>
                  <div className="text-xs text-black/65 mt-1">{m.note}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Related Projects Internal Links */}
        <section className="mt-16 pt-10 border-t border-black/15">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-display text-xl sm:text-2xl font-semibold text-[#0B1020]">
              More Qorvaynology Work
            </h2>
            <Link
              href="/#projects"
              className="font-mono-tech text-[11px] text-[#1E3A8A] hover:text-[#2563EB] transition-colors"
            >
              VIEW ALL ON HOMEPAGE →
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {related.map((item) => (
              <Link
                key={item.id}
                href={`/projects/${item.id}`}
                className="p-5 bg-white border border-black/12 hover:border-[#2563EB] transition-colors flex flex-col justify-between gap-4"
              >
                <div>
                  <div className="font-mono-tech text-[10px] text-[#1E3A8A]">
                    {item.badge.toUpperCase()} · {item.dateLabel}
                  </div>
                  <h3 className="mt-1.5 font-display text-lg font-semibold text-[#0B1020]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs text-black/65 leading-relaxed">
                    {item.subtitle}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 font-mono-tech text-[10px] text-[#1E3A8A]">
                  <span>READ CASE STUDY</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </section>
      </main>

      <footer className="studio-dark-surface text-white/70 border-t border-white/10 py-8 mt-12">
        <div className="max-w-[1160px] mx-auto px-5 sm:px-9 flex flex-wrap items-center justify-between gap-4 text-xs">
          <span>Qorvaynology® · Design &amp; Technology Studio by QORVAYN</span>
          <div className="flex items-center gap-4">
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <Link
              href="/#pricing"
              className="hover:text-white transition-colors"
            >
              Pricing
            </Link>
            <Link
              href="/#contact"
              className="hover:text-white transition-colors"
            >
              Start a Project
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
