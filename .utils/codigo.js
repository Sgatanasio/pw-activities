const fs = require("node:fs");

// Devuelve el código de un archivo sin comentarios ni cadenas, para poder
// comprobar restricciones del tipo "sin usar class" sin falsos positivos
function leerCodigo(ruta) {
  return fs
    .readFileSync(ruta, "utf8")
    .replace(
      /\/\*[\s\S]*?\*\/|\/\/.*|"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'|`(?:\\.|[^`\\])*`/g,
      (m) => (m.startsWith("/") ? "" : '""')
    );
}

module.exports = { leerCodigo };
