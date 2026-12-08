import type { Metadata } from "next";
import { Pasaporte, META } from "@/components/paginas/Pasaporte";
import { enlaces } from "@/lib/i18n";

export const metadata: Metadata = { ...META.en, ...enlaces("en", "/pasaporte") };

export default function Page() {
  return <Pasaporte lang="en" />;
}
