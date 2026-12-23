/*
 * EJERCICIO 10
 *
 * Una aplicación universitaria dispone de los siguientes datos: (ver `subjects`
 * y `enrollments` más abajo)
 *
 * Se desea incorporar a la API una operación para matricular un estudiante en
 * una asignatura. La operación debe impedir:
 *
 *   - identificadores no válidos;
 *   - matricularse en una asignatura inexistente;
 *   - matricular dos veces al mismo estudiante;
 *   - superar la capacidad de la asignatura.
 *
 * Implemente en JavaScript la función:
 *
 *   function handleRequest(method, path, body) {
 *     // IMPLEMENTAR
 *   }
 *
 * La función representa el procesamiento de una petición HTTP y debe devolver:
 *
 *   {
 *     status: <código HTTP>,
 *     body:   <objeto de respuesta>
 *   }
 *
 * Analice y diseñe correctamente el método HTTP, URI y formato del cuerpo de la
 * petición necesarios para realizar la operación. Justifique brevemente las
 * decisiones adoptadas.
 *
 * Ejemplo de llamada a la API:
 *
 *   handleRequest(<método>, <URI>, <body>);
 *
 * Como el diseño de la petición es parte del ejercicio, decláralo en `peticion`:
 * los tests llaman a handleRequest con el método, la URI y el cuerpo que tú
 * hayas elegido.
 */

const subjects = [
  { id: 50, name: "PW", capacity: 2 },
  { id: 60, name: "BD", capacity: 3 },
];

let enrollments = [
  { subjectId: 50, studentId: 10 },
  { subjectId: 50, studentId: 20 },
];

// Diseño de la petición para matricular a `studentId` en `subjectId`
const peticion = {
  metodo: "", // TODO

  uri(subjectId, studentId) {
    return ""; // TODO
  },

  cuerpo(subjectId, studentId) {
    return {}; // TODO
  },

  justificacion: "", // TODO
};

function handleRequest(method, path, body) {
  // TODO: implementar
}

// Demostración: se ejecuta con `node ej10/ej10.js`
if (require.main === module) {
  // Matricula al estudiante 30 en la asignatura 60
  console.log(
    handleRequest(peticion.metodo, peticion.uri(60, 30), peticion.cuerpo(60, 30))
  );
}

// No tocar: lo necesitan los tests
module.exports = { handleRequest, peticion };
