import Link from "next/link";
import { ruta, type Lang } from "@/lib/i18n";

const T = {
  es: { titulo: "Esta página no existe o cambió de lugar", bajada: "Puede que el enlace esté desactualizado.", inicio: "Ir al inicio", fondos: "Ver cuántos fondos calzan con mi empresa" },
  en: { titulo: "This page does not exist or has moved", bajada: "The link may be out of date.", inicio: "Go to the home page", fondos: "See how many funds match my company" },
};

/** Página 404 en el idioma de la ruta. */
export function NoEncontrada({ lang }: { lang: Lang }) {
  const t = T[lang];
  return (
    <section className="hero claro">
      <div className="wrap">
        <div className="hero-in">
          <span className="eyebrow">Error 404</span>
          <h1 className="d1">{t.titulo}</h1>
          <p className="lead">{t.bajada}</p>
          <div className="cta-row">
            <Link className="btn btn-p" href={ruta(lang, "/")}>{t.inicio}</Link>
            <Link className="lnk" href={ruta(lang, "/pasaporte#buscador")}>{t.fondos}</Link>
            <Link className="lnk" href={ruta(lang, "/bootcamp")}>Bootcamp</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
