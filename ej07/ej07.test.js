const { describe, it } = require("node:test");
const assert = require("node:assert/strict");
const path = require("node:path");
const { inspect } = require("node:util");
const { leerCodigo } = require("../.utils/codigo.js");
const { obtenerUsuarios } = require("./ej07.js");

const URL_PRUEBA = "https://ejemplo.test/usuarios";

// Llama a obtenerUsuarios con un fetch falso (no se usa la red) y recoge qué
// devuelve, qué lanza y qué escribe por consola
async function ejecutar(t, fetchFalso) {
  const fetchMock = t.mock.method(globalThis, "fetch", fetchFalso);
  const consola = [];
  for (const metodo of ["log", "info", "warn", "error"]) {
    t.mock.method(console, metodo, (...args) => {
      consola.push(args.map((a) => (typeof a === "string" ? a : inspect(a))).join(" "));
    });
  }

  let datos;
  let error;
  try {
    datos = await obtenerUsuarios(URL_PRUEBA);
  } catch (e) {
    error = e;
  }
  t.mock.restoreAll();

  assert.equal(fetchMock.mock.callCount(), 1, "debe llamar a fetch una vez");
  assert.equal(String(fetchMock.mock.calls[0].arguments[0]), URL_PRUEBA);
  return { datos, error, consola: consola.join("\n") };
}

// Tan válido es capturar el error (solución oficial) como relanzarlo después de
// informar de él o convertirlo en otro. Lo que no vale es que el error original
// (TypeError si es de red, SyntaxError si es de parsing) se escape sin más
function comprobarManejado({ error, consola }) {
  const original = error instanceof TypeError || error instanceof SyntaxError;
  assert.ok(
    !original || consola !== "",
    `el error se ha escapado sin manejar: ${error}`
  );
}

describe("Ejercicio 7: obtenerUsuarios", () => {
  it("devuelve los datos parseados si todo va bien", async (t) => {
    const usuarios = [{ id: 1, nombre: "Ana" }, { id: 2, nombre: "Luis" }];
    const { datos, error } = await ejecutar(t, async () => Response.json(usuarios));
    assert.equal(error, undefined);
    assert.deepEqual(datos, usuarios);
  });

  for (const status of [404, 500]) {
    it(`lanza "Error HTTP" si el servidor responde ${status}`, async (t) => {
      const { datos, error, consola } = await ejecutar(t, async () =>
        Response.json({ mensaje: "esto no son usuarios" }, { status })
      );
      assert.notDeepEqual(
        datos,
        { mensaje: "esto no son usuarios" },
        "no debe devolver el cuerpo de una respuesta de error"
      );
      assert.match(
        `${error}\n${consola}`,
        /Error HTTP/,
        'el mensaje "Error HTTP" no aparece ni en el error lanzado ni en la consola'
      );
    });
  }

  it("maneja los errores de red", async (t) => {
    comprobarManejado(
      await ejecutar(t, async () => {
        throw new TypeError("fetch failed");
      })
    );
  });

  it("maneja los errores de parsing", async (t) => {
    comprobarManejado(
      await ejecutar(t, async () => new Response("<h1>Esto no es JSON</h1>"))
    );
  });

  it("usa async/await y no la notación de promesas", () => {
    assert.equal(obtenerUsuarios.constructor.name, "AsyncFunction");
    // Se ignora la demostración del final del archivo, que sí usa .then()
    const codigo = leerCodigo(path.join(__dirname, "ej07.js")).split("require.main")[0];
    assert.match(codigo, /\bawait\b/, "falta usar await");
    assert.doesNotMatch(codigo, /\.\s*(then|catch)\s*\(/, "sin .then() ni .catch()");
  });
});
