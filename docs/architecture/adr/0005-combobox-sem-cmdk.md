# ADR-0005: Combobox próprio, sem cmdk

Situação: aceita (2026-12-06).

## Contexto

Os produtos precisam de seleção única com busca (autocomplete), com opções locais ou vindas do servidor. O shadcn/ui monta o combobox com `Popover` e `Command`, e o `Command` usa o `cmdk`.

O `cmdk` traz um modelo de lista e foco próprio (o foco sai do campo para a lista) e filtro interno por pontuação, que atrapalha busca no servidor e não ignora acentos como o português exige. Seria uma dependência nova só para esse componente.

## Decisão

- `Combobox` é implementado aqui com `Popover` (Radix, já presente no pacote `radix-ui`) e uma lista `listbox` própria, no padrão WAI-ARIA "editable combobox with list autocomplete": o foco fica no campo e a opção ativa é indicada por `aria-activedescendant`.
- Sem dependência nova. Os demais componentes novos usam primitivos do `radix-ui` que o pacote já depende.
- Opções síncronas: filtro local que ignora maiúsculas e acentos. Opções assíncronas: o consumidor passa `onSearchChange` (e faz o debounce), `options` já filtradas e `loading`; o filtro local deixa de rodar.

## Consequências

- Nenhuma dependência nova para publicar nem para testar num produto.
- Não há agrupamento de opções nem seleção múltipla. Se um produto precisar, propõe-se outra ADR.
