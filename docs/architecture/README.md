# Arquitetura

O design system é uma biblioteca: não tem servidor, banco nem dados. O repositório produz três pacotes npm, e os produtos os consomem em tempo de build.

## Contexto (C4, nível 1)

```mermaid
C4Context
    title Design system: contexto
    Person(dev, "Desenvolvedor ou agente de IA", "Monta as telas dos produtos")
    System(ds, "Design system", "Tokens e componentes publicados como pacotes npm")
    System_Ext(npm, "npm", "Registro público dos pacotes")
    System_Ext(gh, "GitHub Actions", "Verifica e publica")
    System_Ext(sonar, "SonarQube", "Quality gate compartilhado")
    System(condo, "condominio-erp", "Web, site, mobile e login do Keycloak")
    System(estudantil, "erp-estudantil", "Web")
    System(plex, "llm-plex", "Web")

    Rel(dev, ds, "Altera tokens e componentes")
    Rel(ds, gh, "Push e tags")
    Rel(gh, npm, "Publica os pacotes")
    Rel(gh, sonar, "Envia cobertura e análise")
    Rel(condo, npm, "Instala os pacotes")
    Rel(estudantil, npm, "Instala os pacotes")
    Rel(plex, npm, "Instala os pacotes")
```

O condominio-erp já consome os pacotes. O erp-estudantil e o llm-plex estão em adoção.

## Pacotes (C4, nível 2)

```mermaid
flowchart TB
    subgraph repo["Repositório design-system"]
        tokens["@aleatoriosolucoes/design-tokens<br/>tokens em TypeScript, marca por produto,<br/>geradores e CLI aleatorio-tokens"]
        ui["@aleatoriosolucoes/ui<br/>componentes shadcn/ui (web e site)<br/>publicado compilado: ESM e tipos"]
        native["@aleatoriosolucoes/ui-native<br/>componentes React Native Reusables<br/>publicado como fonte TSX"]
        config["config (interno)<br/>tsconfig e ESLint"]
    end

    tokens -->|tokens.css| ui
    tokens -.->|preset do NativeWind, no app| native

    ui --> web["Apps web e site<br/>Vite, Astro, Next"]
    native --> mobile["Apps mobile<br/>Expo"]
    tokens -->|keycloak.css| kc["Tema de login do Keycloak"]
    tokens -->|nativewind.js| mobile
```

## Da paleta ao produto

```mermaid
flowchart LR
    src["tokens.ts<br/>paleta, tipografia, raios"] --> themes["createThemes<br/>temas claro e escuro"]
    brand["marca.json do produto<br/>(opcional)"] --> define["defineBrand<br/>valida cores e contraste"]
    themes --> define
    define --> gen["geradores"]
    gen --> css["tokens.css / brand.css"]
    gen --> nw["nativewind.js, .cjs, .css"]
    gen --> kc["keycloak.css"]
```

Sem `marca.json`, o produto usa os arquivos da marca padrão, que já vêm em `dist/` do pacote de tokens.

## Decisões

As decisões ficam em [`adr/`](adr/README.md).

## Estrutura do repositório

```text
packages/
  design-tokens/   tokens, marca, geradores e CLI
  ui/              componentes de web e site
  ui-native/       componentes de mobile
  config/          tsconfig e ESLint dos pacotes (não publicado)
docs/              PRD, arquitetura, ADRs e runbooks
infra/
  make/            alvos de make por área
  scripts/         scripts de versão
  sonar/           configuração da análise
```

Não há `apps/`, `contracts/` nem `e2e/`: o repositório só publica bibliotecas.
