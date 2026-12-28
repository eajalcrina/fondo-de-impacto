/**
 * Sección /preguntas: una página por pregunta, con la respuesta primero, la evidencia con su fuente y preguntas
 * frecuentes. Adapta ediciones del Substack de Eddie Ajalcriña (casos.eddieajalcrina.com). Cada pregunta tiene una
 * sola página en todas las webs del grupo.
 *
 * Una pregunta nueva es un objeto más en PREGUNTAS: el índice, la página, el sitemap y llms.txt salen de aquí.
 */
export type Bloque =
  | { tipo: "h2"; texto: string }
  /** Admite enlaces con la forma [texto](url). */
  | { tipo: "p"; texto: string }
  | { tipo: "lista"; items: string[] }
  | { tipo: "tabla"; titulo: string; cabecera: string[]; filas: string[][]; numerica?: boolean };

export type Pregunta = {
  slug: string;
  /** La pregunta tal como la escribe la gente; es el H1. */
  pregunta: string;
  /** Título para buscadores, de hasta 60 caracteres. */
  titulo: string;
  /** Descripción de 140 a 160 caracteres. */
  descripcion: string;
  /** La respuesta completa en dos frases. */
  respuesta: [string, string];
  /** Rótulo corto sobre el título. */
  tema: string;
  foto: { src: string; alt: string };
  publicado: string;
  actualizado: string;
  /** Edición del Substack de la que sale la página. */
  origen: { titulo: string; url: string; fecha: string };
  bloques: Bloque[];
  faq: [string, string][];
  fuentes: { texto: string; url?: string }[];
  relacionadas: { href: string; texto: string }[];
};

export const preguntaHref = (slug: string) => `/preguntas/${slug}`;

