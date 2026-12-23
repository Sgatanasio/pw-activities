/*
 * EJERCICIO 2
 *
 * Cree una función llamada crearObjeto que tome como argumentos un nombre y una
 * edad, y devuelva un objeto con:
 *
 *   1. Una propiedad nombre con el valor pasado como argumento.
 *   2. Una propiedad edad con el valor pasado como argumento.
 *   3. Un método actualizarEdad que reciba un número y actualice la propiedad
 *      edad.
 *
 * Demuestre su uso actualizando la edad de un objeto creado.
 */

// Se pide una función convencional que devuelve un objeto literal, NO una
// función constructora
function crearObjeto(nombre, edad) {
  return {
    nombre,
    edad,
    actualizarEdad(n) {
      // `this` es el objeto sobre el que se invoca el método, es decir, el
      // devuelto por crearObjeto
      this.edad = n;
    },
  };
}

// Demostración: se ejecuta con `node ej02/ej02.js`
if (require.main === module) {
  // Al no ser una función constructora, se invoca sin `new`
  const persona = crearObjeto("Raúl", 10);
  persona.actualizarEdad(15);
  console.log(persona); // { nombre: "Raúl", edad: 15, actualizarEdad: ... }
}

// No tocar: lo necesitan los tests
module.exports = { crearObjeto };
