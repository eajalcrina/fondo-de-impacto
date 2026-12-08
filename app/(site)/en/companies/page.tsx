import type { Metadata } from "next";
import { Empresas, META } from "@/components/paginas/Empresas";
import { enlaces } from "@/lib/i18n";

export const metadata: Metadata = { ...META.en, ...enlaces("en", "/empresas") };

export default function Page() {
  return <Empresas lang="en" />;
}
