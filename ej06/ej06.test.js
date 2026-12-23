const { describe, it } = require("node:test");
const assert = require("node:assert/strict");
const path = require("node:path");
const { leerCodigo } = require("../.utils/codigo.js");
const { Animal, Perro, perroEjemplo } = require("./ej06.js");

// Ejecuta fn y devuelve lo que haya escrito con console.log
function capturarLog(t, fn) {
  const log = t.mock.method(console, "log", () => {});
  fn();
  const mensajes = log.mock.calls.map((llamada) => llamada.arguments.join(" "));
  log.mock.restore();
  return mensajes;
}

describe("Ejercicio 6: herencia Animal / Perro", () => {
  it("Animal asigna la propiedad pública nombre", () => {
    assert.equal(new Animal("Pepe").nombre, "Pepe");
  });

  it('comer() muestra "¡Qué rico!" por consola', (t) => {
    const animal = new Animal("Pepe");
    assert.deepEqual(capturarLog(t, () => animal.comer()), ["¡Qué rico!"]);
  });

  it("comer() está en el prototipo, compartido por todas las instancias", () => {
    assert.equal(typeof Animal.prototype.comer, "function");
    assert.ok(!Object.hasOwn(new Animal("Pepe"), "comer"));
  });

  it("Perro asigna nombre y raza, propios de cada instancia", () => {
    const a = new Perro("Chucho", "Catalburun");
    const b = new Perro("Toby", "Beagle");
    assert.equal(a.nombre, "Chucho");
    assert.equal(a.raza, "Catalburun");
    assert.equal(b.nombre, "Toby");
    assert.equal(b.raza, "Beagle");
  });

  it("Perro hereda de Animal", (t) => {
    const perro = new Perro("Chucho", "Catalburun");
    assert.ok(perro instanceof Perro);
    assert.ok(perro instanceof Animal, "un Perro debe ser instancia de Animal");
    assert.equal(perro.comer, Animal.prototype.comer);
    assert.deepEqual(capturarLog(t, () => perro.comer()), ["¡Qué rico!"]);
  });

  it("la propiedad constructor está corregida", () => {
    // Solo tiene sentido comprobarlo una vez establecida la herencia
    assert.ok(Perro.prototype instanceof Animal, "Perro no hereda de Animal");
    assert.equal(new Perro("Chucho", "Catalburun").constructor, Perro);
    assert.equal(new Animal("Pepe").constructor, Animal);
  });

  it("un Animal no es un Perro", () => {
    assert.notEqual(
      Perro.prototype,
      Animal.prototype,
      "Perro y Animal no deben compartir el mismo prototipo"
    );
    assert.ok(!(new Animal("Pepe") instanceof Perro));
  });

  it("hay un objeto Perro de ejemplo", () => {
    assert.ok(perroEjemplo instanceof Perro, "falta inicializar perroEjemplo");
  });

  it("no usa class, Object.create() ni call()", () => {
    const codigo = leerCodigo(path.join(__dirname, "ej06.js"));
    assert.doesNotMatch(codigo, /\bclass\b/, "class está prohibido");
    assert.doesNotMatch(codigo, /\bObject\s*\.\s*create\b/, "sin Object.create()");
    assert.doesNotMatch(codigo, /\.\s*call\s*\(/, "sin call()");
  });
});
