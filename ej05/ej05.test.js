const { describe, it } = require("node:test");
const assert = require("node:assert/strict");
const { Counter } = require("./ej05.js");

describe("Ejercicio 5: Counter", () => {
  it("resuelve el ejemplo del enunciado", () => {
    const myCounter = new Counter();
    const m1 = myCounter.getCounterMethods();
    m1.increment();
    m1.increment();
    const m2 = myCounter.getCounterMethods();
    m2.increment();
    assert.equal(m1.getValue(), 2);
    assert.equal(m2.getValue(), 1);
  });

  it("el contador empieza en 0", () => {
    assert.equal(new Counter().getCounterMethods().getValue(), 0);
  });

  it("incrementar un contador no afecta a los demás", () => {
    const myCounter = new Counter();
    const m1 = myCounter.getCounterMethods();
    const m2 = myCounter.getCounterMethods();
    const m3 = new Counter().getCounterMethods();
    m1.increment();
    assert.equal(m1.getValue(), 1);
    assert.equal(m2.getValue(), 0);
    assert.equal(m3.getValue(), 0);
  });

  it("el contador es privado: no hay ninguna propiedad que lo exponga", () => {
    const myCounter = new Counter();
    const metodos = myCounter.getCounterMethods();
    metodos.increment();
    for (const objeto of [myCounter, metodos]) {
      for (const clave of Object.getOwnPropertyNames(objeto)) {
        assert.equal(
          typeof objeto[clave],
          "function",
          `la propiedad "${clave}" es accesible desde fuera`
        );
      }
    }
  });
});
