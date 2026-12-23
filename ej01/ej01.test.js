const { describe, it } = require("node:test");
const assert = require("node:assert/strict");
const { mapaDeHuecos } = require("./ej01.js");

function comprobar(entrada, esperado) {
  const resultado = mapaDeHuecos(entrada);
  assert.ok(
    resultado !== null && typeof resultado === "object",
    `debe devolver un objeto, pero ha devuelto ${resultado}`
  );
  assert.deepEqual({ ...resultado }, esperado);
}

describe("Ejercicio 1: mapaDeHuecos", () => {
  it("resuelve el ejemplo del enunciado", () => {
    comprobar([1, , , 4, , , , 5, 6, ,], { 1: 2, 4: 3, 9: 1 });
  });

  it("devuelve un objeto vacío si no hay huecos", () => {
    comprobar([1, 2, 3], {});
    comprobar([], {});
  });

  it("detecta huecos al principio del array", () => {
    comprobar([, , 3], { 0: 2 });
  });

  it("detecta huecos al final del array", () => {
    comprobar([1, , ,], { 1: 2 });
  });

  it("funciona si todo el array son huecos", () => {
    comprobar(new Array(5), { 0: 5 });
  });

  it("no confunde undefined, null, 0 o '' con huecos", () => {
    comprobar([undefined, null, 0, "", false, NaN], {});
    comprobar([undefined, , null], { 1: 1 });
  });
});
