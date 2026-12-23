/*
 * EJERCICIO 3
 *
 * Sobrescribe el método toString del prototipo de Array para que devuelva una
 * cadena con los elementos del array separados por | (carácter barra
 * horizontal) en lugar de la coma por defecto.
 *
 * Demuestra el resultado con el array [10, 20, 30]
 */

// Los métodos comunes a todos los arrays están en Array.prototype, así que es
// ahí donde hay que redefinir toString. Debe ser una `function` y no una arrow
// function, porque necesitamos que `this` sea el array que invoca el método
Array.prototype.toString = function () {
  return this.join("|");
};

// Demostración: se ejecuta con `node ej03/ej03.js`
if (require.main === module) {
  const num = [10, 20, 30];
  console.log(num.toString()); // "10|20|30"
}
