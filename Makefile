# Ponto de entrada. Os alvos ficam em infra/make/<area>.mk.
.DEFAULT_GOAL := help

include infra/make/node.mk
include infra/make/packages.mk
include infra/make/quality.mk
include infra/make/release.mk

.PHONY: help
help: ## Lista os alvos
	@grep -hE '^[a-zA-Z_-]+:.*?## ' $(MAKEFILE_LIST) | sort | awk 'BEGIN {FS = ":.*?## "}; {printf "  %-18s %s\n", $$1, $$2}'
