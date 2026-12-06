# 02: como rodar

O repositório não tem aplicação para subir: ele produz pacotes. "Rodar" é compilar e experimentar a mudança dentro de um produto.

## Compilar

```sh
make build
```

- `packages/design-tokens/dist/`: API compilada e os arquivos da marca padrão (`tokens.css`, `nativewind.*`, `keycloak.css`).
- `packages/ui/dist/`: componentes compilados e `styles.css`.
- `packages/ui-native`: nada a compilar, é publicado como fonte.

## Experimentar num produto antes de publicar

1. Gere os pacotes exatamente como iriam para o npm:

   ```sh
   make pack   # cria .tarballs/aleatoriosolucoes-<pacote>-<versão>.tgz
   ```

2. No produto, aponte os pacotes para os arquivos gerados, no `pnpm-workspace.yaml`:

   ```yaml
   overrides:
     '@aleatoriosolucoes/design-tokens': 'file:/caminho/design-system/.tarballs/aleatoriosolucoes-design-tokens-0.1.0.tgz'
     '@aleatoriosolucoes/ui': 'file:/caminho/design-system/.tarballs/aleatoriosolucoes-ui-0.1.0.tgz'
     '@aleatoriosolucoes/ui-native': 'file:/caminho/design-system/.tarballs/aleatoriosolucoes-ui-native-0.1.0.tgz'
   ```

3. Rode `pnpm install` e os testes e o build do produto.
4. Antes de commitar no produto, remova o bloco `overrides` e rode `pnpm install` de novo. Esse bloco nunca vai para o git: os caminhos só existem na sua máquina.

## Gerar o tema de uma marca

```sh
make build
node packages/design-tokens/dist/bin.js build --brand marca.json --out /tmp/tema
```

O formato de `marca.json` está no README de `packages/design-tokens`.
