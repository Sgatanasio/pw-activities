/*
 * EJERCICIO 1
 *
 * Desarrolle una función mapaDeHuecos que reciba un array disperso y devuelva
 * un objeto donde las claves sean los índices de inicio de los huecos
 * consecutivos y los valores, la longitud de cada secuencia de huecos.
 *
 * Por ejemplo, para [1, , , 4, , , , 5, 6, ,], debe retornar {1: 2, 4: 3, 9: 1}
 */

function mapaDeHuecos(arr) {
  // TODO: implementar
}

// Demostración: se ejecuta con `node ej01/ej01.js`
if (require.main === module) {
  const arr = [1, , , 4, , , , 5, 6, ,];
  console.log(mapaDeHuecos(arr)); // {1: 2, 4: 3, 9: 1}
}

// No tocar: lo necesitan los tests
module.exports = { mapaDeHuecos };
