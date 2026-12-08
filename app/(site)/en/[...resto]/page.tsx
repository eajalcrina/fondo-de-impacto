import { notFound } from "next/navigation";

/** Cualquier ruta que no existe en esta rama muestra su 404 en el idioma correcto. */
export default function Resto() {
  notFound();
}
