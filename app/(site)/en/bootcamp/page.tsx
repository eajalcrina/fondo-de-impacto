import type { Metadata } from "next";
import { Bootcamp, META } from "@/components/paginas/Bootcamp";
import { enlaces } from "@/lib/i18n";

export const metadata: Metadata = { ...META.en, ...enlaces("en", "/bootcamp") };

export default function Page() {
  return <Bootcamp lang="en" />;
}
