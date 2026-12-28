import fuentes from "@/lib/fuentes.json";
import { SITE, EQUIPO, PORTAFOLIO } from "@/lib/site";
import { dic } from "@/lib/i18n";
import { DEFINICION } from "@/lib/jsonld";
import { PREGUNTAS, preguntaHref } from "@/lib/preguntas";

export const dynamic = "force-static";

/** Resumen para asistentes de IA, armado solo con datos publicados en el sitio. */
export function GET() {
  const c = SITE.cohorte;
  const F = fuentes as { t: string[]; a: number }[];
  const cifras = dic("es").inicio.cifras.items.map((i) => `- ${i.mas ? "Más de " : ""}${i.valor.replace(/ /g, " ")} ${i.texto}`).join("\n");
  const crecimiento = dic("es").portafolio.cifras.find((x) => x.valor.includes("%"));
  const txt = `# Fondo de Impacto

> ${DEFINICION.es}

Opera desde Lima, Perú, y Bogotá, Colombia. Contacto: ${SITE.email}. El sitio es informativo y no constituye una oferta pública de valores.

## Datos clave

${cifras}
${crecimiento ? `- ${crecimiento.valor} de ${crecimiento.texto}\n` : ""}- ${F.length} fuentes de capital de impacto mapeadas en América Latina (base propia con fuentes públicas): ${F.filter((f) => f.t.includes("nr")).length} con capital no reembolsable, ${F.filter((f) => f.t.includes("de")).length} con deuda de impacto o garantías y ${F.filter((f) => f.a === 1).length} con postulación abierta
- Bootcamp de Levantamiento de Capital, ${c.nombre.toLowerCase()}: inicio ${c.inicio.toLowerCase()}, 8 semanas, virtual y 1:1, ${c.cupos} cupos, ${c.precio}
- Pasaporte de Inversión: sin costo para la empresa; para empresas de impacto con operaciones en América Latina y al menos 12 meses de ventas
- Portafolio: ${PORTAFOLIO.map((p) => `${p.nombre} (${p.que.toLowerCase()})`).join(", ")}
- Equipo: ${EQUIPO.map((p) => `${p.nombre}, ${p.cargo}`).join("; ")}

## Páginas

- [Para empresas](${SITE.url}/empresas): preparación para levantar capital y financiamiento directo
- [Bootcamp de Levantamiento de Capital](${SITE.url}/bootcamp): programa, fechas, precio y postulación
- [Pasaporte de Inversión](${SITE.url}/pasaporte): perfil único, buscador de fondos y mapa de fuentes de capital
- [Inversionistas](${SITE.url}/inversionistas): tesis, estructura de la inversión, riesgos y proceso
- [Portafolio](${SITE.url}/portafolio): empresas y resultados
- [Nosotros](${SITE.url}/nosotros): Redesign Lab y el equipo

## Preguntas

${PREGUNTAS.map((p) => `- [${p.pregunta}](${SITE.url}${preguntaHref(p.slug)}): ${p.respuesta.join(" ")}`).join("\n")}

## Optional

- [English version](${SITE.url}/en)
- [Política de privacidad](${SITE.url}/privacidad)
- [Redesign Lab](https://redesignlab.org)
`;
  return new Response(txt, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
