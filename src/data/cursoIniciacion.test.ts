import { describe, expect, it } from "vitest";
import { AHORRO, AHORRO_PORCENTAJE, FAQS, MODULO6_FECHAS, MODULO6_PENDIENTE, MODULOS, PRECIO_ANUAL, PRECIO_MODULO, PRECIO_SIN_DESCUENTO, miles } from "./cursoIniciacion";

describe("Curso de Iniciación al Yoga", () => {
  it("cobra 220 USD por módulo y 990 USD por los seis, con 330 USD (25 %) de ahorro", () => {
    expect(PRECIO_MODULO).toBe(220);
    expect(PRECIO_ANUAL).toBe(990);
    expect(miles(PRECIO_SIN_DESCUENTO)).toBe("1.320");
    expect(AHORRO).toBe(330);
    expect(AHORRO_PORCENTAJE).toBe(25);
  });

  it("muestra seis módulos; el sexto queda por confirmar mientras no tenga fechas", () => {
    expect(MODULOS).toHaveLength(6);
    expect(MODULOS[0].fechas).toBe("19, 20 y 21 de febrero de 2027");
    expect(MODULO6_FECHAS).toBeNull();
    expect(MODULO6_PENDIENTE).toBe("Enero de 2028 · fechas por confirmar");
    expect(MODULOS[5].fechas).toBe(MODULO6_FECHAS ?? MODULO6_PENDIENTE);
  });

  it("tiene nueve preguntas frecuentes sin repetir", () => {
    expect(FAQS).toHaveLength(9);
    expect(new Set(FAQS.map((f) => f.q)).size).toBe(9);
  });
});
