import { describe, expect, it } from "vitest";
import { PREGUNTAS } from "../lib/preguntas";

describe("preguntas", () => {
  it.each(PREGUNTAS.map((p) => [p.slug, p] as const))("%s cumple el formato", (_, p) => {
    expect(p.titulo.length).toBeLessThanOrEqual(60);
    expect(p.descripcion.length).toBeGreaterThanOrEqual(140);
    expect(p.descripcion.length).toBeLessThanOrEqual(160);
    expect(p.faq.length).toBeGreaterThanOrEqual(3);
    expect(p.faq.length).toBeLessThanOrEqual(5);
    expect(JSON.stringify(p)).not.toMatch(/[—–]/);
  });

  it("no repite direcciones", () => {
    expect(new Set(PREGUNTAS.map((p) => p.slug)).size).toBe(PREGUNTAS.length);
  });
});
