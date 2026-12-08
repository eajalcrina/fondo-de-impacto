import type { Metadata } from "next";
import { NoEncontrada } from "@/components/paginas/NoEncontrada";

export const metadata: Metadata = { title: "Página no encontrada", robots: { index: false, follow: true } };

export default function NotFound() {
  return <NoEncontrada lang="es" />;
}
