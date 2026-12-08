import { EQUIPO, SITE, type Persona } from "./site";
import { ruta, type Lang } from "./i18n";

/** Definición de la organización, la misma en datos estructurados y llms.txt. */
export const DEFINICION = {
  es: "Fondo de Impacto es el brazo de capital de Redesign Lab. Prepara a empresas de impacto de Perú y Colombia para levantar capital, las presenta a una red de más de 50 fondos de impacto y financia directamente a las que ya tienen historial de repago.",
  en: "Fondo de Impacto is the capital arm of Redesign Lab. It prepares impact companies in Peru and Colombia to raise capital, introduces them to a network of more than 50 impact funds and directly finances those with a repayment track record.",
};

const slug = (n: string) => n.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-");

function persona(p: Persona, lang: Lang) {
  return {
    "@type": "Person",
    "@id": p.web ? `${p.webInicio ?? p.web}/#person` : `${SITE.url}/nosotros#${slug(p.nombre)}`,
    name: p.nombre,
    url: (lang === "en" && p.webEn) || p.web || `${SITE.url}${ruta(lang, "/nosotros")}`,
    image: p.imagenWeb ?? `${SITE.url}${p.foto}`,
    jobTitle: lang === "en" ? p.en.cargo : p.cargo,
    worksFor: { "@id": `${SITE.url}/#organization` },
    sameAs: [p.web, p.webInicio, p.linkedin, ...(p.perfiles ?? [])].filter(Boolean),
  };
}

/** Grafo de la organización, el sitio y el equipo en el idioma de la página. */
export function jsonLd(lang: Lang) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE.url}/#organization`,
        name: "Fondo de Impacto",
        url: SITE.url,
        logo: `${SITE.url}/brand/logo-full-dark.png`,
        email: SITE.email,
        description: DEFINICION[lang],
        areaServed: lang === "en" ? ["Peru", "Colombia"] : ["Perú", "Colombia"],
        parentOrganization: { "@type": "Organization", "@id": "https://redesignlab.org/#organization", name: "Redesign Lab", url: "https://redesignlab.org" },
        founder: EQUIPO.slice(0, 2).map((p) => ({ "@id": persona(p, lang)["@id"] })),
        employee: EQUIPO.map((p) => persona(p, lang)),
      },
      { "@type": "WebSite", "@id": `${SITE.url}/#website`, url: SITE.url, name: "Fondo de Impacto", inLanguage: ["es-PE", "en"], publisher: { "@id": `${SITE.url}/#organization` } },
    ],
  };
}

/** Migas para páginas interiores. */
export function migas(lang: Lang, rutaEs: string, nombre: string) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: lang === "en" ? "Home" : "Inicio", item: `${SITE.url}${ruta(lang, "/")}` },
      { "@type": "ListItem", position: 2, name: nombre, item: `${SITE.url}${ruta(lang, rutaEs)}` },
    ],
  };
}

/** Etiqueta script para incrustar un objeto JSON-LD. */
export function ld(obj: object) {
  return { __html: JSON.stringify(obj) };
}
