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
  title: { default: "Capital for Latin America’s impact companies | Fondo de Impacto", template: "%s | Fondo de Impacto" },
  description: "We prepare impact companies in Latin America to raise capital and introduce them to more than 50 funds through the Bootcamp and the Investment Passport.",
  ...enlaces("en", "/"),
};

/** Sitio en inglés: layout raíz con lang="en", servido así desde el servidor. */
export default function EnLayout({ children }: { children: React.ReactNode }) {
  return (
    <Documento lang="en">
      <Nav />
      <main>{children}</main>
      <Footer lang="en" />
      <Motion />
      <Analytics />
      <script type="application/ld+json" dangerouslySetInnerHTML={ld(jsonLd("en"))} />
    </Documento>
  );
}
