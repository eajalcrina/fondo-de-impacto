import { Fragment } from "react";
import Link from "next/link";
import { Hero } from "@/components/site/Hero";
import { Words } from "@/components/site/Words";
import { EQUIPO, SITE } from "@/lib/site";
import { ld } from "@/lib/jsonld";
import { preguntaHref, type Bloque, type Pregunta as Datos } from "@/lib/preguntas";

const fecha = (iso: string) => new Date(`${iso}T12:00:00Z`).toLocaleDateString("es-PE", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

/** Texto con enlaces de la forma [texto](url). */
function Rico({ texto }: { texto: string }) {
  return (
    <>
      {texto.split(/(\[[^\]]+\]\([^)]+\))/).map((x, i) => {
        const m = x.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
        return m ? <a key={i} href={m[2]}>{m[1]}</a> : <Fragment key={i}>{x}</Fragment>;
      })}
    </>
  );
}

function Vista({ b }: { b: Bloque }) {
  if (b.tipo === "h2") return <h2>{b.texto}</h2>;
  if (b.tipo === "p") return <p><Rico texto={b.texto} /></p>;
  if (b.tipo === "lista") return <ul>{b.items.map((x) => <li key={x}>{x}</li>)}</ul>;
  return (
    <div className="doc-tabla" role="region" aria-label={b.titulo} tabIndex={0}>
      <table className={b.numerica ? "numerica" : undefined}>
        <caption>{b.titulo}</caption>
        <thead><tr>{b.cabecera.map((c) => <th key={c} scope="col">{c}</th>)}</tr></thead>
        <tbody>
          {b.filas.map((f) => (
            <tr key={f[0]}>{f.map((c, i) => (i === 0 ? <th key={i} scope="row">{c}</th> : <td key={i}>{c}</td>))}</tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** Plantilla de cada pregunta: respuesta arriba, evidencia, preguntas frecuentes y fuentes. */
export function Pregunta({ p }: { p: Datos }) {
  const url = `${SITE.url}${preguntaHref(p.slug)}`;
  const eddie = EQUIPO[0];
  const autorId = `${eddie.web}/#person`;
  return (
    <div className="portada oscuro interior">
      <script type="application/ld+json" dangerouslySetInnerHTML={ld({
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "Article", "@id": `${url}#articulo`, headline: p.pregunta, description: p.respuesta.join(" "),
            image: `${SITE.url}${p.foto.src}`, datePublished: p.publicado, dateModified: p.actualizado,
            author: { "@type": "Person", "@id": autorId, name: eddie.nombre, url: eddie.web },
            publisher: { "@id": `${SITE.url}/#organization` }, inLanguage: "es-PE", mainEntityOfPage: url, url,
            isBasedOn: p.origen.url, citation: p.fuentes.flatMap((f) => (f.url ? [f.url] : [])),
          },
          {
            "@type": "FAQPage", "@id": `${url}#faq`, inLanguage: "es-PE",
            mainEntity: p.faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
          },
          {
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Inicio", item: SITE.url },
              { "@type": "ListItem", position: 2, name: "Preguntas", item: `${SITE.url}/preguntas` },
              { "@type": "ListItem", position: 3, name: p.pregunta, item: url },
            ],
          },
        ],
      })} />
      <Hero slides={[{ src: p.foto.src, cap: p.foto.alt }]}>
        <Link className="eyebrow" href="/preguntas">Preguntas</Link>
        <Words as="h1" className="d1" text={p.pregunta} />
        <p className="lead">{p.respuesta[0]}</p>
        <p className="lead">{p.respuesta[1]}</p>
        <p className="doc-autor">Por <a href={eddie.web}>{eddie.nombre}</a>. Actualizado el {fecha(p.actualizado)}</p>
      </Hero>

      <section className="seccion claro"><div className="wrap">
        <div className="doc">
          {p.bloques.map((b, i) => <Vista key={i} b={b} />)}
          <p className="doc-origen">Adaptado de la edición «{p.origen.titulo}» de Casos, el boletín de {eddie.nombre}, del {p.origen.fecha}. <a href={p.origen.url}>Leer la edición completa</a></p>
        </div>
      </div></section>

      <section className="seccion"><div className="wrap">
        <h2 className="d2 seccion-titulo">Preguntas frecuentes</h2>
        <div className="tarjetas">
          {p.faq.map(([q, a]) => <article key={q} className="tarjeta"><h3 className="tarjeta-t">{q}</h3><p className="tarjeta-x">{a}</p></article>)}
        </div>
      </div></section>

      <section className="seccion"><div className="wrap doc-pie">
        <div>
          <h2 className="d3">Fuentes</h2>
          <ul>{p.fuentes.map((f) => <li key={f.texto}>{f.texto}{f.url && <> <a href={f.url}>Ver fuente</a></>}</li>)}</ul>
        </div>
        <div>
          <h2 className="d3">Para seguir</h2>
          <ul>{p.relacionadas.map((r) => <li key={r.href}><Link href={r.href}>{r.texto}</Link></li>)}</ul>
        </div>
      </div></section>

      <section className="sec final"><div className="wrap">
        <Words as="h2" className="d2" text="¿Cuántas fuentes calzan con tu empresa?" />
        <div className="cta-row"><Link className="btn btn-p" href="/pasaporte#buscador">Usar el buscador</Link></div>
      </div></section>
    </div>
  );
}
