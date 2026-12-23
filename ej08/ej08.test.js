const { describe, it } = require("node:test");
const assert = require("node:assert/strict");
const { especificacion } = require("./ej08.js");

const { matricular, consultarEstudiantes, subirNota } = especificacion;

const VERBOS =
  /^(get|post|put|patch|delete|create|add|update|enroll(?!ment)|list|crear|matricular|inscribir|consultar|obtener|listar|subir|modificar|actualizar|poner)/i;

function segmentos(uri) {
  return uri.split("?")[0].split("/").filter(Boolean);
}

function comprobarUri(uri) {
  assert.match(uri, /^\/[^\s]+$/, "la URI debe empezar por / y no tener espacios");
  const ruta = uri.split("?")[0];
  assert.ok(!ruta.endsWith("/"), "la URI no debe terminar en /");
  assert.equal(ruta, ruta.toLowerCase(), "la URI debe ir en minúsculas");
  for (const segmento of segmentos(uri)) {
    assert.doesNotMatch(
      segmento,
      VERBOS,
      `"${segmento}" parece un verbo: la acción la expresa el método HTTP`
    );
  }
}

function comprobarErrores(errores) {
  for (const [codigo, motivo] of Object.entries(errores)) {
    assert.match(codigo, /^[45]\d\d$/, `${codigo} no es un código de error HTTP`);
    assert.ok(String(motivo).trim(), `explica cuándo se produce el ${codigo}`);
  }
}

function comprobarJustificacion(caso) {
  assert.ok(
    caso.justificacion.trim().length >= 30,
    "falta la justificación (el enunciado dice que sin ella no se valora)"
  );
}

describe("Ejercicio 8: especificación de la API", () => {
  describe("matricular", () => {
    it("método HTTP", () => {
      assert.equal(matricular.metodo, "POST", "se crea un recurso nuevo");
    });

    it("URI y cuerpo", () => {
      comprobarUri(matricular.uri);
      const valores = Object.values(matricular.body ?? {}).map(String);
      const enPeticion = [...segmentos(matricular.uri), ...valores];
      assert.ok(enPeticion.includes("50"), "¿dónde se indica la asignatura 50?");
      assert.ok(valores.includes("10"), "el estudiante 10 debe ir en el cuerpo");
    });

    it("código de éxito", () => {
      assert.equal(matricular.exito, 201);
    });

    it("códigos de error", () => {
      comprobarErrores(matricular.errores);
      // "Sin plazas" puede ser 422 (solución oficial) o compartir el 409
      assert.ok(409 in matricular.errores, "¿y si ya está inscrito?");
    });

    it("justificación", () => comprobarJustificacion(matricular));
  });

  describe("consultarEstudiantes", () => {
    it("método HTTP", () => {
      assert.equal(consultarEstudiantes.metodo, "GET", "es solo una lectura");
      assert.equal(consultarEstudiantes.body, null, "un GET no lleva cuerpo");
    });

    it("URI con paginación en la query string", () => {
      comprobarUri(consultarEstudiantes.uri);
      assert.ok(
        segmentos(consultarEstudiantes.uri).includes("50"),
        "la ruta debe identificar la asignatura 50"
      );
      const query = consultarEstudiantes.uri.split("?")[1] ?? "";
      const valores = [...new URLSearchParams(query).values()];
      assert.ok(valores.includes("20"), "falta el tamaño de página (20)");
      assert.ok(
        valores.includes("3") || valores.includes("40"),
        "falta la página (page=3) o el desplazamiento equivalente (offset=40)"
      );
    });

    it("códigos de estado", () => {
      assert.equal(consultarEstudiantes.exito, 200);
      comprobarErrores(consultarEstudiantes.errores);
    });

    it("justificación", () => comprobarJustificacion(consultarEstudiantes));
  });

  describe("subirNota", () => {
    it("método HTTP", () => {
      // PUT solo es correcto si la URI identifica la propia nota, porque
      // entonces sí se reemplaza el recurso completo
      const uriDeNota = /\/10\/[^/]+$/.test(subirNota.uri);
      assert.ok(
        subirNota.metodo === "PATCH" || (subirNota.metodo === "PUT" && uriDeNota),
        `se modifica solo una parte del recurso, y has puesto "${subirNota.metodo}"`
      );
    });

    it("URI y cuerpo", () => {
      comprobarUri(subirNota.uri);
      const partes = segmentos(subirNota.uri);
      assert.ok(partes.includes("50"), "la URI debe identificar la asignatura 50");
      assert.ok(partes.includes("10"), "la URI debe identificar al alumno 10");
      assert.ok(
        Object.values(subirNota.body ?? {}).some((v) => typeof v === "number"),
        "el cuerpo debe llevar la nota (un número)"
      );
    });

    it("código de éxito", () => {
      assert.ok(
        [200, 204].includes(subirNota.exito),
        `se esperaba 200 (o 204 si no devuelve cuerpo), no ${subirNota.exito}`
      );
    });

    it("códigos de error", () => {
      comprobarErrores(subirNota.errores);
      assert.ok(
        Object.keys(subirNota.errores).length > 0,
        "¿qué puede salir mal? Piensa en quién hace la petición"
      );
    });

    it("justificación", () => comprobarJustificacion(subirNota));
  });
});
