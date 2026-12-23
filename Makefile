# make              ayuda
# make test  [N..]  ejecuta los tests de todos los ejercicios, o solo de los N
# make undo  [N..]  deja los ejercicios como al principio
# make solve [N..]  escribe la solución en los ejercicios

MAKEFLAGS += --silent

ACCIONES := help test undo solve
EJERCICIOS := $(basename $(notdir $(sort $(wildcard .plantillas/*.js))))

# Todo lo que no sea una acción se interpreta como número de ejercicio (3 o 03)
ARGS := $(sort $(filter-out $(ACCIONES),$(MAKECMDGOALS)))
buscar = $(or $(filter ej0$(1) ej$(1),$(EJERCICIOS)),$(error No existe el ejercicio "$(1)". Hay del 1 al $(words $(EJERCICIOS))))
SELECCION := $(or $(sort $(foreach n,$(ARGS),$(call buscar,$(n)))),$(EJERCICIOS))

ifneq ($(ARGS),)
ifeq ($(filter $(ACCIONES),$(MAKECMDGOALS)),)
$(error Falta la acción. Por ejemplo: make test $(firstword $(ARGS)))
endif
endif

# $(call copiar,origen,mensaje): reemplaza los ejercicios seleccionados. Si hay
# código tuyo (ni plantilla ni solución), antes lo guarda en .intentos/
define copiar
@set -e; for e in $(SELECCION); do \
	f=$$e/$$e.js; \
	if [ -f $$f ] && ! cmp -s $$f .plantillas/$$e.js && ! cmp -s $$f .soluciones/$$e.js; then \
		mkdir -p .intentos; \
		cp $$f .intentos/$$e.js; \
		echo "$$e: tu código se ha guardado en .intentos/$$e.js"; \
	fi; \
	cp $(1)/$$e.js $$f; \
	echo "$$e: $(2)"; \
done
endef

.DEFAULT_GOAL := help
.PHONY: $(ACCIONES) $(ARGS)

help:
	@echo "make test         testea todos los ejercicios"
	@echo "make test 3       testea el ejercicio 3 (admite varios: make test 3 5)"
	@echo "make undo [3]     deja los ejercicios (o solo el 3) como al principio"
	@echo "make solve [3]    escribe la solución de los ejercicios (o solo del 3)"

test:
	@node --test --require ./.utils/vigilante.js $(foreach e,$(SELECCION),$(e)/$(e).test.js)

undo:
	$(call copiar,.plantillas,restaurado)

solve:
	$(call copiar,.soluciones,resuelto)

# Para que make no intente construir los números como si fueran archivos
$(ARGS):
	@:
