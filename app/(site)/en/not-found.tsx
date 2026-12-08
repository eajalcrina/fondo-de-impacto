import type { Metadata } from "next";
import { NoEncontrada } from "@/components/paginas/NoEncontrada";

export const metadata: Metadata = { title: "Page not found", robots: { index: false, follow: true } };

export default function NotFound() {
  return <NoEncontrada lang="en" />;
}
