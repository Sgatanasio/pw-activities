const { describe, it } = require("node:test");
const assert = require("node:assert/strict");
const path = require("node:path");
const { leerCodigo } = require("../.utils/codigo.js");
const { rellenarDistancias } = require("./ej09.js");

describe("Ejercicio 9: rellenarDistancias", () => {
  it("resuelve el ejemplo del enunciado", () => {
    assert.deepEqual(
      rellenarDistancias([, , 10, , , , 20]),
      [null, null, 10, 1, 2, 3, 20]
    );
  });

  it("deja igual un array sin huecos", () => {
    assert.deepEqual(rellenarDistancias([1, 2, 3]), [1, 2, 3]);
    assert.deepEqual(rellenarDistancias([]), []);
  });

  it("rellena los huecos del final", () => {
    assert.deepEqual(rellenarDistancias([5, , ,]), [5, 1, 2]);
  });

  it("rellena con null si todo son huecos", () => {
    assert.deepEqual(rellenarDistancias(new Array(3)), [null, null, null]);
  });

  it("no confunde undefined, null, 0 o '' con huecos", () => {
    assert.deepEqual(
      rellenarDistancias([undefined, , null, , 0, , "", ,]),
      [undefined, 1, null, 1, 0, 1, "", 1]
    );
  });

  it("devuelve un array nuevo sin modificar el original", () => {
    const original = [1, , 3];
    const resultado = rellenarDistancias(original);
    assert.deepEqual(resultado, [1, 1, 3]);
    assert.notEqual(resultado, original);
    assert.ok(!(1 in original), "se ha rellenado el array original");
  });

  it("no usa métodos que ignoran huecos", () => {
    const codigo = leerCodigo(path.join(__dirname, "ej09.js"));
    assert.doesNotMatch(
      codigo,
      /\.\s*(map|filter|forEach|reduce)\s*\(/,
      "map, filter, forEach y reduce se saltan los huecos"
    );
  });
});
