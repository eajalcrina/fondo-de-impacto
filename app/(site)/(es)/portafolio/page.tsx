import type { Metadata } from "next";
import { Portafolio } from "@/components/paginas/Portafolio";
import { dic, enlaces } from "@/lib/i18n";

export const metadata: Metadata = { title: "Portafolio", description: dic("es").portafolio.meta, ...enlaces("es", "/portafolio") };

export default function Page() {
  return <Portafolio lang="es" />;
}
