const { describe, it } = require("node:test");
const assert = require("node:assert/strict");
const { crearObjeto } = require("./ej02.js");

describe("Ejercicio 2: crearObjeto", () => {
  it("devuelve un objeto con el nombre y la edad recibidos", () => {
    const persona = crearObjeto("Raúl", 10);
    assert.equal(persona.nombre, "Raúl");
    assert.equal(persona.edad, 10);
  });

  it("actualizarEdad modifica la propiedad edad", () => {
    const persona = crearObjeto("Raúl", 10);
    persona.actualizarEdad(15);
    assert.equal(persona.edad, 15);
    persona.actualizarEdad(0);
    assert.equal(persona.edad, 0);
  });

  it("actualizarEdad no toca el nombre", () => {
    const persona = crearObjeto("Raúl", 10);
    persona.actualizarEdad(15);
    assert.equal(persona.nombre, "Raúl");
  });

  it("cada objeto creado es independiente", () => {
    const a = crearObjeto("Ana", 20);
    const b = crearObjeto("Luis", 30);
    a.actualizarEdad(21);
    assert.equal(a.edad, 21);
    assert.equal(b.edad, 30);
  });
});
