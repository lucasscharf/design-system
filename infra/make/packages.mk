# Alvos do dia a dia dos pacotes.
.PHONY: setup build lint typecheck test format format-check verify pack clean

setup: ## Instala as dependências
	$(RUN) pnpm install --frozen-lockfile

build: ## Compila os pacotes (dist/)
	$(RUN) pnpm -r run build

lint: ## ESLint em todos os pacotes
	$(RUN) pnpm -r run lint

typecheck: build ## TypeScript em todos os pacotes
	$(RUN) pnpm -r run typecheck

test: build ## Testes de todos os pacotes
	$(RUN) pnpm -r run test

format: ## Formata com o Prettier
	$(RUN) pnpm run format

format-check: ## Confere a formatação
	$(RUN) pnpm run format:check

verify: format-check lint typecheck test ## Portão de entrega: precisa estar verde antes de entregar

pack: build ## Gera os .tgz que iriam para o npm, em .tarballs/
	rm -rf .tarballs && mkdir .tarballs
	$(RUN) sh -c 'for p in design-tokens ui ui-native; do (cd packages/$$p && pnpm pack --pack-destination ../../.tarballs); done'

clean: ## Apaga dist/, coverage/ e .tarballs/
	rm -rf packages/*/dist packages/*/coverage .tarballs .scannerwork
