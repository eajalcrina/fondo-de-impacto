import type { Metadata } from "next";
import { Inversionistas, META } from "@/components/paginas/Inversionistas";
import { enlaces } from "@/lib/i18n";

export const metadata: Metadata = { ...META.es, ...enlaces("es", "/inversionistas") };

export default function Page() {
  return <Inversionistas lang="es" />;
}
