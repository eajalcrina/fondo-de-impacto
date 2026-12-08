import type { MetadataRoute } from "next";
import { ruta } from "@/lib/i18n";

const BASE = "https://fondodeimpacto.pe";
/** Fecha de la última revisión de contenido; se actualiza a mano al cambiar las páginas. */
const MODIFICADO = "2026-12-07";
const RUTAS = ["/", "/empresas", "/bootcamp", "/pasaporte", "/inversionistas", "/portafolio", "/nosotros", "/privacidad"];

/** Cada página en español y en inglés, con sus pares de idioma. */
export default function sitemap(): MetadataRoute.Sitemap {
  return RUTAS.flatMap((r) => {
    const es = `${BASE}${r === "/" ? "" : r}`;
    const languages = { "es-PE": es, en: `${BASE}${ruta("en", r)}`, "x-default": es };
    return [
      { url: es, lastModified: MODIFICADO, alternates: { languages } },
      { url: languages.en, lastModified: MODIFICADO, alternates: { languages } },
    ];
  });
}
