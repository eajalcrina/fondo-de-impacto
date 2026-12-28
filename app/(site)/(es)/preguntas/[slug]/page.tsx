import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Pregunta } from "@/components/paginas/Pregunta";
import { enlacesEs } from "@/lib/i18n";
import { PREGUNTAS, preguntaHref } from "@/lib/preguntas";

type Props = { params: { slug: string } };

const buscar = (slug: string) => PREGUNTAS.find((p) => p.slug === slug);

export const dynamicParams = false;

export function generateStaticParams() {
  return PREGUNTAS.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const p = buscar(params.slug);
  if (!p) return {};
  const e = enlacesEs(preguntaHref(p.slug));
  return { title: p.titulo, description: p.descripcion, ...e, openGraph: { ...e.openGraph, type: "article" } };
}

export default function Page({ params }: Props) {
  const p = buscar(params.slug);
  if (!p) notFound();
  return <Pregunta p={p} />;
}
