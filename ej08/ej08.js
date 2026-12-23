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

const especificacion = {
  matricular: {
    metodo: "", // TODO
    uri: "", // TODO
    body: null, // TODO
    exito: 0, // TODO
    errores: {}, // TODO
    justificacion: "", // TODO
  },

  consultarEstudiantes: {
    metodo: "", // TODO
    uri: "", // TODO
    body: null, // TODO
    exito: 0, // TODO
    errores: {}, // TODO
    justificacion: "", // TODO
  },

  subirNota: {
    metodo: "", // TODO
    uri: "", // TODO
    body: null, // TODO
    exito: 0, // TODO
    errores: {}, // TODO
    justificacion: "", // TODO
  },
};

// No tocar: lo necesitan los tests
module.exports = { especificacion };
