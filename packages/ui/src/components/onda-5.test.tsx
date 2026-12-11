import { render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import * as React from 'react';
import { describe, expect, it, vi } from 'vitest';

import { CountBadge } from './count-badge.js';
import { DateRangePicker, type DateRange } from './date-range-picker.js';
import { RadioGroup, RadioGroupItem } from './radio-group.js';
import { SegmentedControl } from './segmented-control.js';
import { TabNav, TabNavItem } from './tab-nav.js';

const KINDS = [
  { value: 'EXPENSE', label: 'Despesa' },
  { value: 'INCOME', label: 'Entrada' },
  { value: 'OTHER', label: 'Outra', disabled: true },
];

describe('SegmentedControl', () => {
  it('é um grupo de rádio com a opção marcada', () => {
    render(
      <SegmentedControl
        ariaLabel="Tipo de lançamento"
        options={KINDS}
        value="EXPENSE"
        onValueChange={() => undefined}
      />,
    );
    expect(screen.getByRole('radiogroup', { name: 'Tipo de lançamento' })).toBeInTheDocument();
    expect(screen.getByRole('radio', { name: 'Despesa' })).toBeChecked();
    expect(screen.getByRole('radio', { name: 'Entrada' })).not.toBeChecked();
  });

  it('troca ao clicar e com as setas, pulando a opção desabilitada', async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(
      <SegmentedControl
        ariaLabel="Tipo"
        options={KINDS}
        value="EXPENSE"
        onValueChange={onValueChange}
      />,
    );
    await user.click(screen.getByRole('radio', { name: 'Entrada' }));
    expect(onValueChange).toHaveBeenLastCalledWith('INCOME');
    screen.getByRole('radio', { name: 'Despesa' }).focus();
    await user.keyboard('{ArrowRight}');
    expect(onValueChange).toHaveBeenLastCalledWith('INCOME');
    expect(screen.getByRole('radio', { name: 'Outra' })).toBeDisabled();
  });
});

describe('RadioGroup com descrição', () => {
  it('liga rótulo e descrição à opção e notifica a mudança', async () => {
    const onValueChange = vi.fn();
    render(
      <RadioGroup aria-label="Quem precisa" defaultValue="ALL" onValueChange={onValueChange}>
        <RadioGroupItem value="ALL" label="Todos" description="Toda a equipe" />
        <RadioGroupItem value="ROLES" label="Por papel" />
      </RadioGroup>,
    );
    expect(screen.getByRole('radio', { name: /Todos/ })).toBeChecked();
    await userEvent.click(screen.getByLabelText('Por papel'));
    expect(onValueChange).toHaveBeenCalledWith('ROLES');
  });
});

describe('CountBadge', () => {
  it('anuncia a contagem no singular e no plural', () => {
    const { rerender } = render(<CountBadge count={1} unit="pendência" unitPlural="pendências" />);
    expect(screen.getByRole('img', { name: '1 pendência' })).toHaveTextContent('1');
    rerender(<CountBadge count={3} unit="pendência" unitPlural="pendências" />);
    expect(screen.getByRole('img', { name: '3 pendências' })).toHaveTextContent('3');
  });

  it('usa plural com "s" por padrão e limita o texto em max', () => {
    render(<CountBadge count={150} />);
    const badge = screen.getByRole('img', { name: '150 itens' });
    expect(badge).toHaveTextContent('99+');
  });

  it('some com zero, a menos que showZero', () => {
    const { container, rerender } = render(<CountBadge count={0} />);
    expect(container).toBeEmptyDOMElement();
    rerender(<CountBadge count={0} showZero />);
    expect(screen.getByRole('img', { name: '0 itens' })).toBeInTheDocument();
  });
});

describe('TabNav', () => {
  it('marca só o item ativo com aria-current e aceita link do roteador', () => {
    render(
      <TabNav aria-label="Finanças">
        <TabNavItem href="/a" active>
          Resumo
        </TabNavItem>
        <TabNavItem asChild>
          <a href="/b">Lançamentos</a>
        </TabNavItem>
      </TabNav>,
    );
    expect(screen.getByRole('navigation', { name: 'Finanças' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Resumo' })).toHaveAttribute('aria-current', 'page');
    expect(screen.getByRole('link', { name: 'Lançamentos' })).not.toHaveAttribute('aria-current');
  });
});

function Harness({ initial, error }: { initial: DateRange; error?: string }) {
  const [value, setValue] = React.useState(initial);
  return <DateRangePicker value={value} onValueChange={setValue} error={error} />;
}

describe('DateRangePicker', () => {
  it('rotula os campos e atualiza cada ponta', async () => {
    const user = userEvent.setup();
    render(<Harness initial={{ from: '', to: '' }} />);
    expect(screen.getByRole('group', { name: 'Período' })).toBeInTheDocument();
    await user.type(screen.getByLabelText('De'), '2026-11-01');
    await user.type(screen.getByLabelText('Até'), '2026-11-30');
    expect(screen.getByLabelText('De')).toHaveValue('2026-11-01');
    expect(screen.getByLabelText('Até')).toHaveValue('2026-11-30');
    expect(screen.queryByRole('alert')).toBeNull();
  });

  it('avisa quando a data inicial é depois da final', () => {
    render(<Harness initial={{ from: '2026-12-10', to: '2026-12-01' }} />);
    expect(screen.getByRole('alert')).toHaveTextContent(
      'A data inicial não pode ser depois da data final.',
    );
    expect(screen.getByLabelText('De')).toHaveAttribute('aria-invalid', 'true');
    expect(screen.getByLabelText('Até')).toHaveAccessibleDescription(/data inicial/);
  });

  it('limita o calendário de cada campo pela outra ponta', () => {
    render(<Harness initial={{ from: '2026-12-01', to: '2026-12-10' }} />);
    expect(screen.getByLabelText('De')).toHaveAttribute('max', '2026-12-10');
    expect(screen.getByLabelText('Até')).toHaveAttribute('min', '2026-12-01');
  });

  it('mostra o erro externo no lugar do de período', () => {
    render(<Harness initial={{ from: '', to: '' }} error="Período máximo de 90 dias." />);
    expect(screen.getByRole('alert')).toHaveTextContent('Período máximo de 90 dias.');
  });
});
