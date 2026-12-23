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
  // Objeto con los pares <índice: num_huecos>
  const mapa = {};
  // Inicio de la secuencia de huecos actual (null si no estamos en ninguna)
  let inicio = null;
  // Longitud de la secuencia de huecos actual
  let longitud = 0;

  for (let i = 0; i < arr.length; i++) {
    // `in` detecta el hueco de verdad. Comparar con undefined o null no sirve,
    // porque podrían ser valores válidos del array
    if (!(i in arr)) {
      // Si inicio es null, aquí comienza una nueva secuencia
      if (inicio === null) inicio = i;
      longitud++;
    } else if (inicio !== null) {
      // Hay un valor y veníamos contando huecos: se registra la secuencia...
      mapa[inicio] = longitud;
      // ...y se reinicia el estado para buscar la siguiente
      inicio = null;
      longitud = 0;
    }
  }

  // El array puede terminar en huecos: queda una secuencia por registrar
  if (inicio !== null) {
    mapa[inicio] = longitud;
  }

  return mapa;
}

// Demostración: se ejecuta con `node ej01/ej01.js`
if (require.main === module) {
  const arr = [1, , , 4, , , , 5, 6, ,];
  console.log(mapaDeHuecos(arr)); // {1: 2, 4: 3, 9: 1}
}

// No tocar: lo necesitan los tests
module.exports = { mapaDeHuecos };
