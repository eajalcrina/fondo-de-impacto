import Link from "next/link";
import { Hero } from "@/components/site/Hero";
import { Words } from "@/components/site/Words";
import { SITE } from "@/lib/site";
import { ld, migas } from "@/lib/jsonld";
import { PREGUNTAS, preguntaHref } from "@/lib/preguntas";

export const META = {
  title: "Preguntas sobre capital para empresas",
  description: "Respuestas con cifras y fuentes sobre cómo financiar una empresa de impacto en América Latina: montos, tipos de capital, países y qué preparar antes.",
};

/** Índice de preguntas: cada una con su respuesta corta. */
export function Preguntas() {
  return (
    <div className="portada oscuro interior">
      <script type="application/ld+json" dangerouslySetInnerHTML={ld(migas("es", "/preguntas", "Preguntas"))} />
      <script type="application/ld+json" dangerouslySetInnerHTML={ld({
        "@context": "https://schema.org", "@type": "CollectionPage", "@id": `${SITE.url}/preguntas#coleccion`,
        name: META.title, url: `${SITE.url}/preguntas`, inLanguage: "es-PE", publisher: { "@id": `${SITE.url}/#organization` },
        hasPart: PREGUNTAS.map((p) => ({ "@type": "Article", headline: p.pregunta, url: `${SITE.url}${preguntaHref(p.slug)}` })),
      })} />
      <Hero slides={[{ src: "/img/rl/productor.jpg", cap: "Productor conversando bajo un techo de palma" }]}>
        <span className="eyebrow">Preguntas</span>
        <Words as="h1" className="d1" text="Preguntas sobre capital para empresas de impacto" />
      </Hero>
      <section className="seccion"><div className="wrap">
        <ul className="preguntas-lista">
          {PREGUNTAS.map((p) => (
            <li key={p.slug} className="tarjeta">
              <span className="tarjeta-r">{p.tema}</span>
              <h2 className="tarjeta-t"><Link href={preguntaHref(p.slug)}>{p.pregunta}</Link></h2>
              <p className="tarjeta-x">{p.respuesta[0]}</p>
            </li>
          ))}
        </ul>
      </div></section>
    </div>
  );
}
