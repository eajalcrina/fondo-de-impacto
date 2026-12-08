import type { Metadata } from "next";
import { Privacidad, META } from "@/components/paginas/Privacidad";
import { enlaces } from "@/lib/i18n";

export const metadata: Metadata = { ...META.en, ...enlaces("en", "/privacidad") };

export default function Page() {
  return <Privacidad lang="en" />;
}
