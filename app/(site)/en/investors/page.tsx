import type { Metadata } from "next";
import { Inversionistas, META } from "@/components/paginas/Inversionistas";
import { enlaces } from "@/lib/i18n";

export const metadata: Metadata = { ...META.en, ...enlaces("en", "/inversionistas") };

export default function Page() {
  return <Inversionistas lang="en" />;
}
