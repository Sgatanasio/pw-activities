const { describe, it } = require("node:test");
const assert = require("node:assert/strict");
require("./ej03.js"); // Al cargarlo se sobrescribe Array.prototype.toString

describe("Ejercicio 3: Array.prototype.toString", () => {
  it("resuelve el ejemplo del enunciado", () => {
    assert.equal([10, 20, 30].toString(), "10|20|30");
  });

  it("funciona con cualquier array, también en conversiones implícitas", () => {
    assert.equal(["a", "b"].toString(), "a|b");
    assert.equal(String([1, 2]), "1|2");
    assert.equal(`${[1, 2]}`, "1|2");
  });

  it("no añade separadores de más con cero o un elemento", () => {
    assert.equal([7].toString(), "7");
    assert.equal([].toString(), "");
    // Sin esto, el test pasaría también con el toString original
    assert.equal([7, 8].toString(), "7|8");
  });
});
