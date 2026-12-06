# 04: release e rollback

Publicar é o "deploy" deste repositório: os três pacotes vão para o npm, sempre na mesma versão.

## Publicar uma versão

1. Na `main` atualizada e com `make verify` verde, defina a versão:

   ```sh
   make version VERSION=0.2.0
   ```

   Enquanto a versão for `0.x`: mudança incompatível sobe o número do meio; correção e adição sobem o último.

2. Commite, crie a tag e envie:

   ```sh
   git commit -am "Versão 0.2.0"
   git tag v0.2.0
   git push origin main v0.2.0
   ```

3. A tag dispara o workflow **Release** no GitHub Actions. Ele confere se a tag bate com a versão dos pacotes, roda o `make verify`, empacota e publica `design-tokens`, `ui` e `ui-native`, nessa ordem.

4. Confira a publicação:

   ```sh
   npm view @aleatoriosolucoes/ui version
   ```

5. Em cada produto, atualize os três pacotes para a versão nova e rode os testes do produto.

## Como o workflow se autentica no npm

- **Trusted publishing (padrão).** Cada pacote tem, no npmjs.com (Settings do pacote, "Trusted Publisher"), o repositório `lucasscharf/design-system` e o workflow `release.yml` cadastrados, com permissão para `npm publish`. O GitHub emite um token de curta duração a cada execução; não há segredo salvo.
- **Token (só enquanto um pacote não tem trusted publisher).** Se o secret `NPM_TOKEN` existir no repositório, o workflow publica com ele. Depois de cadastrar o trusted publisher dos três pacotes, apague o secret e revogue o token.

O npm só aceita cadastrar trusted publisher num pacote que já existe, e o cadastro expira se não houver uma publicação por ele em 2 dias. Por isso:

- A primeira versão de um pacote novo é publicada à mão (seção abaixo).
- O trusted publisher é cadastrado pouco antes da primeira release pelo workflow, e não com antecedência.

## Primeira publicação de um pacote novo

Logado no npm, com permissão de escrita na organização `aleatoriosolucoes`:

```sh
make pack
npm login
npm publish .tarballs/aleatoriosolucoes-<pacote>-<versão>.tgz --access public
```

Depois crie e envie a tag da versão. O workflow confere, roda o `make verify` e pula os pacotes que já estão no npm.

## Rollback

Uma versão publicada no npm não pode ser sobrescrita. Para desfazer uma versão ruim:

1. Avise os produtos para não atualizarem, marcando a versão como obsoleta (rode logado no npm):

   ```sh
   npm deprecate @aleatoriosolucoes/ui@0.2.0 "Versão com defeito, use 0.2.1"
   ```

   Repita para os outros dois pacotes.

2. Publique a correção como uma versão nova (`0.2.1`), pelo fluxo normal. Se a correção demorar, publique o conteúdo da versão anterior com um número novo.

3. Um produto que já atualizou volta para a versão anterior no `package.json` e roda `pnpm install`.

`npm unpublish` só é permitido nas primeiras 72 horas e quebra quem já instalou a versão. Use só se algo sigiloso tiver sido publicado, e nesse caso troque também o segredo exposto.

## Se o workflow falhar no meio

A publicação segue a ordem `design-tokens`, `ui`, `ui-native`. Se parar depois do primeiro, corrija a causa e rode o workflow de novo (**Re-run jobs** no GitHub Actions): ele pula os pacotes cuja versão já está no npm e publica só o que faltou.
