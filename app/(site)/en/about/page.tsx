import type { Metadata } from "next";
import { Nosotros, META } from "@/components/paginas/Nosotros";
import { enlaces } from "@/lib/i18n";

export const metadata: Metadata = { ...META.en, ...enlaces("en", "/nosotros") };

export default function Page() {
  return <Nosotros lang="en" />;
}
