import { BRAND } from "./brand";

export const SITE_URL = "https://allanbicklocacoes.com.br";

export const pages = [
  { path: "/", label: "Início", priority: "1.0", changefreq: "weekly" },
  { path: "/nosso-trabalho", label: "Nosso Trabalho", priority: "0.8", changefreq: "monthly" },
  { path: "/contato", label: "Contato", priority: "0.9", changefreq: "monthly" },
  { path: "/trabalhe-conosco", label: "Trabalhe Conosco", priority: "0.5", changefreq: "monthly" },
] as const;

const BUSINESS_ID = `${SITE_URL}/#empresa`;

const services = [
  "Locação de sonorização",
  "Locação de painel de LED",
  "Locação de estrutura Q30 para palco",
  "Locação de tendas 5x5 e 10x10",
  "Locação de mobiliário para eventos",
  "Locação de banheiros de luxo",
  "Locação de banheiros químicos",
  "Locação de disciplinadores e grades",
  "Locação de mobiliário corporativo",
];

const jsonLd = (data: Record<string, unknown>) => ({
  type: "application/ld+json",
  children: JSON.stringify({ "@context": "https://schema.org", ...data }),
});

export const businessSchema = jsonLd({
  "@type": "LocalBusiness",
  "@id": BUSINESS_ID,
  name: BRAND.fullName,
  alternateName: [BRAND.name, "Allanbick"],
  url: `${SITE_URL}/`,
  logo: BRAND.logo,
  image: BRAND.logo,
  description:
    "Locação para eventos e obras em Barreiras-BA e região: sonorização, painel de LED, estrutura Q30, tendas 5x5 e 10x10, banheiros químicos e de luxo, mobiliário e disciplinadores.",
  telephone: `+${BRAND.phoneRaw}`,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Barreiras",
    addressRegion: "BA",
    addressCountry: "BR",
  },
  areaServed: [
    { "@type": "City", name: "Barreiras" },
    { "@type": "AdministrativeArea", name: "Oeste da Bahia" },
  ],
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    opens: "08:00",
    closes: "18:00",
  },
  sameAs: [BRAND.instagram],
  knowsAbout: [
    "Locação para eventos",
    "Banheiro químico",
    "Banheiro de luxo",
    "Tendas para eventos",
    "Sonorização de eventos",
    "Painel de LED",
    "Estrutura de palco",
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Locação para eventos e obras",
    itemListElement: services.map((name) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name, areaServed: "Barreiras-BA e região" },
    })),
  },
});

type PageSeo = {
  path: (typeof pages)[number]["path"];
  title: string;
  description: string;
  image?: string;
};

export function pageHead({ path, title, description, image = BRAND.logo }: PageSeo) {
  const url = `${SITE_URL}${path}`;
  const label = pages.find((p) => p.path === path)?.label ?? title;

  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: url },
      { property: "og:image", content: image },
      { property: "og:image:alt", content: title },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: image },
    ],
    links: [{ rel: "canonical", href: url }],
    scripts:
      path === "/"
        ? []
        : [
            jsonLd({
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Início", item: `${SITE_URL}/` },
                { "@type": "ListItem", position: 2, name: label, item: url },
              ],
            }),
          ],
  };
}
