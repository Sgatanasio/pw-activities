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
  metodo: "POST",

  // No se considera /v1/ por simplicidad
  uri(subjectId, studentId) {
    return `/subjects/${subjectId}/enrollments`;
  },

  cuerpo(subjectId, studentId) {
    return { studentId: studentId };
  },

  justificacion:
    "POST porque se crea una matrícula nueva. La URI es la colección de " +
    "matrículas de la asignatura, que ya queda identificada en la ruta, así " +
    "que en el cuerpo solo hace falta el estudiante.",
};

// Se pide la parte servidora: aquí no pinta nada fetch(), que es del cliente
function handleRequest(method, path, body) {
  // COMPROBACIONES DE LA PETICIÓN
  if (method !== "POST") {
    return {
      status: 405,
      body: { error: "Método no permitido" },
    };
  }

  // "/subjects/60/enrollments" -> ["", "subjects", "60", "enrollments"]
  const parts = path.split("/");
  if (
    parts.length !== 4 ||
    parts[1] !== "subjects" ||
    parts[3] !== "enrollments"
  ) {
    return {
      status: 400,
      body: { error: "URI no válida" },
    };
  }

  // == null cubre tanto null como undefined
  if (body == null) {
    return {
      status: 400,
      body: { error: "Falta el cuerpo de la petición" },
    };
  }

  const subjectId = Number(parts[2]);
  const studentId = Number(body.studentId);
  if (
    !Number.isInteger(subjectId) ||
    subjectId <= 0 ||
    !Number.isInteger(studentId) ||
    studentId <= 0
  ) {
    return {
      status: 400,
      body: { error: "Identificadores no válidos" },
    };
  }

  // COMPROBACIONES DE DOMINIO
  // ¿Existe la asignatura?
  let subject = null;
  for (let i = 0; i < subjects.length; i++) {
    if (subjects[i].id === subjectId) {
      subject = subjects[i];
    }
  }

  if (subject === null) {
    return {
      status: 404,
      body: { error: "La asignatura no existe" },
    };
  }

  // En un mismo recorrido: ¿matrícula duplicada? y ¿cuántos matriculados hay?
  let count = 0;
  for (let i = 0; i < enrollments.length; i++) {
    if (enrollments[i].subjectId === subjectId) {
      count++;
      if (enrollments[i].studentId === studentId) {
        return {
          status: 409,
          body: { error: "El estudiante ya está matriculado" },
        };
      }
    }
  }

  if (count >= subject.capacity) {
    return {
      status: 409,
      body: { error: "La asignatura está completa" },
    };
  }

  // ACCIÓN: crear la matrícula
  const enrollment = {
    subjectId: subjectId,
    studentId: studentId,
  };
  enrollments.push(enrollment);

  return {
    status: 201,
    body: enrollment,
  };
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
