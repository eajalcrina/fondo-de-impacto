import type { Metadata } from "next";
import { Privacidad, META } from "@/components/paginas/Privacidad";
import { enlaces } from "@/lib/i18n";

export const metadata: Metadata = { ...META.es, ...enlaces("es", "/privacidad") };

export default function Page() {
  return <Privacidad lang="es" />;
}
