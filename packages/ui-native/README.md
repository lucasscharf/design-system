# @aleatoriosolucoes/ui-native

Componentes de mobile do design system: React Native Reusables com NativeWind. As cores, os raios e a tipografia vêm de `@aleatoriosolucoes/design-tokens`.

```sh
pnpm add @aleatoriosolucoes/ui-native @aleatoriosolucoes/design-tokens
```

O app precisa de `react-native`, `react` 19 e `nativewind` 4, já configurado (Babel, Metro e `global.css`).

## Configurar o app

O pacote é publicado como fonte TSX, e não compilado: o NativeWind precisa transformar o JSX dos componentes para o `className` funcionar. Por isso o app faz dois ajustes.

Tailwind: inclua os arquivos do pacote no `content`, além do preset dos tokens.

```js
// tailwind.config.js
const { preset } = require('@aleatoriosolucoes/design-tokens/nativewind');
const uiNative = require('@aleatoriosolucoes/ui-native/tailwind');

module.exports = {
  presets: [require('nativewind/preset'), preset],
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}', uiNative.content],
};
```

Jest: deixe o Babel transformar o pacote, somando `@aleatoriosolucoes` à lista do `transformIgnorePatterns`.

```js
// jest.config.js
transformIgnorePatterns: [
  '/node_modules/(?!(.pnpm|react-native|@react-native|expo|@expo|nativewind|react-native-css-interop|@rn-primitives|@aleatoriosolucoes))',
],
```

## Usar

```tsx
import { Button } from '@aleatoriosolucoes/ui-native/components/button';
import { Text } from '@aleatoriosolucoes/ui-native/components/text';

<Button onPress={save}>
  <Text>Salvar</Text>
</Button>;
```

Componentes: `Badge`, `BrandLogo`, `Button`, `Card` (`CardHeader`, `CardTitle`, `CardDescription`, `CardContent`, `CardFooter`), `CheckRow`, `CountBadge`, `Input`, `Label`, `RadioGroup` (`RadioGroupItem`), `ReasonField`, `SegmentedControl`, `Separator`, `Skeleton`, `Tabs` (`TabsList`, `TabsTrigger`, `TabsContent`) e `Text`. O texto dentro de `Button` e `Badge` herda a cor da variante pelo `TextClassContext`.

## Escolhas, abas e selo

```tsx
<RadioGroup value={unit} onValueChange={setUnit} accessibilityLabel="Para qual unidade?">
  <RadioGroupItem value="101" label="Apto 101" description="Torre A" />
</RadioGroup>

<SegmentedControl accessibilityLabel="Tipo" value={kind} onValueChange={setKind}
  options={[{ value: 'EXPENSE', label: 'Despesa' }, { value: 'INCOME', label: 'Entrada' }]} />

<Tabs value={tab} onValueChange={setTab}>
  <TabsList><TabsTrigger value="unpaid" label="Não pagaram (3)" /></TabsList>
  <TabsContent value="unpaid">{/* ... */}</TabsContent>
</Tabs>

<CountBadge count={3} unit="pendência" unitPlural="pendências" />
```

```tsx
<CheckRow checked={on} onCheckedChange={setOn} label="Escolher Conta de luz" description="Vence dia 10" />
<ReasonField value={reason} onChangeText={setReason} label="Motivo da reprovação" error={serverError} />
<Button disabled={!isReasonValid(reason)} onPress={() => confirm(reason.trim())}><Text>Reprovar</Text></Button>
```

`CheckRow` é uma caixa `checkbox` com a linha inteira tocável (44 px); o `label` é o nome falado, então use um texto que distinga a linha ("Escolher Conta de luz"). `ReasonField` mostra o contador (`minLength` 3 e `maxLength` 500 por padrão) e quanto falta; `isReasonValid` diz se já dá para confirmar.

`SegmentedControl` e `RadioGroup` são `radiogroup`; `Tabs` troca o conteúdo da tela. `Tabs` e `RadioGroup` são só controlados: guarde `value` no estado do app. Tocar na opção já marcada não chama `onValueChange`. `TabsTrigger` aceita `badge` (por exemplo, um `CountBadge`).

O contêiner (`radiogroup`, `tablist`) não é marcado como `accessible`, porque no iOS isso esconderia as opções para o leitor de tela. Por isso o `accessibilityLabel` do grupo pode não ser anunciado no iOS; deixe o rótulo visível (um `Label` acima) e use `accessibilityLabel` nas opções. Não há `DateRangePicker` no mobile: o React Native não traz seletor de data e um próprio exigiria uma dependência nova (precisa de ADR).

## Logo do produto

```tsx
import { BrandLogo } from '@aleatoriosolucoes/ui-native/components/brand-logo';
import { Building2 } from 'lucide-react-native';

<BrandLogo
  mark={<Building2 color={colors[scheme].primaryForeground} size={20} />}
  name="Condomínio ERP"
/>;
```

No React Native o ícone não herda a cor do texto: passe a marca já na cor `primary-foreground` do tema. `colors` vem de `@aleatoriosolucoes/design-tokens/nativewind` e `scheme` é `'light'` ou `'dark'`.

## Adicionar um componente do React Native Reusables

Gere o componente com a CLI do React Native Reusables num app Expo e copie o arquivo para `src/components/`. Troque os imports com alias (`@/components/ui/text`, `@/lib/utils`) por imports relativos sem extensão, revise as cores, exporte em `src/index.ts` e escreva o teste.

## Desenvolver

```sh
pnpm --filter @aleatoriosolucoes/ui-native test   # Jest + jest-expo + Testing Library
```
