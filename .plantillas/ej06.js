/*
 * EJERCICIO 6
 *
 * Implemente herencia entre dos funciones constructoras, Animal (padre) y Perro
 * (hijo), sin usar la palabra clave class.
 *
 *   - Animal recibe nombre y lo asigna a propiedad pública del mismo nombre.
 *     Tiene un método comer() público a todas las instancias de Animal. Este
 *     método genera un mensaje en consola "¡Qué rico!".
 *   - Perro recibe nombre y raza.
 *   - Establezca la cadena de prototipos correctamente para que Perro herede de
 *     Animal y corrija la propiedad constructor.
 *   - Inicializa un objeto Perro de ejemplo.
 *
 * Nota (criterio de corrección oficial): en clase no se han estudiado métodos
 * como Object.create() o call(), por lo que la solución debe ofrecerse sin ellos.
 */

function Animal(nombre) {
  // TODO: implementar
}

// TODO: método comer()

function Perro(nombre, raza) {
  // TODO: implementar
}

// TODO: cadena de prototipos y propiedad constructor

// TODO: inicializar un Perro de ejemplo
const perroEjemplo = undefined;

// Demostración: se ejecuta con `node ej06/ej06.js`
if (require.main === module) {
  console.log(perroEjemplo);
  perroEjemplo.comer(); // ¡Qué rico!
}

// No tocar: lo necesitan los tests
module.exports = { Animal, Perro, perroEjemplo };
