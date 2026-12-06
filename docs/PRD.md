# PRD: design system compartilhado

## Problema

Os produtos (condominio-erp, erp-estudantil, llm-plex) são feitos em repositórios separados. O design system nasceu dentro do condominio-erp, e por isso os outros produtos não tinham como usá-lo sem copiar código. Cópias divergem: cada produto acabaria com cores, componentes e regras de acessibilidade próprias.

## Objetivo

Um único design system, publicado como pacotes npm, que todos os produtos instalam. Um produto novo começa com a mesma aparência e a mesma acessibilidade dos outros, sem reescrever componentes.

## Quem usa

- Agentes de IA e pessoas que desenvolvem os produtos: instalam os pacotes e montam telas com os componentes.
- Usuários finais dos produtos, muitos deles leigos e no celular: são quem sente a consistência e a acessibilidade.

## Requisitos

1. **Mesma base para todos os produtos.** Tipografia, raios, espaçamentos, sombras e componentes são iguais em todos.
2. **Marca por produto, e só ela.** Um produto pode trocar o logo principal e o esquema de cores. Nada além disso.
3. **Web, site e mobile.** shadcn/ui com Tailwind CSS v4 na web e no site; React Native Reusables com NativeWind no mobile; os mesmos tokens alimentam os dois lados e o tema de login do Keycloak.
4. **Acessibilidade WCAG 2.1 AA.** O contraste das cores é verificado por teste, inclusive nas marcas dos produtos. Uma marca que piora o contraste é recusada na geração. Áreas de toque de 44 px e foco visível.
5. **Tema claro e escuro** em todas as plataformas.
6. **Português do Brasil.** Rótulos padrão dos componentes em português; dinheiro em BRL; datas em `dd/MM/yyyy` no fuso de São Paulo.
7. **Instalação simples.** Pacotes públicos no npm, sem token para instalar, com versões fixas e iguais entre os três pacotes.

## Fora do escopo

- Componentes de domínio de um produto só. Eles ficam no produto.
- Temas livres por produto (fontes, raios ou componentes diferentes).
- Site de documentação com exemplos interativos. Os READMEs dos pacotes cumprem esse papel por enquanto.

## Como saber que deu certo

- condominio-erp, erp-estudantil e llm-plex usam os pacotes publicados, sem cópia local de tokens ou componentes.
- Nenhum produto define cor, fonte ou raio fora dos tokens.
- Uma correção de componente chega a todos os produtos com uma atualização de versão.
