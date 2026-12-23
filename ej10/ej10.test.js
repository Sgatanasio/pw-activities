const { describe, it, beforeEach } = require("node:test");
const assert = require("node:assert/strict");

// Matrículas iniciales: asignatura 50 (capacidad 2) con los estudiantes 10 y 20;
// asignatura 60 (capacidad 3) vacía
let handleRequest;
let peticion;

function matricular(subjectId, studentId) {
  const respuesta = handleRequest(
    peticion.metodo,
    peticion.uri(subjectId, studentId),
    peticion.cuerpo(subjectId, studentId)
  );
  assert.ok(respuesta, `handleRequest ha devuelto ${respuesta}`);
  return respuesta;
}

function comprobarError(respuesta, ...codigos) {
  assert.ok(
    codigos.includes(respuesta?.status),
    `se esperaba el código ${codigos.join(" o ")}, no ${respuesta?.status}`
  );
  assert.equal(typeof respuesta.body, "object", "body debe ser un objeto");
}

describe("Ejercicio 10: handleRequest", () => {
  beforeEach(() => {
    // Se recarga el módulo para que cada test parta de las matrículas iniciales
    delete require.cache[require.resolve("./ej10.js")];
    ({ handleRequest, peticion } = require("./ej10.js"));
  });

  it("el diseño de la petición es correcto y está justificado", () => {
    assert.equal(peticion.metodo, "POST", "se crea un recurso nuevo");
    assert.match(peticion.uri(60, 30), /^\/[^\s]+[^/\s]$/, "URI mal formada");
    const datos = [
      ...peticion.uri(60, 30).split("/"),
      ...Object.values(peticion.cuerpo(60, 30) ?? {}).map(String),
    ];
    assert.ok(datos.includes("60"), "la petición no indica la asignatura");
    assert.ok(datos.includes("30"), "la petición no indica el estudiante");
    assert.ok(peticion.justificacion.trim(), "falta la justificación");
  });

  it("matricula a un estudiante", () => {
    const respuesta = matricular(60, 30);
    assert.equal(respuesta.status, 201);
    assert.equal(typeof respuesta.body, "object", "body debe ser un objeto");
  });

  it("la matrícula queda registrada", () => {
    assert.equal(matricular(60, 30).status, 201);
    comprobarError(matricular(60, 30), 409);
  });

  it("un estudiante puede matricularse en varias asignaturas", () => {
    // El 10 ya está en la 50, pero no en la 60
    assert.equal(matricular(60, 10).status, 201);
  });

  it("rechaza identificadores no válidos", () => {
    for (const id of ["abc", -1, 0, 1.5]) {
      comprobarError(matricular(id, 30), 400, 422);
      comprobarError(matricular(60, id), 400, 422);
    }
  });

  it("rechaza una petición sin cuerpo", () => {
    const uri = peticion.uri(60, 30);
    comprobarError(handleRequest(peticion.metodo, uri, undefined), 400, 422);
    comprobarError(handleRequest(peticion.metodo, uri, null), 400, 422);
    comprobarError(handleRequest(peticion.metodo, uri, {}), 400, 422);
  });

  it("rechaza una asignatura inexistente", () => {
    comprobarError(matricular(99, 30), 404);
  });

  it("rechaza matricular dos veces al mismo estudiante", () => {
    comprobarError(matricular(50, 10), 409);
  });

  it("rechaza superar la capacidad de la asignatura", () => {
    // 409 en la solución oficial de este ejercicio; 422 en la del ejercicio 8
    comprobarError(matricular(50, 30), 409, 422);

    for (const id of [1, 2, 3]) {
      assert.equal(matricular(60, id).status, 201, `el estudiante ${id} sí cabe`);
    }
    comprobarError(matricular(60, 4), 409, 422);
  });

  it("rechaza otros métodos HTTP", () => {
    const respuesta = handleRequest(
      "DELETE",
      peticion.uri(60, 30),
      peticion.cuerpo(60, 30)
    );
    comprobarError(respuesta, 405);
  });

  it("rechaza una URI que no corresponde a la operación", () => {
    const respuesta = handleRequest(
      peticion.metodo,
      "/esto/no/existe",
      peticion.cuerpo(60, 30)
    );
    comprobarError(respuesta, 400, 404);
  });
});
