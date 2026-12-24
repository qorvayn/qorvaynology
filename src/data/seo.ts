import type { Metadata } from "next";
import {
  FAQ_ITEMS,
  INSIGHTS_LIST,
  InsightArticle,
  PRICING_PACKAGES,
  ProjectCaseStudy,
  SERVICES_LIST,
  TEAM_MEMBERS,
  VERIFIED_SOCIALS,
} from "@/data/studioData";
import type { ServiceLandingPage } from "@/data/servicePages";

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://www.qorvaynology.com"
).replace(/\/+$/, "");

export const PARENT_ORG_URL = "https://www.qorvayn.tech";
export const BRAND_NAME = "Qorvaynology®";

export const FOUNDER_URL = "https://ryanzannah.online";

export const FOUNDER_SAME_AS = [
  "https://ryanzannah.online",
  "https://github.com/ryansstudio19",
  "https://www.linkedin.com/in/ryanzannah24/",
  "https://x.com/ryan_zannah",
  "https://www.instagram.com/ryan.zannah/",
  "https://www.youtube.com/@ryan_zannah24",
];

export const GSC_VERIFICATION_TOKEN =
  process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ||
  "_1nW4wEcrGLfURhRakCT1V47hKVvfewMreZnfsA1XA0";

export const BING_VERIFICATION_TOKEN =
  process.env.NEXT_PUBLIC_BING_VERIFICATION ||
  "ECF93AC22B299B6D6BAD4CE99B53B9D6";

export interface PageSeoEntry {
  path: string;
  title: string;
  description: string;
  lastModified: string;
  changeFrequency:
    | "always"
    | "hourly"
    | "daily"
    | "weekly"
    | "monthly"
    | "yearly"
    | "never";
  priority: number;
  noindex?: boolean;
  ogImage?: string;
  ogAlt?: string;
}

export const PAGE_SEO: Record<string, PageSeoEntry> = {
  "/": {
    path: "/",
    title: "Qorvaynology® | Design & Web App Studio by QORVAYN",
    description:
      "Qorvaynology is QORVAYN's design and technology studio in Bangladesh, crafting brand identities, Figma UI/UX, and full-stack Next.js 16 and Supabase web apps.",
    lastModified: "2026-12-24",
    changeFrequency: "weekly",
    priority: 1.0,
    noindex: false,
    ogImage: "/og-image.png",
    ogAlt: "Qorvaynology® Design & Technology Studio built by QORVAYN",
  },
};

export function toCanonicalUrl(path: string): string {
  const withoutHash = path.split("#")[0] || "/";
  const cleanPath =
    withoutHash === "/" ? "" : `/${withoutHash.replace(/^\/+|\/+$/g, "")}`;
  return `${SITE_URL}${cleanPath}`;
}

export function buildPageMetadata(routeKey: keyof typeof PAGE_SEO): Metadata {
  const entry = PAGE_SEO[routeKey] || PAGE_SEO["/"];
  const canonical = toCanonicalUrl(entry.path);
  const isHome = entry.path === "/";
  const ogImage = entry.ogImage || "/og-image.png";
  const ogAlt =
    entry.ogAlt ||
    "Qorvaynology® — Design & Technology Studio built by QORVAYN";

  return {
    title: isHome ? { absolute: entry.title } : entry.title,
    description: entry.description,
    alternates: {
      canonical,
      ...(isHome
        ? {
            types: {
              "text/markdown": `${SITE_URL}/index.md`,
            },
          }
        : {}),
    },
    robots: entry.noindex
      ? {
          index: false,
          follow: true,
        }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-video-preview": -1,
            "max-image-preview": "large",
            "max-snippet": -1,
          },
        },
    openGraph: {
      type: "website",
      locale: "en_US",
      url: canonical,
      siteName: BRAND_NAME,
      title: entry.title,
      description: entry.description,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: ogAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: entry.title,
      description: entry.description,
      site: "@qorvaynology",
      creator: "@qorvaynology",
      images: [ogImage],
    },
  };
}

