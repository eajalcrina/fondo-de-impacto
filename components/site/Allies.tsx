import Image from "next/image";
import { dic, type Lang } from "@/lib/i18n";


/** [nombre, archivo en /public/aliados, ancho, alto] */
type Logo = [string, string, number, number, string?];

function grupos(lang: Lang): { titulo: string; logos: Logo[] }[] {
  const g = dic(lang).comun.aliados;
  return [
  {
    titulo: g.cooperacion,
    logos: [
      ["BID", "bid.svg", 100, 38, "IDB"],
      ["GIZ", "giz.svg", 207, 170],
      ["Unión Europea", "union-europea.svg", 161, 48, "European Union"],
      ["WWF", "wwf.png", 84, 125],
      ["Conservation International", "conservation-international.png", 500, 160],
      ["Green Climate Fund", "green-climate-fund.svg", 102, 40],
    ],
  },
  {
    titulo: g.academia,
    logos: [
      ["MIT", "mit.svg", 321, 166],
      ["Singularity University", "singularity-university.svg", 134, 32],
      ["IMD", "imd.png", 376, 138],
      ["Tecnológico de Monterrey", "tec-de-monterrey.svg", 96, 25],
      ["University of the Arts London", "ual.svg", 94, 42],
      ["Wyss Academy for Nature", "wyss-academy.svg", 103, 103],
    ],
  },
  {
    titulo: g.redes,
    logos: [
      ["NESsT", "nesst.png", 292, 160],
      ["ImpactAlpha", "impactalpha.svg", 318, 39],
      ["elea", "elea.svg", 62, 22],
      ["Beneficial Returns", "beneficial-returns.png", 350, 106],
      ["Amazonia Impact Ventures (AIV)", "aiv.png", 720, 135],
      ["C Minds, impulsor de NaturaTech LAC", "c-minds.svg", 165, 48, "C Minds, the organization behind NaturaTech LAC"],
    ],
  },
  {
    titulo: g.publico,
    logos: [
      ["Ministerio de la Producción del Perú", "produce.png", 697, 134, "Peru’s Ministry of Production"],
      ["Ministerio del Ambiente del Perú", "minam.png", 268, 56, "Peru’s Ministry of the Environment"],
      ["PromPerú", "promperu.png", 372, 160],
      ["ProInnóvate", "proinnovate.png", 541, 160],
      ["Sociedad Nacional de Industrias", "sni.png", 238, 160, "National Society of Industries (SNI)"],
      ["Instituto Nacional de Calidad (INACAL)", "inacal.png", 256, 85, "National Quality Institute (INACAL)"],
    ],
  },
  ];
}

/** Instituciones con las que ha trabajado Redesign Lab, agrupadas, todos a la misma altura y en escala de grises hasta pasar el cursor. */
export function Allies({ lang = "es" }: { lang?: Lang }) {
  const GRUPOS = grupos(lang);
  return (
    <div className="cols-4 allies">
      {GRUPOS.map((grupo) => (
        <div key={grupo.titulo}>
          <h3>{grupo.titulo}</h3>
          <ul>
            {grupo.logos.map(([es, archivo, w, h, en]) => {
              const nombre = lang === "en" && en ? en : es;
              return (
              <li key={archivo} title={nombre}>
                <Image src={`/aliados/${archivo}`} alt={nombre} width={w} height={h} unoptimized loading="lazy" style={{ height: w / h < 1.6 ? "var(--logo-alto-cuadrado)" : "var(--logo-alto)" }} />
              </li>
              );
            })}
          </ul>
        </div>
      ))}
    </div>
  );
}