export const PREGUNTAS: Pregunta[] = [
  {
    slug: "financiamiento-montos-pequenos",
    pregunta: "¿Hay financiamiento para montos pequeños?",
    titulo: "¿Hay financiamiento para montos pequeños?",
    descripcion:
      "Sí. De 108 fuentes de América Latina que llegan a menos de USD 50 mil, 77 dan dinero no reembolsable y 25 crédito o inversión. Cifras por monto y por país.",
    respuesta: [
      "Sí, aunque por debajo de USD 50 mil la mayoría de las fuentes ofrece dinero no reembolsable, como concursos, capital semilla y programas públicos, y pocas prestan.",
      "De las 108 fuentes de nuestra base que llegan a ese tamaño en América Latina, 77 dan dinero que no se devuelve y 25 ofrecen crédito o inversión.",
    ],
    tema: "Financiamiento",
    foto: { src: "/img/rl/entrega-cosecha.jpg", alt: "Entrega de cosecha en el campo" },
    publicado: "2026-12-28",
    actualizado: "2026-12-28",
    origen: {
      titulo: "Para tickets chicos, el capital es casi todo donación",
      url: "https://casos.eddieajalcrina.com/p/para-tickets-chicos-el-capital-es",
      fecha: "18 de noviembre de 2026",
    },
    bloques: [
      { tipo: "h2", texto: "Cuántas fuentes hay según el monto" },
      {
        tipo: "p",
        texto:
          "Con corte al 28 de octubre de 2026, la base de Fondo de Impacto reúne 456 fuentes de capital, armadas con información pública. De ellas, 284 atienden a mipymes, asociaciones y cooperativas en agricultura y bioeconomía, y 161 de esas 284 tienen un monto publicado o estimado.",
      },
      {
        tipo: "tabla",
        titulo: "Fuentes por monto y tipo de capital",
        cabecera: ["Monto en USD", "No reembolsable", "Crédito o inversión", "Mixto o por confirmar", "Total"],
        numerica: true,
        filas: [
          ["Hasta 10K", "39", "19", "4", "62"],
          ["10K a 50K", "61", "20", "5", "86"],
          ["50K a 100K", "44", "30", "3", "77"],
          ["100K a 500K", "44", "30", "5", "79"],
          ["Solo más de 500K", "5", "10", "0", "15"],
        ],
      },
      {
        tipo: "p",
        texto:
          "Una fuente puede estar en varios rangos, así que las filas no se suman. El crédito recién supera al dinero no reembolsable entre las fuentes que solo trabajan por encima de USD 500 mil, con 10 de 15.",
      },
      {
        tipo: "p",
        texto:
          "La tabla cuenta fuentes, sin medir cuánto dinero entrega cada una. Otras 123 de las 284 no publican su monto y quedan fuera. Cuando una fuente solo publica el máximo, tomamos como mínimo el 10% de esa cifra.",
      },
      { tipo: "h2", texto: "Qué cambia según el país" },
      {
        tipo: "p",
        texto:
          "En el Perú, 22 de las fuentes que llegan a menos de USD 50 mil son no reembolsables y 3 son de crédito: Agrobanco, el Biocrédito de las cajas municipales y Financiera Confianza. Si tu empresa está en la Amazonía peruana, revisa también [cómo funciona el crédito del Programa para Bionegocios del MINAM](https://biobusinessschool.org/guias/programa-bionegocios-minam-credito).",
      },
      {
        tipo: "p",
        texto:
          "En Colombia la cuenta está más pareja, con 8 no reembolsables y 7 de crédito, entre ellas microfinancieras como Bancamía e Interactuar. En Ecuador y Bolivia aparecen bancos y cooperativas de ahorro y crédito.",
      },
      {
        tipo: "tabla",
        titulo: "Créditos pequeños con monto publicado",
        cabecera: ["Entidad", "País", "Monto que publica"],
        filas: [
          ["Interactuar", "Colombia", "De COP 800,000 a COP 210,108,600"],
          ["Cooperativa JEP, MicroJEP", "Ecuador", "Sin monto mínimo"],
          ["Cooperativa JEP, CrediPYMES", "Ecuador", "De USD 1 a USD 1,000,000, hasta 4 años"],
          ["BancoSol, Sol Agropecuario", "Bolivia", "Hasta USD 250,000, con plazos de hasta 36 meses para operación y 120 para inversión"],
        ],
      },
      {
        tipo: "p",
        texto:
          "Consultamos las páginas de estas entidades el 28 de diciembre de 2026. Confirma con cada una la tasa, las garantías y los requisitos vigentes antes de postular.",
      },
      { tipo: "h2", texto: "Cómo pasar del concurso al primer crédito" },
      {
        tipo: "p",
        texto:
          "Ganar un concurso no construye historial crediticio. Una empresa que solo ha recibido dinero no reembolsable llega a su primer préstamo sin haber mostrado que puede devolver. Estas medidas ayudan a preparar ese paso mientras dura el proyecto:",
      },
      {
        tipo: "lista",
        items: [
          "Separa las cuentas de la empresa de las tuyas y haz que las ventas cuadren con lo que declaras desde el primer mes.",
          "Pide un primer crédito chico antes de tener urgencia, para una compra que se pague con la venta de la misma campaña.",
          "Conversa con tu comprador principal sobre un adelanto.",
          "Pregunta a las entidades que prestan en tu tamaño qué documentos y garantías piden.",
        ],
      },
    ],
    faq: [
      [
        "¿Dónde puedo pedir un préstamo pequeño para mi empresa en el Perú?",
        "En la base de Fondo de Impacto, las fuentes de crédito del Perú que llegan a menos de USD 50 mil son Agrobanco, el Biocrédito de las cajas municipales y Financiera Confianza. La base cubre agricultura y bioeconomía; para otros rubros, consulta también a tu caja municipal o cooperativa.",
      ],
      [
        "¿Qué es el dinero no reembolsable?",
        "Es dinero que no se devuelve, como el de los fondos concursables de programas públicos, el capital semilla o los concursos de la cooperación internacional. Cada programa define en sus bases en qué se puede gastar y cómo se rinde.",
      ],
      [
        "¿Desde qué monto hay más crédito que dinero no reembolsable?",
        "En nuestra base, el crédito pasa adelante en las fuentes que solo trabajan por encima de USD 500 mil, donde 10 de 15 ofrecen crédito o inversión. En los rangos menores predomina el dinero no reembolsable.",
      ],
      [
        "¿Ganar un concurso me ayuda a conseguir un crédito?",
        "Por sí solo no, porque no deja historial de pago. Ayuda si aprovechas el proyecto para separar cuentas, ordenar tus ventas declaradas y pagar a tiempo un primer crédito chico.",
      ],
    ],
    fuentes: [
      {
        texto:
          "Fondo de Impacto (2026), base de fuentes de capital para empresas de impacto en América Latina, corte del 28 de octubre de 2026. Base propia sin paginar: 456 fuentes públicas, 284 filtradas por tipo de beneficiario e industria.",
      },
      {
        texto: "Ajalcriña, E. (2026), «Para tickets chicos, el capital es casi todo donación», Casos, 18 de noviembre. Entrada web sin paginar, secciones «Lo que contamos» y «Lo que cambia por país».",
        url: "https://casos.eddieajalcrina.com/p/para-tickets-chicos-el-capital-es",
      },
      {
        texto: "Ajalcriña, E. (2026), «Small tickets, mostly grants», Casos, 10 de noviembre. Entrada web sin paginar, en inglés, sección «What the chart shows».",
        url: "https://casos.eddieajalcrina.com/p/small-tickets-mostly-grants",
      },
      {
        texto: "Interactuar (2026), «Productos de crédito», página web, requisitos. Consulta del 28 de diciembre de 2026.",
        url: "https://interactuar.org.co/productos-de-credito/",
      },
      {
        texto: "Cooperativa JEP (2026), «MicroJEP», página web, sección «Beneficios». Consulta del 28 de diciembre de 2026.",
        url: "https://www.jep.coop/productos-servicios/creditos/microjep",
      },
      {
        texto: "Cooperativa JEP (2026), «CrediPYMES», página web, sección «Beneficios». Consulta del 28 de diciembre de 2026.",
        url: "https://www.jep.coop/productos-servicios/creditos/credipymes",
      },
      {
        texto: "BancoSol (2026), «Crédito Sol Agropecuario», página web, descripción del producto. Consulta del 28 de diciembre de 2026.",
        url: "https://www.bancosol.com.bo/creditos/credito-sol-agropecuario",
      },
    ],
    relacionadas: [
      { href: "/pasaporte#buscador", texto: "Buscador de fuentes de capital" },
      { href: "/empresas#financiamiento", texto: "Financiamiento directo" },
      { href: "/bootcamp", texto: "Bootcamp de Levantamiento de Capital" },
    ],
  },
];
