import type { Metadata } from "next";
import { Nosotros, META } from "@/components/paginas/Nosotros";
import { enlaces } from "@/lib/i18n";

export const metadata: Metadata = { ...META.es, ...enlaces("es", "/nosotros") };

export default function Page() {
  return <Nosotros lang="es" />;
}
