import type { Metadata } from "next";
import { Portafolio } from "@/components/paginas/Portafolio";
import { dic, enlaces } from "@/lib/i18n";

export const metadata: Metadata = { title: "Portfolio", description: dic("en").portafolio.meta, ...enlaces("en", "/portafolio") };

export default function Page() {
  return <Portafolio lang="en" />;
}
