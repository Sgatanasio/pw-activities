# pw-activities
Actividades del examen de prácticas de PW, plantilla para rellenar, comprobar y rehacer

## Uso

Requiere Node.js y make, sin más dependencias. Hay un directorio por ejercicio:
en `ej03/ej03.js` están el enunciado y la plantilla con los `TODO`, y en
`ej03/ej03.test.js` sus tests.

```sh
make test          # testea todos los ejercicios
make test 3        # testea el ejercicio 3 (admite varios: make test 3 5)
make undo          # deja todos los ejercicios como al principio
make undo 3        # solo el 3
make solve         # escribe la solución en todos los ejercicios
make solve 3       # solo en el 3
node ej03/ej03.js  # ejecuta la demostración del ejercicio 3
```

`make undo` y `make solve` sobrescriben los ejercicios. Si había código propio,
la última versión queda guardada en `.intentos/`.

Las soluciones están en `.soluciones/` y las plantillas en `.plantillas/`.
