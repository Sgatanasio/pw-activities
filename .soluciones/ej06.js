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
  this.nombre = nombre || "John Dog"; // Valor por defecto para el prototipo
}

// En el prototipo, para que lo compartan todas las instancias
Animal.prototype.comer = function () {
  console.log("¡Qué rico!");
};

function Perro(nombre, raza) {
  // Sin .call() no podemos "pedir prestado" el constructor del padre para
  // `this`, así que asignamos la propiedad a mano. Hace "sombra" (shadowing) a
  // la propiedad nombre que existe en el prototipo
  this.nombre = nombre;
  this.raza = raza;
}

// Una instancia real de Animal como prototipo conecta la cadena:
// Perro.prototype (instancia de Animal) -> Animal.prototype
Perro.prototype = new Animal();

// Al reemplazar el prototipo, constructor apuntaría a Animal: se corrige
Perro.prototype.constructor = Perro;

const perroEjemplo = new Perro("Chucho", "Catalburun");

// Demostración: se ejecuta con `node ej06/ej06.js`
if (require.main === module) {
  console.log(perroEjemplo);
  perroEjemplo.comer(); // ¡Qué rico!
}

// No tocar: lo necesitan los tests
module.exports = { Animal, Perro, perroEjemplo };
