import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { MoneyText } from './money-text.js';

describe('MoneyText', () => {
  it('formata string decimal em BRL', () => {
    render(<MoneyText value="1234.5" data-testid="v" />);
    expect(screen.getByTestId('v').textContent).toBe('R$ 1.234,50');
  });

  it('formata negativos', () => {
    render(<MoneyText value="-80" data-testid="v" />);
    expect(screen.getByTestId('v').textContent).toBe('-R$ 80,00');
  });

  it('colore entradas e saídas quando pedido', () => {
    render(
      <>
        <MoneyText value="10.00" colorize data-testid="in" />
        <MoneyText value="-10.00" colorize data-testid="out" />
        <MoneyText value="0.00" colorize data-testid="zero" />
      </>,
    );
    expect(screen.getByTestId('in')).toHaveClass('text-success');
    expect(screen.getByTestId('out')).toHaveClass('text-destructive');
    expect(screen.getByTestId('zero')).not.toHaveClass('text-success', 'text-destructive');
  });

  it('mostra o fallback para valor inválido', () => {
    render(<MoneyText value="dez reais" />);
    expect(screen.getByText('—')).toBeInTheDocument();
  });
});
