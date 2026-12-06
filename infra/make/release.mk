# Versão e publicação. A publicação em si é feita pelo workflow de release, ao subir a tag.
.PHONY: version check-version

version: ## Define a versão dos três pacotes: make version VERSION=0.2.0
	@test -n "$(VERSION)" || { echo "Uso: make version VERSION=x.y.z"; exit 1; }
	$(RUN) node infra/scripts/version.mjs set $(VERSION)

check-version: ## Confere se os três pacotes estão na versão dada: make check-version VERSION=0.2.0
	@test -n "$(VERSION)" || { echo "Uso: make check-version VERSION=x.y.z"; exit 1; }
	$(RUN) node infra/scripts/version.mjs check $(VERSION)
