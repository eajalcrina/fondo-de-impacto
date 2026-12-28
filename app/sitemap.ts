import type { MetadataRoute } from "next";
import { ruta } from "@/lib/i18n";
import { PREGUNTAS, preguntaHref } from "@/lib/preguntas";

const BASE = "https://fondodeimpacto.pe";
/** Fecha de la última revisión de contenido; se actualiza a mano al cambiar las páginas. */
const MODIFICADO = "2026-12-07";
const RUTAS = ["/", "/empresas", "/bootcamp", "/pasaporte", "/inversionistas", "/portafolio", "/nosotros", "/privacidad"];

/** Cada página en español y en inglés, con sus pares de idioma. */
export default function sitemap(): MetadataRoute.Sitemap {
  const paginas = RUTAS.flatMap((r) => {
    const es = `${BASE}${r === "/" ? "" : r}`;
    const languages = { "es-PE": es, en: `${BASE}${ruta("en", r)}`, "x-default": es };
    return [
      { url: es, lastModified: MODIFICADO, alternates: { languages } },
      { url: languages.en, lastModified: MODIFICADO, alternates: { languages } },
    ];
  });
  /* Preguntas: solo en español, con la fecha de cada página */
  const fechas = PREGUNTAS.map((p) => p.actualizado).sort();
  return [
    ...paginas,
    { url: `${BASE}/preguntas`, lastModified: fechas[fechas.length - 1] },
    ...PREGUNTAS.map((p) => ({ url: `${BASE}${preguntaHref(p.slug)}`, lastModified: p.actualizado })),
  ];
}
