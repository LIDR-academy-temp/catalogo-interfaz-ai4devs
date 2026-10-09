# Atajos para comprobar los ejemplos. Todo corre dentro de un contenedor (el de Playwright, con
# Node 24 y los navegadores): no hace falta tener Node ni navegadores instalados, solo Docker (con
# Docker Compose), make y git.
UID_GID := $(shell id -u):$(shell id -g)
export UID_GID
DC := docker compose --profile herramientas

.PHONY: help instalar down reset verificar l2 l3 l4 l5

help:
	@echo "make l2 ... l5             ejecuta los ejemplos de la lección N y enseña sus salidas"
	@echo "make l4 PASO=1c            ejecuta un solo paso (los ids están en lecciones/*/pasos.tsv)"
	@echo "make verificar             comprueba que todas las salidas coinciden con las de las lecciones"
	@echo "make down                  apaga lo que haya quedado levantado"
	@echo "make reset                 lo apaga todo y borra node_modules"

instalar:
	@[ -d node_modules/.bin ] || $(DC) run --rm app npm ci --no-audit --no-fund --loglevel=error

l2 l3 l4 l5: instalar
	@./scripts/correr.sh $$(ls lecciones | grep '^$(subst l,,$@)-') $(PASO)

verificar: instalar
	@./scripts/verificar.sh $(LECCION)

down:
	docker compose --profile herramientas down -v

reset: down
	rm -rf node_modules .salidas .tmp test-results
