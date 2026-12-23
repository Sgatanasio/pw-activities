/*
 * EJERCICIO 5
 *
 * Defina un objeto como función constructora, Counter, que de alguna forma
 * encapsule un contador privado y proporcione un método único que, al ser
 * invocado, devuelva un objeto con dos métodos: increment() y getValue().
 *
 * El método increment() debe incrementar el contador privado, y getValue() debe
 * retornar el valor actual del contador. La peculiaridad es que cada invocación
 * al método que expone increment() y getValue() debe devolver nuevos invocadores
 * independientes que mantengan su propio estado del contador.
 *
 * Código de demostración de uso:
 *
 *   const myCounter = new Counter();
 *   const counterMethods = myCounter.getCounterMethods();
 *   counterMethods.increment();
 *   counterMethods.increment();
 *   const counterMethods2 = myCounter.getCounterMethods();
 *   counterMethods2.increment();
 *
 *   console.log("1: " + counterMethods.getValue());  // 1: 2
 *   console.log("2: " + counterMethods2.getValue()); // 2: 1
 */

function Counter() {
  this.getCounterMethods = function () {
    // Variable privada: solo la ven las dos funciones de abajo (closure).
    // Al declararla AQUÍ, y no en Counter, cada llamada a getCounterMethods crea
    // un contador nuevo e independiente
    let count = 0;

    return {
      increment: function () {
        count++;
      },
      getValue: function () {
        return count;
      },
    };
  };
}

// Demostración: se ejecuta con `node ej05/ej05.js`
if (require.main === module) {
  const myCounter = new Counter();
  const counterMethods = myCounter.getCounterMethods();
  counterMethods.increment();
  counterMethods.increment();
  const counterMethods2 = myCounter.getCounterMethods();
  counterMethods2.increment();

  console.log("1: " + counterMethods.getValue()); // 1: 2
  console.log("2: " + counterMethods2.getValue()); // 2: 1
}

// No tocar: lo necesitan los tests
module.exports = { Counter };
