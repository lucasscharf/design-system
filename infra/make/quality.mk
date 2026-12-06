# Cobertura e análise no SonarQube compartilhado. Fora do verify de propósito: depende do Sonar no ar.
# SONAR_HOST_URL e SONAR_TOKEN vêm do ambiente (CI) ou de infra/sonar/.env (local, fora do git).
SONAR_SCANNER_IMAGE := sonarsource/sonar-scanner-cli:12.5.0.4351_8.5.0
SONAR_HOST_URL ?= $(shell sed -n 's/^SONAR_HOST_URL=//p' infra/sonar/.env 2>/dev/null)
SONAR_TOKEN    ?= $(shell sed -n 's/^SONAR_TOKEN=//p' infra/sonar/.env 2>/dev/null)
COVERAGE_DIRS  := packages/design-tokens packages/ui packages/ui-native

.PHONY: coverage sonar

coverage: build ## Testes com cobertura (lcov em packages/<pacote>/coverage)
	$(RUN) pnpm -r run test:coverage
	@# O lcov sai com caminhos relativos ao pacote; o Sonar lê da raiz.
	@for p in $(COVERAGE_DIRS); do sed "s|^SF:|SF:$$p/|" $$p/coverage/lcov.info > $$p/coverage/lcov.sonar.info; done

# O token vai pelo ambiente, nunca na linha de comando ecoada pelo make.
sonar: export SONAR_TOKEN := $(SONAR_TOKEN)
sonar: coverage ## Cobertura e análise no SonarQube
	@# Cache e pasta de trabalho do scanner vão para a pasta do projeto: as da imagem só aceitam escrita do
	@# UID 1000, e o do CI é outro.
	@test -n "$$SONAR_TOKEN" || { echo "Sem SONAR_TOKEN: defina SONAR_HOST_URL e SONAR_TOKEN (ver docs/runbooks/03-testes.md)"; exit 1; }
	docker run --rm --network host -u $$(id -u):$$(id -g) \
	  -e SONAR_HOST_URL=$(SONAR_HOST_URL) -e SONAR_TOKEN -e SONAR_USER_HOME=/usr/src/.scannerwork/.sonar \
	  -v $(CURDIR):/usr/src -w /usr/src $(SONAR_SCANNER_IMAGE) \
	  -Dproject.settings=infra/sonar/sonar-project.properties -Dsonar.working.directory=/usr/src/.scannerwork/work
