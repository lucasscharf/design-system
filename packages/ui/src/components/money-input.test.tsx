import { render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { useState } from 'react';
import { describe, expect, it, vi } from 'vitest';

import { MoneyInput } from './money-input.js';

function Controlled({ onValue }: { onValue: (value: string) => void }) {
  const [value, setValue] = useState('');
  return (
    <MoneyInput
      aria-label="Valor"
      value={value}
      onValueChange={(next) => {
        setValue(next);
        onValue(next);
      }}
    />
  );
}

describe('MoneyInput', () => {
  it('preenche os centavos da direita para a esquerda e emite string decimal', async () => {
    const onValue = vi.fn();
    render(<Controlled onValue={onValue} />);
    const input = screen.getByLabelText('Valor');

    await userEvent.type(input, '123456');

    expect(input).toHaveValue('R$ 1.234,56');
    expect(onValue).toHaveBeenLastCalledWith('1234.56');
  });

  it('ignora letras e apaga até ficar vazio', async () => {
    const onValue = vi.fn();
    render(<Controlled onValue={onValue} />);
    const input = screen.getByLabelText('Valor');

    await userEvent.type(input, '5a0');
    expect(input).toHaveValue('R$ 0,50');

    await userEvent.type(input, '{Backspace}{Backspace}');
    expect(input).toHaveValue('');
    expect(onValue).toHaveBeenLastCalledWith('');
  });

  it('mostra o valor inicial vindo da API e envia o decimal no formulário', () => {
    const { container } = render(
      <form>
        <MoneyInput aria-label="Cota" name="amount" defaultValue="350.5" />
      </form>,
    );
    expect(screen.getByLabelText('Cota')).toHaveValue('R$ 350,50');
    const hidden = container.querySelector('input[type="hidden"][name="amount"]');
    expect(hidden).toHaveValue('350.5');
  });

  it('usa teclado numérico no celular', () => {
    render(<MoneyInput aria-label="Valor" />);
    expect(screen.getByLabelText('Valor')).toHaveAttribute('inputmode', 'numeric');
  });
});
