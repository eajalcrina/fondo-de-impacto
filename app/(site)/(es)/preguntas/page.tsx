import type { Metadata } from "next";
import { Preguntas, META } from "@/components/paginas/Preguntas";
import { enlacesEs } from "@/lib/i18n";

export const metadata: Metadata = { ...META, ...enlacesEs("/preguntas") };

export default function Page() {
  return <Preguntas />;
}
