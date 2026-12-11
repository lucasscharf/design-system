import { render, screen, waitFor } from '@testing-library/react';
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

function SegmentedHarness({ initial }: { initial: string }) {
  const [value, setValue] = React.useState(initial);
  return (
    <SegmentedControl ariaLabel="Tipo" options={KINDS} value={value} onValueChange={setValue} />
  );
}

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

  it('troca ao clicar', async () => {
    const onValueChange = vi.fn();
    render(
      <SegmentedControl
        ariaLabel="Tipo"
        options={KINDS}
        value="EXPENSE"
        onValueChange={onValueChange}
      />,
    );
    await userEvent.click(screen.getByRole('radio', { name: 'Entrada' }));
    expect(onValueChange).toHaveBeenCalledWith('INCOME');
  });

  it('navega com as setas, pulando a opção desabilitada e dando a volta', async () => {
    const user = userEvent.setup();
    render(<SegmentedHarness initial="INCOME" />);
    screen.getByRole('radio', { name: 'Entrada' }).focus();
    // O Radix move o foco num setTimeout e só marca a opção se a seta ainda estiver pressionada:
    // por isso a tecla é segurada até o resultado aparecer.
    await user.keyboard('{ArrowRight>}');
    await waitFor(() => expect(screen.getByRole('radio', { name: 'Despesa' })).toBeChecked());
    expect(screen.getByRole('radio', { name: 'Despesa' })).toHaveFocus();
    await user.keyboard('{/ArrowRight}{ArrowLeft>}');
    await waitFor(() => expect(screen.getByRole('radio', { name: 'Entrada' })).toBeChecked());
    expect(screen.getByRole('radio', { name: 'Entrada' })).toHaveFocus();
    await user.keyboard('{/ArrowLeft}');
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

  it('sem unit usa "item" e "itens" e limita o texto em max', () => {
    render(<CountBadge count={150} />);
    expect(screen.getByRole('img', { name: '150 itens' })).toHaveTextContent('99+');
  });

  it('mostra o número exato em max e passa para "max+" em max + 1', () => {
    const { rerender } = render(<CountBadge count={99} />);
    expect(screen.getByRole('img', { name: '99 itens' })).toHaveTextContent(/^99$/);
    rerender(<CountBadge count={100} />);
    expect(screen.getByRole('img', { name: '100 itens' })).toHaveTextContent('99+');
  });

  it('trata NaN, infinito e negativo como zero e arredonda para baixo', () => {
    const { container, rerender } = render(<CountBadge count={Number.NaN} />);
    expect(container).toBeEmptyDOMElement();
    rerender(<CountBadge count={-3} />);
    expect(container).toBeEmptyDOMElement();
    rerender(<CountBadge count={Number.POSITIVE_INFINITY} showZero />);
    expect(screen.getByRole('img', { name: '0 itens' })).toBeInTheDocument();
    rerender(<CountBadge count={2.9} />);
    expect(screen.getByRole('img', { name: '2 itens' })).toBeInTheDocument();
  });

  it('repassa props do span sem trocar o papel nem o rótulo', () => {
    render(<CountBadge count={2} unit="mês" unitPlural="meses" data-testid="selo" role="status" />);
    expect(screen.getByTestId('selo')).toHaveAttribute('role', 'img');
    expect(screen.getByRole('img', { name: '2 meses' })).toBeInTheDocument();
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

type HarnessProps = {
  initial: DateRange;
  error?: string | false;
  min?: string;
  max?: string;
  disabled?: boolean;
};

function Harness({ initial, ...rest }: HarnessProps) {
  const [value, setValue] = React.useState(initial);
  return <DateRangePicker value={value} onValueChange={setValue} {...rest} />;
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

  it('avisa, com aria-invalid e descrição, quando a data inicial é depois da final', () => {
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

  it('repassa min e max aos dois campos', () => {
    render(<Harness initial={{ from: '', to: '' }} min="2026-01-01" max="2026-12-31" />);
    expect(screen.getByLabelText('De')).toHaveAttribute('min', '2026-01-01');
    expect(screen.getByLabelText('De')).toHaveAttribute('max', '2026-12-31');
    expect(screen.getByLabelText('Até')).toHaveAttribute('min', '2026-01-01');
    expect(screen.getByLabelText('Até')).toHaveAttribute('max', '2026-12-31');
  });

  it('não avisa com uma ponta só preenchida nem com from igual a to', () => {
    const { rerender } = render(<Harness initial={{ from: '2026-12-01', to: '' }} />);
    expect(screen.queryByRole('alert')).toBeNull();
    rerender(<Harness key="b" initial={{ from: '', to: '2026-12-01' }} />);
    expect(screen.queryByRole('alert')).toBeNull();
    rerender(<Harness key="c" initial={{ from: '2026-12-01', to: '2026-12-01' }} />);
    expect(screen.queryByRole('alert')).toBeNull();
  });

  it('desabilita os dois campos', () => {
    render(<Harness initial={{ from: '', to: '' }} disabled />);
    expect(screen.getByLabelText('De')).toBeDisabled();
    expect(screen.getByLabelText('Até')).toBeDisabled();
  });

  it('liga o alerta aos campos por aria-describedby e só marca aria-invalid com erro', () => {
    const { rerender } = render(<Harness initial={{ from: '', to: '' }} />);
    expect(screen.getByLabelText('De')).not.toHaveAttribute('aria-invalid');
    expect(screen.getByLabelText('Até')).not.toHaveAttribute('aria-describedby');
    rerender(<Harness key="e" initial={{ from: '', to: '' }} error="Erro do servidor." />);
    const alert = screen.getByRole('alert');
    expect(screen.getByLabelText('De')).toHaveAttribute('aria-describedby', alert.id);
    expect(screen.getByLabelText('Até')).toHaveAttribute('aria-describedby', alert.id);
  });

  it('error vazio ou false não esconde o aviso de período invertido', () => {
    const { rerender } = render(
      <Harness initial={{ from: '2026-12-10', to: '2026-12-01' }} error="" />,
    );
    expect(screen.getByRole('alert')).toHaveTextContent('A data inicial não pode');
    rerender(<Harness key="f" initial={{ from: '2026-12-10', to: '2026-12-01' }} error={false} />);
    expect(screen.getByRole('alert')).toHaveTextContent('A data inicial não pode');
  });

  it('data fora de min e max vira erro só no campo afetado', () => {
    render(
      <Harness
        initial={{ from: '2025-12-31', to: '2026-06-01' }}
        min="2026-01-01"
        max="2026-12-31"
      />,
    );
    expect(screen.getByRole('alert')).toHaveTextContent(
      'Informe datas entre 01/01/2026 e 31/12/2026.',
    );
    expect(screen.getByLabelText('De')).toHaveAttribute('aria-invalid', 'true');
    expect(screen.getByLabelText('Até')).not.toHaveAttribute('aria-invalid');
  });

  it('data acima de max com só max definido avisa e o limite igual é aceito', () => {
    const { rerender } = render(
      <Harness initial={{ from: '', to: '2027-01-01' }} max="2026-12-31" />,
    );
    expect(screen.getByRole('alert')).toHaveTextContent('Informe datas até 31/12/2026.');
    expect(screen.getByLabelText('Até')).toHaveAttribute('aria-invalid', 'true');
    rerender(<Harness key="g" initial={{ from: '', to: '2026-12-31' }} max="2026-12-31" />);
    expect(screen.queryByRole('alert')).toBeNull();
  });

  it('ignora min e max quando min é depois de max', () => {
    render(<Harness initial={{ from: '2026-06-01', to: '' }} min="2026-12-31" max="2026-01-01" />);
    expect(screen.queryByRole('alert')).toBeNull();
    expect(screen.getByLabelText('De')).not.toHaveAttribute('min');
    expect(screen.getByLabelText('De')).not.toHaveAttribute('max');
  });
});
