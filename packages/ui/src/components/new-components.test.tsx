import { render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

import { CompetencePicker } from './competence-picker.js';
import { DataTable } from './data-table.js';
import { Field } from './field.js';
import { Input } from './input.js';
import { MonthCalendar } from './month-calendar.js';
import { SituationBadge } from './situation-badge.js';

describe('Field', () => {
  it('liga rótulo, dica e erro ao campo', () => {
    render(
      <Field label="Descrição" hint="Ex.: conta de luz" error="Informe a descrição" required>
        <Input />
      </Field>,
    );
    const input = screen.getByRole('textbox', { name: /Descrição/ });
    expect(input).toHaveAttribute('aria-invalid', 'true');
    expect(input).toHaveAccessibleDescription('Ex.: conta de luz Informe a descrição');
  });
});

describe('DataTable', () => {
  it('renderiza linhas com papéis de tabela', () => {
    render(
      <DataTable
        caption="Unidades"
        columns={[
          { id: 'label', header: 'Unidade', cell: (r: { id: string }) => r.id, primary: true },
          { id: 'x', header: 'Valor', cell: () => 'R$ 1,00', align: 'right' },
        ]}
        rows={[{ id: 'A-101' }, { id: 'A-102' }]}
        getRowKey={(r) => r.id}
      />,
    );
    expect(screen.getByRole('table', { name: 'Unidades' })).toBeInTheDocument();
    expect(screen.getAllByRole('row')).toHaveLength(3);
    expect(screen.getByRole('cell', { name: 'A-102' })).toBeInTheDocument();
  });
});

describe('CompetencePicker', () => {
  it('avança e volta o mês', async () => {
    const onChange = vi.fn();
    render(<CompetencePicker value="2026-11" onChange={onChange} max="2026-11" />);
    expect(screen.getByText('Novembro de 2026')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Próximo mês' })).toBeDisabled();
    await userEvent.click(screen.getByRole('button', { name: 'Mês anterior' }));
    expect(onChange).toHaveBeenCalledWith('2026-10');
  });
});

describe('MonthCalendar', () => {
  it('só permite escolher dias disponíveis', async () => {
    const onSelect = vi.fn();
    render(
      <MonthCalendar
        month="2026-12"
        days={{
          '2026-12-05': { available: true },
          '2026-12-06': { available: false, note: 'Reservado' },
        }}
        onSelect={onSelect}
      />,
    );
    expect(
      screen.getByRole('button', { name: '6/12/2026, indisponível: Reservado' }),
    ).toBeDisabled();
    await userEvent.click(screen.getByRole('button', { name: '5/12/2026, disponível' }));
    expect(onSelect).toHaveBeenCalledWith('2026-12-05');
  });
});

describe('SituationBadge', () => {
  it('mostra o rótulo com o tom', () => {
    render(<SituationBadge tone="success" label="Publicado" />);
    expect(screen.getByText('Publicado')).toHaveAttribute('data-tone', 'success');
  });
});
