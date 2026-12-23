const { describe, it } = require("node:test");
const assert = require("node:assert/strict");
const path = require("node:path");
const { leerCodigo } = require("../.utils/codigo.js");
const { findDefectiveProducts } = require("./ej04.js");

const producto = (id, ...estados) => ({
  id,
  components: estados.map((status) => ({ type: "chip", status })),
});

describe("Ejercicio 4: findDefectiveProducts", () => {
  it("resuelve el ejemplo del enunciado", () => {
    const products = [
      producto("P001", "OK", "DAMAGED"),
      producto("P002", "OK", "OK", "OK"),
      producto("P003", "MISSING", "OK"),
    ];
    assert.deepEqual(findDefectiveProducts(products), ["P001", "P003"]);
  });

  it("no repite el id si hay varios componentes defectuosos", () => {
    const products = [producto("P001", "DAMAGED", "MISSING", "DAMAGED")];
    assert.deepEqual(findDefectiveProducts(products), ["P001"]);
  });

  it("devuelve un array vacío si no hay productos defectuosos", () => {
    assert.deepEqual(findDefectiveProducts([producto("P001", "OK")]), []);
    assert.deepEqual(findDefectiveProducts([]), []);
  });

  it("no usa for clásico, map, reduce ni filter", () => {
    const codigo = leerCodigo(path.join(__dirname, "ej04.js"));
    assert.doesNotMatch(codigo, /\bfor\s*\([^)]*;/, "for clásico prohibido");
    assert.doesNotMatch(
      codigo,
      /\.\s*(map|reduce|filter)\s*\(/,
      "map, reduce y filter están prohibidos"
    );
  });
});
