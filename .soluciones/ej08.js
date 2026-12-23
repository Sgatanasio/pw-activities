/*
 * EJERCICIO 8
 *
 * Diseñe la especificación de una API para un sistema de matriculación
 * universitaria. Se requiere exponer endpoints para gestionar la relación entre
 * estudiantes y asignaturas. Para ello, especifique en cada caso (1) el Endpoint
 * (URI) bien formado conforme a buenas prácticas, (2) Método HTTP y (3) Códigos
 * de estado (éxito y error/es) para los siguientes casos de uso.
 *
 * Importante: No se valorará ninguna solución que no esté convenientemente
 * explicada y justificada.
 *
 *   - Matricular a un estudiante en una asignatura. El estudiante (Id. 10) se
 *     matricula en "PW" (Id. 50). Restricción: No se puede matricular si ya está
 *     inscrito o si no quedan plazas.
 *   - Consultar estudiantes de una asignatura con paginación. Se requiere la
 *     página 3 de alumnos de la asignatura Id. 50, mostrando 20 alumnos por
 *     página.
 *   - Subir nota de un estudiante. El profesor modifica la nota final del alumno
 *     Id. 10 en la asignatura Id. 50.
 *
 * Aquí no se programa nada: se rellena el objeto `especificacion`. Cada caso de
 * uso tiene estos campos:
 *
 *   metodo         "GET", "POST"...
 *   uri            URI completa, con los Ids concretos del enunciado
 *   body           objeto con el cuerpo de la petición (null si no lleva)
 *   exito          código de estado numérico
 *   errores        objeto { código: "cuándo se produce" }
 *   justificacion  por qué has elegido ese método, esa URI y esos códigos
 *
 * Los tests comprueban lo mecánico (método, URI, códigos). Que la justificación
 * sea buena lo tienes que valorar tú: compárala con la solución.
 */

// Los códigos marcados con (*) y las justificaciones no están en la solución
// oficial: se han añadido para completarla.
//
// Se usan valores concretos (10, 50) porque así lo pide el enunciado. En general
// se especificaría con parámetros: /v1/subjects/{subject-id}/students/{student-id}
const especificacion = {
  matricular: {
    metodo: "POST",
    uri: "/v1/subjects/50/students",
    body: { studentId: 10 },
    exito: 201, // Created
    errores: {
      404: "La asignatura no existe", // (*)
      409: "Conflict: el estudiante ya está inscrito",
      422: "Unprocessable Entity: no quedan plazas (la sintaxis es correcta, pero la lógica de negocio impide la acción)",
    },
    justificacion:
      "POST porque se crea un elemento nuevo (la matrícula) en la colección de " +
      "estudiantes de la asignatura 50. La URI nombra recursos en plural y sin " +
      "verbos: la acción la expresa el método. Se responde 201 porque se ha " +
      "creado un recurso.",
  },

  consultarEstudiantes: {
    metodo: "GET",
    // También sería válido ?limit=20&offset=40
    uri: "/v1/subjects/50/students?page=3&per_page=20",
    body: null,
    exito: 200, // OK
    errores: {
      400: "Parámetros de paginación no válidos", // (*)
      404: "La asignatura no existe", // (*)
    },
    justificacion:
      "GET porque es una lectura sin efectos secundarios. La paginación va en " +
      "la query string porque no identifica un recurso distinto, sino que " +
      "acota qué parte de la colección se devuelve.",
  },

  subirNota: {
    metodo: "PATCH",
    uri: "/v1/subjects/50/students/10",
    body: { grade: 9.5 },
    exito: 200, // OK
    errores: {
      403: "Forbidden: el profesor está autenticado pero no tiene permisos",
      404: "La asignatura no existe o el alumno no está matriculado en ella", // (*)
    },
    justificacion:
      "PATCH porque es una modificación parcial: solo cambia la nota, no el " +
      "recurso completo (eso sería PUT). La URI identifica al alumno 10 dentro " +
      "de la asignatura 50, que es donde tiene sentido la nota.",
  },
};

// No tocar: lo necesitan los tests
module.exports = { especificacion };
