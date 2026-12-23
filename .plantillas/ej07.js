/*
 * EJERCICIO 7
 *
 * Escriba una función asíncrona obtenerUsuarios(url) que use fetch. La función
 * debe:
 *
 *   - Realizar la petición.
 *   - Lanzar un error manualmente con el mensaje "Error HTTP" si el servidor
 *     responde con un código 404 o 500.
 *   - Devolver los datos parseados como JSON si todo va bien.
 *   - Manejar errores de red o de parsing.
 *
 * Nota (criterio de corrección oficial): se pide async/await, no la notación de
 * promesas con .then()/.catch().
 */

async function obtenerUsuarios(url) {
  // TODO: implementar
}

// Demostración: se ejecuta con `node ej07/ej07.js` (necesita conexión a Internet)
if (require.main === module) {
  obtenerUsuarios("https://jsonplaceholder.typicode.com/users").then(console.log);
}

// No tocar: lo necesitan los tests
module.exports = { obtenerUsuarios };
