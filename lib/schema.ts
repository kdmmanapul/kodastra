/**
 * JSON-LD (schema.org) builders. Entities share stable @ids, so the
 * Organization and WebSite declared once in the root layout are referenced -
 * not repeated - by every page's graph.
 */
import { PROJECTS, isLive, type Project } from "@/lib/projects";
import {
  SERVICE_LIST,
  lowestOffer,
  packagePrice,
  startersOf,
  type Service,
} from "@/lib/services";
import { FAQ, SITE, TECHNOLOGIES, absoluteUrl } from "@/lib/site";

const ORG_ID = absoluteUrl("/#organization");
const WEBSITE_ID = absoluteUrl("/#website");

type Thing = Record<string, unknown>;

const serviceId = (s: Service) => `${absoluteUrl(`/services/${s.slug}`)}#service`;

export const graph = (...nodes: Thing[]) => ({
  "@context": "https://schema.org",
  "@graph": nodes,
});

export const organization = (): Thing => ({
  "@type": "Organization",
  "@id": ORG_ID,
  name: SITE.name,
  alternateName: "KODASTRA",
  url: SITE.url,
  logo: {
    "@type": "ImageObject",
    url: absoluteUrl("/icon-512.png"),
    width: 512,
    height: 512,
  },
  description: SITE.description,
  knowsAbout: [...SERVICE_LIST.map((s) => s.title), ...TECHNOLOGIES],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Kodastra services",
    itemListElement: SERVICE_LIST.map((s) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        "@id": serviceId(s),
        name: s.title,
        description: s.short,
        url: absoluteUrl(`/services/${s.slug}`),
        provider: { "@id": ORG_ID },
      },
    })),
  },
});

export const website = (): Thing => ({
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  url: SITE.url,
  name: SITE.name,
  description: SITE.description,
  inLanguage: "en",
  publisher: { "@id": ORG_ID },
});

/** Home: the work index as an ItemList, plus the FAQ. */
export const homePage = (): Thing[] => [
  {
    "@type": "CollectionPage",
    "@id": absoluteUrl("/#webpage"),
    url: SITE.url,
    name: SITE.title,
    description: SITE.description,
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": ORG_ID },
    mainEntity: {
      "@type": "ItemList",
      name: "Selected work",
      itemListElement: PROJECTS.map((p, i) => ({
        "@type": "ListItem",
        position: i + 1,
        url: absoluteUrl(`/work/${p.slug}`),
        name: p.full,
      })),
    },
  },
  {
    "@type": "FAQPage",
    "@id": absoluteUrl("/#faq"),
    mainEntity: FAQ.map(({ q, a }) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  },
];

/** Case study: the project as a CreativeWork, plus breadcrumbs. */
export const caseStudy = (p: Project): Thing[] => {
  const url = absoluteUrl(`/work/${p.slug}`);
  return [
    {
      "@type": "CreativeWork",
      "@id": `${url}#work`,
      name: p.full,
      alternateName: p.name,
      headline: p.tagline,
      description: p.summary,
      url,
      image: [`${url}/opengraph-image`, absoluteUrl(p.shot.src)],
      keywords: [...p.tags, ...p.stack].join(", "),
      creativeWorkStatus: isLive(p) ? "Live product" : "Concept build",
      ...(p.year && { dateCreated: p.year }),
      ...(p.links && { sameAs: p.links.map((l) => l.href) }),
      creator: { "@id": ORG_ID },
      isPartOf: { "@id": WEBSITE_ID },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Work", item: SITE.url },
        { "@type": "ListItem", position: 2, name: p.full, item: url },
      ],
    },
  ];
};

/** Service page: the service with its price tiers, breadcrumbs and its FAQ. */
export const servicePage = (s: Service): Thing[] => {
  const url = absoluteUrl(`/services/${s.slug}`);
  return [
    {
      "@type": "Service",
      "@id": serviceId(s),
      name: s.title,
      serviceType: s.title,
      description: s.intro,
      url,
      provider: { "@id": ORG_ID },
      isPartOf: { "@id": WEBSITE_ID },
      offers: {
        "@type": "AggregateOffer",
        priceCurrency: "USD",
        // the cheapest thing on the page, which may be a sprint
        lowPrice: lowestOffer(s),
        offerCount: s.tiers.length + startersOf(s).length,
        offers: [
          ...s.tiers.map((t) => ({
            "@type": "Offer",
            name: t.name,
            description: t.includes,
            priceSpecification: {
              "@type": "PriceSpecification",
              priceCurrency: "USD",
              minPrice: t.from,
              ...(t.to && { maxPrice: t.to }),
            },
          })),
          ...startersOf(s).map(({ pkg, text }) => ({
            "@type": "Offer",
            name: pkg.name,
            description: text,
            priceSpecification: {
              "@type": "PriceSpecification",
              priceCurrency: "USD",
              minPrice: packagePrice(pkg),
            },
          })),
        ],
      },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Services", item: absoluteUrl("/services") },
        { "@type": "ListItem", position: 2, name: s.title, item: url },
      ],
    },
    {
      "@type": "FAQPage",
      "@id": `${url}#faq`,
      mainEntity: s.faq.map(({ q, a }) => ({
        "@type": "Question",
        name: q,
        acceptedAnswer: { "@type": "Answer", text: a },
      })),
    },
  ];
};

/** /services: every service as an ordered list, each pointing at its own page. */
export const servicesIndex = (): Thing[] => [
  {
    "@type": "CollectionPage",
    "@id": absoluteUrl("/services#webpage"),
    url: absoluteUrl("/services"),
    name: "Services and pricing",
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": ORG_ID },
    mainEntity: {
      "@type": "ItemList",
      name: "Kodastra services",
      itemListElement: SERVICE_LIST.map((s, i) => ({
        "@type": "ListItem",
        position: i + 1,
        url: absoluteUrl(`/services/${s.slug}`),
        name: s.title,
      })),
    },
  },
  {
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE.url },
      { "@type": "ListItem", position: 2, name: "Services", item: absoluteUrl("/services") },
    ],
  },
];
