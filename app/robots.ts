import type { MetadataRoute } from "next";

/** Asistentes de IA que buscan y citan: se les permite leer el sitio, como a los buscadores. */
const IA = ["GPTBot", "OAI-SearchBot", "ChatGPT-User", "ClaudeBot", "Claude-User", "Claude-SearchBot", "PerplexityBot", "Perplexity-User", "Google-Extended"];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: ["/api/"] },
      { userAgent: IA, allow: "/", disallow: ["/api/"] },
    ],
    sitemap: "https://fondodeimpacto.pe/sitemap.xml",
  };
}
