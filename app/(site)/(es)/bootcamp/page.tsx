import type { Metadata } from "next";
import { Bootcamp, META } from "@/components/paginas/Bootcamp";
import { enlaces } from "@/lib/i18n";

export const metadata: Metadata = { ...META.es, ...enlaces("es", "/bootcamp") };

export default function Page() {
  return <Bootcamp lang="es" />;
}
