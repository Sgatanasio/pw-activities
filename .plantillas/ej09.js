/*
 * EJERCICIO 9
 *
 * Escriba una función en Javascript llamada rellenarDistancias(arr) que reciba
 * un array disperso. La función debe devolver un nuevo array donde los valores
 * originales se mantienen, pero cada hueco es reemplazado por la distancia (en
 * número de índices) al valor válido anterior más cercano. Si hay huecos al
 * inicio del array antes de cualquier valor, deben rellenarse con null.
 *
 * La solución debe funcionar correctamente con arrays dispersos. El uso de
 * métodos que ignoran huecos (como map o filter) invalidaría la solución.
 *
 * Ejemplo:
 *   Entrada: const in = [ , , 10, , , , 20, ];
 *   Salida:  [null, null, 10, 1, 2, 3, 20]
 */

function rellenarDistancias(arr) {
  // TODO: implementar
}

// Demostración: se ejecuta con `node ej09/ej09.js`
if (require.main === module) {
  const entrada = [, , 10, , , , 20];
  console.log(rellenarDistancias(entrada)); // [null, null, 10, 1, 2, 3, 20]
}

// No tocar: lo necesitan los tests
module.exports = { rellenarDistancias };
