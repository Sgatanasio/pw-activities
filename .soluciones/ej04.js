/*
 * EJERCICIO 4
 *
 * Una cadena de producción en una fábrica de tecnología necesita controlar la
 * calidad de los productos ensamblados. Sus datos están organizados en un array
 * de objetos, donde cada objeto representa un producto que cuenta con los
 * siguientes atributos:
 *
 *   - id: Identificador único del producto.
 *   - components: Un array con los componentes del producto. Cada componente es
 *     representado por un objeto con:
 *       - type: tipo del componente ("chip", "sensor", "case", etc.).
 *       - status: estado del componente ("OK", "DAMAGED" o "MISSING").
 *
 * El sistema debe verificar si el producto está defectuoso (esto es, si al menos
 * uno de sus componentes tiene estado "DAMAGED" o "MISSING") o es válido (estado
 * "OK"). Escriba una función en JavaScript que reciba el array de productos y
 * devuelva un array con los identificadores (id) de los productos defectuosos.
 *
 * No está permitido el uso del bucle for clásico (for (..;..;..)), ni de métodos
 * map(), reduce() o filter(), en caso de conocerlos.
 *
 * Considerando la siguiente entrada:
 *
 *   const products = [
 *     { id: "P001",
 *       components: [
 *         { type: "chip", status: "OK" },
 *         { type: "sensor", status: "DAMAGED" }
 *       ]
 *     },
 *     { id: "P002",
 *       components: [
 *         { type: "chip", status: "OK" },
 *         { type: "sensor", status: "OK" },
 *         { type: "case", status: "OK" }
 *       ]
 *     },
 *     { id: "P003",
 *       components: [
 *         { type: "chip", status: "MISSING" },
 *         { type: "sensor", status: "OK" }
 *       ]
 *     }
 *   ];
 *
 * Se esperaría la siguiente salida como resultado: ["P001", "P003"]
 *
 * (El enunciado no fija el nombre de la función: aquí se usa el de la solución
 * oficial, findDefectiveProducts.)
 */

function findDefectiveProducts(products) {
  // Identificadores de los productos defectuosos
  const defectiveProducts = [];

  // El for clásico está prohibido: se usa for...of
  for (const product of products) {
    // Bandera: ¿tiene el producto algún componente defectuoso?
    let isDefective = false;

    for (const component of product.components) {
      if (component.status === "DAMAGED" || component.status === "MISSING") {
        isDefective = true;
        // Con un componente defectuoso basta: no seguimos comprobando
        break;
      }
    }

    if (isDefective) {
      defectiveProducts.push(product.id);
    }
  }

  return defectiveProducts;
}

// Demostración: se ejecuta con `node ej04/ej04.js`
if (require.main === module) {
  const products = [
    {
      id: "P001",
      components: [
        { type: "chip", status: "OK" },
        { type: "sensor", status: "DAMAGED" },
      ],
    },
    {
      id: "P002",
      components: [
        { type: "chip", status: "OK" },
        { type: "sensor", status: "OK" },
        { type: "case", status: "OK" },
      ],
    },
    {
      id: "P003",
      components: [
        { type: "chip", status: "MISSING" },
        { type: "sensor", status: "OK" },
      ],
    },
  ];
  console.log(findDefectiveProducts(products)); // ["P001", "P003"]
}

// No tocar: lo necesitan los tests
module.exports = { findDefectiveProducts };