const MONTH_MAP: Record<string, string> = {
  Jan: "01",
  Feb: "02",
  Mar: "03",
  Apr: "04",
  May: "05",
  Jun: "06",
  Jul: "07",
  Aug: "08",
  Sep: "09",
  Oct: "10",
  Nov: "11",
  Dec: "12",
};

function toIsoDate(day: string, month: string, year: string): string {
  const mm = MONTH_MAP[month] || "11";
  const dd = day.padStart(2, "0");
  return `${year}-${mm}-${dd}`;
}

export function insightIsoDate(article: InsightArticle): string {
  return toIsoDate(article.day, article.month, article.year);
}

export function buildProjectJsonLd(project: ProjectCaseStudy) {
  const canonical = toCanonicalUrl(`/projects/${project.id}`);
  const isSoftware = project.id === "orbyn";
  const nodes: Record<string, unknown>[] = [
    {
      "@type": "BreadcrumbList",
      "@id": `${canonical}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        {
          "@type": "ListItem",
          position: 2,
          name: "Projects",
          item: `${SITE_URL}/#projects`,
        },
        { "@type": "ListItem", position: 3, name: project.title, item: canonical },
      ],
    },
    {
      "@type": "WebPage",
      "@id": `${canonical}#webpage`,
      url: canonical,
      name: `${project.title} — ${project.badge} Case Study | ${BRAND_NAME}`,
      description: project.summary,
      dateModified: "2026-12-24",
      inLanguage: "en-US",
      isPartOf: { "@id": `${SITE_URL}/#website` },
      breadcrumb: { "@id": `${canonical}#breadcrumb` },
    },
    {
      "@type": isSoftware ? "SoftwareApplication" : "CreativeWork",
      "@id": `${canonical}#work`,
      name: project.title,
      headline: project.subtitle,
      description: project.summary,
      url: project.liveUrl || canonical,
      mainEntityOfPage: { "@id": `${canonical}#webpage` },
      ...(isSoftware
        ? {
            applicationCategory: "SocialNetworkingApplication",
            operatingSystem: "Web",
          }
        : {}),
      ...(project.poster ? { image: `${SITE_URL}${project.poster}` } : {}),
      creator: { "@id": `${SITE_URL}/#organization` },
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
  ];

  if (project.video && project.poster) {
    nodes.push({
      "@type": "VideoObject",
      "@id": `${canonical}#video`,
      name: `${project.title} — ${project.subtitle}`,
      description: project.summary,
      thumbnailUrl: `${SITE_URL}${project.poster}`,
      contentUrl: `${SITE_URL}${project.video}`,
      embedUrl: canonical,
      encodingFormat: "video/mp4",
      uploadDate: "2026-12-23T00:00:00+06:00",
      publisher: { "@id": `${SITE_URL}/#organization` },
    });
  }

  return {
    "@context": "https://schema.org",
    "@graph": nodes,
  };
}

export function buildInsightJsonLd(article: InsightArticle) {
  const canonical = toCanonicalUrl(`/insights/${article.id}`);
  const published = insightIsoDate(article);
  const fullBody = article.body.join(" ");
  const wordCount = fullBody.trim().split(/\s+/).filter(Boolean).length;
  const isFounder = article.author === "Ryan Zannah";
  const imageUrl =
    article.imageKind === "mark"
      ? `${SITE_URL}/og-image.png`
      : `${SITE_URL}${article.image}`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        "@id": `${canonical}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          {
            "@type": "ListItem",
            position: 2,
            name: "Studio Notes",
            item: `${SITE_URL}/#insights`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: article.title,
            item: canonical,
          },
        ],
      },
      {
        "@type": "BlogPosting",
        "@id": `${canonical}#article`,
        headline: article.title,
        description: article.excerpt,
        articleSection: article.category,
        articleBody: fullBody,
        wordCount,
        datePublished: published,
        dateModified: published,
        inLanguage: "en-US",
        image: imageUrl,
        url: canonical,
        mainEntityOfPage: {
          "@type": "WebPage",
          "@id": canonical,
        },
        author: isFounder
          ? { "@id": `${SITE_URL}/#person` }
          : {
              "@type": "Person",
              name: article.author,
              jobTitle: article.authorRole,
              worksFor: { "@id": `${SITE_URL}/#organization` },
            },
        publisher: { "@id": `${SITE_URL}/#organization` },
      },
    ],
  };
}

