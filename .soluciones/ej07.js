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
  try {
    const response = await fetch(url);

    // fetch NO falla con un 404 o un 500: hay que comprobarlo a mano con .ok
    if (!response.ok) {
      throw new Error(`Error HTTP: ${response.status}`);
    }

    // El await dentro del try hace que el catch capture también los errores de
    // parsing
    const data = await response.json();
    return data;
  } catch (error) {
    // Aquí llegan los tres casos: error HTTP manual, error de red y de parsing
    console.error("Fallo en la petición:", error);
  }
}

// Demostración: se ejecuta con `node ej07/ej07.js` (necesita conexión a Internet)
if (require.main === module) {
  obtenerUsuarios("https://jsonplaceholder.typicode.com/users").then(console.log);
}

// No tocar: lo necesitan los tests
module.exports = { obtenerUsuarios };
