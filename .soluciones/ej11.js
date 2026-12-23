/*
 * EJERCICIO 11
 *
 * Implemente la función crearIncrementadores en Javascript nativo (no admite
 * call, apply, bind):
 *
 *   function crearIncrementadores(valores) {
 *     // ...
 *   }
 *
 * Esta función debe devolver un array de funciones, una por cada elemento
 * recibido. Cada función deberá recordar el número que le corresponde y podrá
 * incorporarse posteriormente como método de cualquier objeto. Cuando uno de
 * estos métodos sea invocado sobre un objeto:
 *
 *   - comprobará que dicho objeto posee una propiedad propia total;
 *   - si no existe, devolverá null;
 *   - si existe, incrementará total en la cantidad que la función tiene asociada
 *     y devolverá el nuevo valor.
 *
 * Ejemplo:
 *
 *   const inc = crearIncrementadores([2, 5]);
 *   const a = { total: 10, incrementar: inc[0] };
 *   const b = { total: 100, incrementar: inc[1] };
 *   a.incrementar(); // 12
 *   b.incrementar(); // 105
 */

function crearIncrementadores(valores) {
  const incrementadores = [];

  for (let i = 0; i < valores.length; i++) {
    // Cada vuelta del bucle crea su propia variable `valor`, y la función de
    // abajo la recuerda (closure)
    const valor = valores[i];

    // Debe ser una `function` y no una arrow function, porque necesitamos que
    // `this` sea el objeto sobre el que se invoca
    incrementadores.push(function () {
      // La solución oficial usa `!("total" in this)`, que es lo visto en clase,
      // pero ella misma reconoce que hasOwn es más correcto: `in` también da por
      // buena una propiedad heredada del prototipo, y se pide que sea propia
      if (!Object.hasOwn(this, "total")) {
        return null;
      }

      this.total += valor;
      return this.total;
    });
  }

  return incrementadores;
}

// Demostración: se ejecuta con `node ej11/ej11.js`
if (require.main === module) {
  const inc = crearIncrementadores([2, 5]);
  const a = { total: 10, incrementar: inc[0] };
  const b = { total: 100, incrementar: inc[1] };
  console.log(a.incrementar()); // 12
  console.log(b.incrementar()); // 105
}

// No tocar: lo necesitan los tests
module.exports = { crearIncrementadores };
