import type { Metadata } from "next";
import "../site.css";
import { Documento } from "@/components/base/Documento";
import { Nav } from "@/components/site/Nav";
import { Footer } from "@/components/site/Footer";
import { Motion } from "@/components/site/Motion";
import { Analytics } from "@/components/site/Analytics";
import { jsonLd, ld } from "@/lib/jsonld";
import { enlaces } from "@/lib/i18n";

export const metadata: Metadata = {
  metadataBase: new URL("https://fondodeimpacto.pe"),
  title: { default: "Capital para empresas de impacto de América Latina | Fondo de Impacto", template: "%s | Fondo de Impacto" },
  description: "Preparamos a empresas de impacto de América Latina para levantar capital y las presentamos a más de 50 fondos con el Bootcamp y el Pasaporte de Inversión.",
  ...enlaces("es", "/"),
};

/** Sitio en español: layout raíz con lang="es". */
export default function EsLayout({ children }: { children: React.ReactNode }) {
  return (
    <Documento lang="es">
      <Nav />
      <main>{children}</main>
      <Footer lang="es" />
      <Motion />
      <Analytics />
      <script type="application/ld+json" dangerouslySetInnerHTML={ld(jsonLd("es"))} />
    </Documento>
  );
}