export function buildServiceLandingJsonLd(service: ServiceLandingPage) {
  const canonical = toCanonicalUrl(`/services/${service.slug}`);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        "@id": `${canonical}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          {
            "@type": "ListItem",
            position: 2,
            name: "Services",
            item: `${SITE_URL}/#services`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: service.seoTitle,
            item: canonical,
          },
        ],
      },
      {
        "@type": "Service",
        "@id": `${canonical}#service`,
        name: service.h1,
        description: service.seoDescription,
        url: canonical,
        provider: { "@id": `${SITE_URL}/#organization` },
        areaServed: ["BD", "US", "GB", "CA", "AU", "AE", "SG", "Worldwide"],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: `${service.seoTitle} Packages`,
          itemListElement: service.tiers.map((tier, idx) => ({
            "@type": "Offer",
            position: idx + 1,
            name: `${tier.name} — ${tier.subtitle}`,
            price: tier.usdAmount,
            priceCurrency: "USD",
            url: canonical,
          })),
        },
      },
      {
        "@type": "FAQPage",
        "@id": `${canonical}#faq`,
        mainEntity: service.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
    ],
  };
}

export function buildKnowledgeGraphJsonLd() {
  const homeSeo = PAGE_SEO["/"];
  const sameAs = Array.from(
    new Set([
      "https://github.com/qorvayn",
      ...VERIFIED_SOCIALS.filter(
        (s) => s.url.startsWith("https://") && !s.url.includes("wa.me")
      ).map((s) => s.url),
    ])
  );

  const videoNodes = [
    {
      "@type": "VideoObject",
      "@id": `${SITE_URL}/#video-orbyn`,
      name: "Orbyn — Private Shared Space for Long-Distance Couples Demo",
      description:
        "Live interface walkthrough of Orbyn, QORVAYN's Next.js 15 and Supabase Realtime couples web application featuring a 24h dual-timezone dial, two skies, and live presence.",
      thumbnailUrl: `${SITE_URL}/media/orbyn-poster.jpg`,
      contentUrl: `${SITE_URL}/media/orbyn-demo.mp4`,
      embedUrl: `${SITE_URL}/#projects`,
      encodingFormat: "video/mp4",
      duration: "PT8S",
      uploadDate: "2026-12-23T00:00:00+06:00",
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
    {
      "@type": "VideoObject",
      "@id": `${SITE_URL}/#video-qorvayn`,
      name: "QORVAYN — Five-Product Technology Ecosystem Showcase",
      description:
        "Overview of the QORVAYN parent technology platform uniting RYNEKA, eSkypixx, GoalWear, Orbyn, SnowVayn, and the Qorvaynology studio.",
      thumbnailUrl: `${SITE_URL}/media/qorvayn-poster.jpg`,
      contentUrl: `${SITE_URL}/media/qorvayn-demo.mp4`,
      embedUrl: `${SITE_URL}/#projects`,
      encodingFormat: "video/mp4",
      duration: "PT6S",
      uploadDate: "2026-12-23T00:00:00+06:00",
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
    {
      "@type": "VideoObject",
      "@id": `${SITE_URL}/#video-snowvayn-winter`,
      name: "SnowVayn — Dark Winter Apparel Storefront Demo",
      description:
        "Interactive walkthrough of SnowVayn's dark alpine winter storefront at snowvayn.shop with hover back-views and mobile-first merchandising.",
      thumbnailUrl: `${SITE_URL}/media/snowvayn-winter-poster.jpg`,
      contentUrl: `${SITE_URL}/media/snowvayn-winter.mp4`,
      embedUrl: `${SITE_URL}/#projects`,
      encodingFormat: "video/mp4",
      duration: "PT9S",
      uploadDate: "2026-12-23T00:00:00+06:00",
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
    {
      "@type": "VideoObject",
      "@id": `${SITE_URL}/#video-snowvayn-pdp`,
      name: "SnowVayn / SunVayn — Light Ice-White Product Detail View Demo",
      description:
        "Interactive walkthrough of SnowVayn's light ice-white product detail page showcasing unretouched fabric photography and verified buyer trust blocks.",
      thumbnailUrl: `${SITE_URL}/media/snowvayn-pdp-poster.jpg`,
      contentUrl: `${SITE_URL}/media/snowvayn-pdp.mp4`,
      embedUrl: `${SITE_URL}/#projects`,
      encodingFormat: "video/mp4",
      duration: "PT7S",
      uploadDate: "2026-12-23T00:00:00+06:00",
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
  ];

  const insightNodes = INSIGHTS_LIST.map((article) => {
    const published = toIsoDate(article.day, article.month, article.year);
    const articleUrl = toCanonicalUrl(`/insights/${article.id}`);
    const isFounder = article.author === "Ryan Zannah";
    return {
      "@type": "BlogPosting",
      "@id": `${articleUrl}#article`,
      headline: article.title,
      description: article.excerpt,
      articleSection: article.category,
      datePublished: published,
      dateModified: published,
      inLanguage: "en-US",
      image:
        article.imageKind === "mark"
          ? `${SITE_URL}/og-image.png`
          : `${SITE_URL}${article.image}`,
      url: articleUrl,
      mainEntityOfPage: { "@type": "WebPage", "@id": articleUrl },
      author: isFounder
        ? { "@id": `${SITE_URL}/#person` }
        : {
            "@type": "Person",
            name: article.author,
            jobTitle: article.authorRole,
            worksFor: { "@id": `${SITE_URL}/#organization` },
          },
      publisher: { "@id": `${SITE_URL}/#organization` },
    };
  });

  const teamEmployees = TEAM_MEMBERS.map((member) =>
    member.id === "ryan-zannah"
      ? { "@id": `${SITE_URL}/#person` }
      : {
          "@type": "Person",
          "@id": `${SITE_URL}/#team-${member.id}`,
          name: member.name,
          jobTitle: member.role,
          image: `${SITE_URL}${member.photo}`,
          worksFor: { "@id": `${SITE_URL}/#organization` },
        }
  );

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["Organization", "ProfessionalService"],
        "@id": `${SITE_URL}/#organization`,
        name: "Qorvaynology",
        alternateName: "Qorvaynology® Studio",
        legalName: "Qorvaynology Studio",
        url: SITE_URL,
        logo: {
          "@type": "ImageObject",
          url: `${SITE_URL}/brand/qorvaynology-mark-dark-bg.png`,
          width: 1024,
          height: 1024,
        },
        image: `${SITE_URL}/og-image.png`,
        description: homeSeo.description,
        foundingDate: "2026-11",
        email: "qorvaynology@gmail.com",
        telephone: "+8801410831205",
        priceRange: "$$",
        parentOrganization: {
          "@type": "Organization",
          "@id": `${PARENT_ORG_URL}/#organization`,
          name: "QORVAYN",
          url: PARENT_ORG_URL,
          foundingDate: "2026-03-10",
        },
        founder: {
          "@id": `${SITE_URL}/#person`,
        },
        member: teamEmployees,
        address: [
          {
            "@type": "PostalAddress",
            addressLocality: "Kushtia",
            addressRegion: "Khulna",
            addressCountry: "BD",
          },
          {
            "@type": "PostalAddress",
            addressLocality: "Dhaka",
            addressRegion: "Dhaka",
            addressCountry: "BD",
          },
        ],
        areaServed: ["BD", "US", "GB", "CA", "AU", "AE", "SG", "Worldwide"],
        contactPoint: {
          "@type": "ContactPoint",
          telephone: "+8801410831205",
          email: "qorvaynology@gmail.com",
          contactType: "customer support and project inquiries",
          availableLanguage: ["English", "Bengali"],
        },
        sameAs,
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Qorvaynology Design & Technology Services",
          itemListElement: [
            ...SERVICES_LIST.map((srv, idx) => ({
              "@type": "Offer",
              position: idx + 1,
              itemOffered: {
                "@type": "Service",
                name: srv.title,
                description: `${srv.summary} Typical range: ${srv.usdRange} / ${srv.bdtRange}.`,
              },
            })),
            ...PRICING_PACKAGES.map((pkg, idx) => ({
              "@type": "Offer",
              position: SERVICES_LIST.length + idx + 1,
              priceCurrency: "USD",
              priceSpecification: {
                "@type": "PriceSpecification",
                minPrice: pkg.tiers[0]?.usdAmount,
                maxPrice: pkg.tiers[pkg.tiers.length - 1]?.usdAmount,
                priceCurrency: "USD",
              },
              itemOffered: {
                "@type": "Service",
                name: pkg.name,
                description: pkg.summary,
              },
            })),
          ],
        },
      },
      {
        "@type": "Person",
        "@id": `${SITE_URL}/#person`,
        name: "Ryan Zannah",
        jobTitle: "Founder & CEO",
        url: FOUNDER_URL,
        image: `${SITE_URL}/team/ryan-zannah.jpg`,
        worksFor: {
          "@type": "Organization",
          "@id": `${PARENT_ORG_URL}/#organization`,
          name: "QORVAYN",
          url: PARENT_ORG_URL,
        },
        sameAs: FOUNDER_SAME_AS,
      },
      {
        "@type": "ItemList",
        "@id": `${SITE_URL}/#portfolio`,
        name: "Qorvaynology Shipped Products & Ventures",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            item: {
              "@type": "SoftwareApplication",
              name: "Orbyn",
              url: "https://orbyn-drab.vercel.app",
              applicationCategory: "SocialNetworkingApplication",
              operatingSystem: "Web",
              description:
                "Private shared space for long-distance couples with 24h dual-timezone dial, live presence, voice notes, shared memories, AI date planner, and two-person photobooth.",
              creator: {
                "@id": `${SITE_URL}/#organization`,
              },
            },
          },
          {
            "@type": "ListItem",
            position: 2,
            item: {
              "@type": "WebSite",
              name: "SnowVayn",
              url: "https://snowvayn.shop",
              description:
                "Dual-season apparel brand and adaptive storefront built by the QORVAYN product team.",
              creator: {
                "@id": `${SITE_URL}/#organization`,
              },
            },
          },
          {
            "@type": "ListItem",
            position: 3,
            item: {
              "@type": "WebSite",
              name: "QORVAYN",
              url: PARENT_ORG_URL,
              description:
                "Parent technology company founded 10 March 2026 in Bangladesh, uniting RYNEKA, eSkypixx, GoalWear, Orbyn, SnowVayn, and Qorvaynology.",
              creator: {
                "@id": `${SITE_URL}/#organization`,
              },
            },
          },
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: BRAND_NAME,
        description: homeSeo.description,
        publisher: {
          "@id": `${SITE_URL}/#organization`,
        },
        inLanguage: "en-US",
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${SITE_URL}/#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: SITE_URL,
          },
        ],
      },
      {
        "@type": "WebPage",
        "@id": `${SITE_URL}/#webpage`,
        url: SITE_URL,
        name: homeSeo.title,
        description: homeSeo.description,
        datePublished: "2026-11-18",
        dateModified: homeSeo.lastModified,
        isPartOf: {
          "@id": `${SITE_URL}/#website`,
        },
        about: {
          "@id": `${SITE_URL}/#organization`,
        },
        breadcrumb: {
          "@id": `${SITE_URL}/#breadcrumb`,
        },
        primaryImageOfPage: {
          "@type": "ImageObject",
          url: `${SITE_URL}/og-image.png`,
          width: 1200,
          height: 630,
        },
        hasPart: videoNodes.map((v) => ({ "@id": v["@id"] })),
        inLanguage: "en-US",
      },
      ...videoNodes,
      ...insightNodes,
      {
        "@type": "FAQPage",
        "@id": `${SITE_URL}/#faq`,
        mainEntity: FAQ_ITEMS.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
    ],
  };
}
