import type { Metadata } from "next";
import { Inicio } from "@/components/paginas/Inicio";
import { dic, enlaces } from "@/lib/i18n";

export const metadata: Metadata = { description: dic("en").inicio.meta, ...enlaces("en", "/") };

export default function Page() {
  return <Inicio lang="en" />;
}
