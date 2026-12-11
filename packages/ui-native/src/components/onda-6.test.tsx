import { fireEvent, render, screen } from '@testing-library/react-native';
import * as React from 'react';

import { CheckRow } from './check-row';
import { isReasonValid, ReasonField } from './reason-field';

describe('CheckRow', () => {
  it('é uma caixa com o rótulo da linha e alterna ao toque', async () => {
    const onCheckedChange = jest.fn();
    await render(
      <CheckRow
        checked={false}
        onCheckedChange={onCheckedChange}
        label="Escolher Conta de luz"
        description="Vence dia 10"
      />,
    );
    const box = screen.getByRole('checkbox', {
      name: 'Escolher Conta de luz. Vence dia 10',
      checked: false,
    });
    await fireEvent.press(box);
    expect(onCheckedChange).toHaveBeenCalledWith(true);
  });

  it('marcada devolve falso e desabilitada não responde', async () => {
    const onCheckedChange = jest.fn();
    await render(
      <>
        <CheckRow checked onCheckedChange={onCheckedChange} label="A" />
        <CheckRow checked={false} onCheckedChange={onCheckedChange} label="B" disabled />
      </>,
    );
    await fireEvent.press(screen.getByRole('checkbox', { name: 'A', checked: true }));
    expect(onCheckedChange).toHaveBeenCalledWith(false);
    expect(screen.getByRole('checkbox', { name: 'B' })).toBeDisabled();
  });
});

describe('ReasonField', () => {
  function Harness({ onValue }: { onValue?: (v: string) => void }) {
    const [value, setValue] = React.useState('');
    return (
      <ReasonField
        value={value}
        onChangeText={(next) => {
          setValue(next);
          onValue?.(next);
        }}
        label="Motivo da reprovação"
        maxLength={10}
        testID="motivo"
      />
    );
  }

  it('mostra o contador e quanto falta, e acompanha a digitação', async () => {
    await render(<Harness />);
    expect(screen.getByTestId('motivo-counter')).toHaveTextContent(/^0\/10\. Escreva pelo menos 3/);
    await fireEvent.changeText(screen.getByLabelText('Motivo da reprovação, obrigatório'), 'abcd');
    expect(screen.getByTestId('motivo-counter')).toHaveTextContent('4/10. Motivo suficiente.');
  });

  it('limita o tamanho no campo e mostra o erro', async () => {
    await render(
      <ReasonField value="" onChangeText={() => undefined} maxLength={10} error="Falhou" />,
    );
    expect(screen.getByLabelText('Motivo, obrigatório').props.maxLength).toBe(10);
    expect(screen.getByText('Falhou')).toBeTruthy();
  });

  it('isReasonValid ignora espaços nas pontas', () => {
    expect(isReasonValid('  ab  ')).toBe(false);
    expect(isReasonValid(' abc ')).toBe(true);
    expect(isReasonValid('ab', 2)).toBe(true);
  });
});
