import { fireEvent, render, screen } from '@testing-library/react-native';

import { CountBadge } from './count-badge';
import { RadioGroup, RadioGroupItem } from './radio-group';
import { SegmentedControl } from './segmented-control';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './tabs';
import { Text } from './text';

describe('RadioGroup', () => {
  it('marca a opção escolhida e notifica o toque', async () => {
    const onValueChange = jest.fn();
    await render(
      <RadioGroup
        value="101"
        onValueChange={onValueChange}
        accessibilityLabel="Unidade"
        testID="grupo"
      >
        <RadioGroupItem value="101" label="Apto 101" description="Torre A" />
        <RadioGroupItem value="102" label="Apto 102" />
      </RadioGroup>,
    );

    // O contêiner não é `accessible` (no iOS isso esconderia as opções), então se confere a prop.
    expect(screen.getByTestId('grupo').props.accessibilityRole).toBe('radiogroup');
    expect(screen.getByLabelText('Unidade')).toBeTruthy();
    expect(screen.getByRole('radio', { name: 'Apto 101. Torre A', checked: true })).toBeTruthy();
    await fireEvent.press(screen.getByRole('radio', { name: 'Apto 102' }));
    expect(onValueChange).toHaveBeenCalledWith('102');
  });

  it('opção desabilitada não responde', async () => {
    await render(
      <RadioGroup value="a" onValueChange={() => undefined}>
        <RadioGroupItem value="b" label="B" disabled />
      </RadioGroup>,
    );

    expect(screen.getByRole('radio', { name: 'B' })).toBeDisabled();
  });

  it('o item fora do grupo é erro de uso', async () => {
    jest.spyOn(console, 'error').mockImplementation(() => undefined);
    await expect(render(<RadioGroupItem value="a" label="A" />)).rejects.toThrow(/RadioGroup/);
  });
});

describe('SegmentedControl', () => {
  const options = [
    { value: 'EXPENSE', label: 'Despesa' },
    { value: 'INCOME', label: 'Entrada' },
  ];

  it('é um grupo de rádio e troca a opção ao toque', async () => {
    const onValueChange = jest.fn();
    await render(
      <SegmentedControl
        accessibilityLabel="Tipo"
        testID="segmentos"
        options={options}
        value="EXPENSE"
        onValueChange={onValueChange}
      />,
    );

    expect(screen.getByTestId('segmentos').props.accessibilityRole).toBe('radiogroup');
    expect(screen.getByRole('radio', { name: 'Despesa', checked: true })).toBeTruthy();
    await fireEvent.press(screen.getByRole('radio', { name: 'Entrada' }));
    expect(onValueChange).toHaveBeenCalledWith('INCOME');
  });
});

describe('Tabs', () => {
  it('mostra só o painel da aba selecionada', async () => {
    const onValueChange = jest.fn();
    await render(
      <Tabs value="unpaid" onValueChange={onValueChange}>
        <TabsList testID="abas">
          <TabsTrigger value="unpaid" label="Não pagaram (2)" />
          <TabsTrigger value="paid" label="Pagaram (1)" />
        </TabsList>
        <TabsContent value="unpaid">
          <Text>Lista dos que devem</Text>
        </TabsContent>
        <TabsContent value="paid">
          <Text>Lista dos que pagaram</Text>
        </TabsContent>
      </Tabs>,
    );

    expect(screen.getByTestId('abas').props.accessibilityRole).toBe('tablist');
    expect(screen.getByRole('tab', { name: 'Não pagaram (2)', selected: true })).toBeTruthy();
    expect(screen.getByText('Lista dos que devem')).toBeTruthy();
    expect(screen.queryByText('Lista dos que pagaram')).toBeNull();
    await fireEvent.press(screen.getByRole('tab', { name: 'Pagaram (1)' }));
    expect(onValueChange).toHaveBeenCalledWith('paid');
  });

  it('a aba fora de Tabs é erro de uso', async () => {
    jest.spyOn(console, 'error').mockImplementation(() => undefined);
    await expect(render(<TabsTrigger value="a" label="A" />)).rejects.toThrow(/Tabs/);
  });
});

describe('CountBadge', () => {
  it('fala o número com o substantivo no singular ou plural', async () => {
    const { rerender } = await render(
      <CountBadge count={1} unit="pendência" unitPlural="pendências" />,
    );
    expect(screen.getByLabelText('1 pendência')).toBeTruthy();
    await rerender(<CountBadge count={3} unit="pendência" unitPlural="pendências" />);
    expect(screen.getByLabelText('3 pendências')).toBeTruthy();
  });

  it('limita o texto em max e some com zero', async () => {
    const { rerender } = await render(<CountBadge count={150} />);
    expect(screen.getByLabelText('150 itens')).toBeTruthy();
    expect(screen.getByText('99+')).toBeTruthy();
    await rerender(<CountBadge count={0} testID="selo" />);
    expect(screen.queryByTestId('selo')).toBeNull();
    await rerender(<CountBadge count={0} showZero testID="selo" />);
    expect(screen.getByTestId('selo')).toBeTruthy();
  });
});
