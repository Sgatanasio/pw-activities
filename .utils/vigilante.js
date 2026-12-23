// Si un ejercicio entra en un bucle infinito, su proceso queda bloqueado y ni
// siquiera atiende a --test-timeout. Este hilo aparte lo mata pasado un tiempo
const { Worker } = require("node:worker_threads");

const LIMITE_MS = 5000;

// Solo en el proceso de cada archivo de tests, no en el que los coordina
if (process.env.NODE_TEST_CONTEXT) {
  new Worker(
    `setTimeout(() => {
      require("node:fs").writeSync(2, "Tiempo agotado: ¿hay un bucle infinito?\\n");
      process.kill(process.pid, "SIGKILL");
    }, ${LIMITE_MS});`,
    { eval: true }
  ).unref();
}
