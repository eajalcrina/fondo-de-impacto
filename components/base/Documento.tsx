import { Montserrat, Open_Sans } from "next/font/google";
import { CONSENT_DEFAULT } from "@/lib/consent";

/** Una sola familia, como la referencia (fosterandpartners.com): 500 en títulos, 300 para leer. */
const sans = Open_Sans({
  subsets: ["latin", "latin-ext"],
  weight: ["300", "400", "500", "600"],
  style: ["normal"],
  variable: "--font-sans",
  display: "swap",
});

/** Solo para el nombre del logo, como el original: Montserrat 400. */
const logo = Montserrat({ subsets: ["latin"], weight: ["400"], variable: "--font-logo", display: "swap" });

/**
 * Documento HTML de cada rama del sitio. Cada idioma tiene su layout raíz, así el atributo lang
 * sale correcto desde el servidor y las páginas siguen siendo estáticas.
 */
export function Documento({ lang, children }: { lang: "es" | "en"; children: React.ReactNode }) {
  return (
    <html lang={lang} className={`${sans.variable} ${logo.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: CONSENT_DEFAULT }} />
      </head>
      <body id="top">{children}</body>
    </html>
  );
}
