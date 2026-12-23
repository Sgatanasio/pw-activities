const { describe, it } = require("node:test");
const assert = require("node:assert/strict");
const path = require("node:path");
const { leerCodigo } = require("../.utils/codigo.js");
const { crearIncrementadores } = require("./ej11.js");

describe("Ejercicio 11: crearIncrementadores", () => {
  it("resuelve el ejemplo del enunciado", () => {
    const inc = crearIncrementadores([2, 5]);
    const a = { total: 10, incrementar: inc[0] };
    const b = { total: 100, incrementar: inc[1] };
    assert.equal(a.incrementar(), 12);
    assert.equal(b.incrementar(), 105);
    assert.equal(a.total, 12);
    assert.equal(b.total, 105);
  });

  it("devuelve una función por cada valor", () => {
    const inc = crearIncrementadores([1, 2, 3]);
    assert.equal(inc.length, 3);
    for (const f of inc) assert.equal(typeof f, "function");
    assert.deepEqual(crearIncrementadores([]), []);
  });

  it("varios incrementadores pueden actuar sobre el mismo objeto", () => {
    const [moneda, enemigo, mision] = crearIncrementadores([1, 10, 50]);
    const jugador = { total: 0, moneda, enemigo, mision };
    assert.equal(jugador.moneda(), 1);
    assert.equal(jugador.enemigo(), 11);
    assert.equal(jugador.mision(), 61);
    assert.equal(jugador.moneda(), 62);
    assert.equal(jugador.total, 62);
  });

  it("devuelve null si el objeto no tiene total, y no lo crea", () => {
    const [incrementar] = crearIncrementadores([2]);
    const objeto = { incrementar };
    assert.equal(objeto.incrementar(), null);
    assert.ok(!("total" in objeto), "no debe crear la propiedad total");
  });

  // Marcado como `todo`: si falla se avisa, pero no cuenta como error, porque la
  // solución oficial usa `"total" in this` y no lo cumple
  it(
    "devuelve null si total es heredada, no propia",
    { todo: "aviso: `in` acepta propiedades heredadas; Object.hasOwn() no" },
    () => {
      const [incrementar] = crearIncrementadores([2]);
      const hijo = Object.create({ total: 10 });
      hijo.incrementar = incrementar;
      assert.equal(hijo.incrementar(), null);
    }
  );

  it("no usa call, apply ni bind", () => {
    const codigo = leerCodigo(path.join(__dirname, "ej11.js"));
    assert.doesNotMatch(codigo, /\.\s*(call|apply|bind)\s*\(/);
  });
});
