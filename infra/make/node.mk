# Como rodar Node e pnpm. Com pnpm no PATH, roda direto. Sem ele (servidor de demos, que não tem
# Node instalado), roda num container com o store do pnpm em cache no host.
NODE_IMAGE := node:24.22.3-alpine
DS_CACHE   ?= $(HOME)/.cache/design-system

ifeq ($(shell command -v pnpm 2>/dev/null),)
RUN = mkdir -p $(DS_CACHE) && docker run --rm -u $$(id -u):$$(id -g) \
	-e HOME=/cache/home -e CI=1 -e COREPACK_ENABLE_DOWNLOAD_PROMPT=0 -e npm_config_store_dir=/cache/pnpm-store \
	-v $(DS_CACHE):/cache -v $(CURDIR):$(CURDIR) -w $(CURDIR) $(NODE_IMAGE) \
	sh -c 'mkdir -p /cache/home/bin && corepack enable --install-directory /cache/home/bin && PATH=/cache/home/bin:$$PATH exec "$$@"' --
else
RUN =
endif
