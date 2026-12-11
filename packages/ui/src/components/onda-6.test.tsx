import { render, screen, within } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import * as React from 'react';
import { describe, expect, it, vi } from 'vitest';

import { BarChart, LineChart } from './chart.js';
import { DataTable } from './data-table.js';
import { DescriptionList } from './description-list.js';
import { MoneyGrid, type MoneyGridRow } from './money-grid.js';
import { ReasonDialog } from './reason-dialog.js';

type Item = { id: string; name: string };
const ITEMS: Item[] = ['A', 'B', 'C'].map((name) => ({ id: name.toLowerCase(), name }));

function TableHarness({ max, initial = [] }: { max?: number; initial?: string[] }) {
  const [keys, setKeys] = React.useState<ReadonlySet<string>>(new Set(initial));
  return (
    <DataTable
      caption="Contas"
      rows={ITEMS}
      getRowKey={(row) => row.id}
      columns={[{ id: 'name', header: 'Nome', cell: (row) => row.name }]}
      selection={{
        selectedKeys: keys,
        onSelectionChange: setKeys,
        rowLabel: (row) => `Escolher ${row.name}`,
        maxSelected: max,
      }}
    />
  );
}

describe('DataTable com seleção', () => {
  it('escolhe linhas e mostra o estado indeterminado no cabeçalho', async () => {
    render(<TableHarness />);
    const all = screen.getByRole('checkbox', { name: 'Escolher todas as linhas' });
    expect(all).not.toBeChecked();
    await userEvent.click(screen.getByRole('checkbox', { name: 'Escolher B' }));
    expect(screen.getByRole('checkbox', { name: 'Escolher B' })).toBeChecked();
    expect((all as HTMLInputElement).indeterminate).toBe(true);
    await userEvent.click(all);
    expect(all).toBeChecked();
    expect((all as HTMLInputElement).indeterminate).toBe(false);
    await userEvent.click(all);
    expect(screen.getByRole('checkbox', { name: 'Escolher A' })).not.toBeChecked();
  });

  it('respeita o limite de seleção', async () => {
    render(<TableHarness max={2} />);
    await userEvent.click(screen.getByRole('checkbox', { name: 'Escolher todas as linhas' }));
    expect(screen.getByRole('checkbox', { name: 'Escolher A' })).toBeChecked();
    expect(screen.getByRole('checkbox', { name: 'Escolher B' })).toBeChecked();
    expect(screen.getByRole('checkbox', { name: 'Escolher C' })).toBeDisabled();
    await userEvent.click(screen.getByRole('checkbox', { name: 'Escolher A' }));
    expect(screen.getByRole('checkbox', { name: 'Escolher C' })).toBeEnabled();
  });

  it('não ganha caixas sem a prop selection', () => {
    render(
      <DataTable
        caption="Contas"
        rows={ITEMS}
        getRowKey={(row) => row.id}
        columns={[{ id: 'name', header: 'Nome', cell: (row) => row.name }]}
      />,
    );
    expect(screen.queryByRole('checkbox')).toBeNull();
  });
});

describe('ReasonDialog', () => {
  const setup = (onConfirm = vi.fn()) => {
    render(
      <ReasonDialog
        open
        onOpenChange={() => undefined}
        title="Reprovar conta"
        label="Motivo da reprovação"
        confirmLabel="Reprovar"
        minLength={5}
        maxLength={20}
        onConfirm={onConfirm}
      />,
    );
    return onConfirm;
  };

  it('só confirma com o mínimo de caracteres e entrega o motivo aparado', async () => {
    const onConfirm = setup();
    const confirm = screen.getByRole('button', { name: 'Reprovar' });
    expect(confirm).toBeDisabled();
    const field = screen.getByLabelText(/Motivo da reprovação/);
    await userEvent.type(field, '  abc ');
    expect(confirm).toBeDisabled();
    expect(screen.getByText(/faltam 2/)).toBeInTheDocument();
    await userEvent.type(field, 'de ');
    expect(confirm).toBeEnabled();
    await userEvent.click(confirm);
    expect(onConfirm).toHaveBeenCalledWith('abc de');
  });

  it('limita o tamanho e mostra o contador e o erro do servidor', async () => {
    setup();
    const field = screen.getByLabelText(/Motivo da reprovação/);
    await userEvent.type(field, 'x'.repeat(30));
    expect(field).toHaveValue('x'.repeat(20));
    expect(screen.getByText('20/20')).toBeInTheDocument();
  });

  it('mostra o erro recebido', () => {
    render(
      <ReasonDialog
        open
        onOpenChange={() => undefined}
        title="Cancelar"
        error="Não foi possível cancelar."
        onConfirm={() => undefined}
      />,
    );
    expect(screen.getByText('Não foi possível cancelar.')).toBeInTheDocument();
  });
});

describe('DescriptionList', () => {
  it('lista rótulos e valores, com vazio, oculto e mascarado', () => {
    render(
      <DescriptionList
        aria-label="Fornecedor"
        items={[
          { label: 'CNPJ', value: '**.***.***/0001-**', masked: true },
          { label: 'Contato', value: undefined },
          { label: 'Observações', value: 'x', hidden: true },
        ]}
      />,
    );
    const terms = screen.getAllByRole('term');
    expect(terms.map((t) => t.textContent)).toEqual(['CNPJ', 'Contato']);
    const definitions = screen.getAllByRole('definition');
    expect(definitions[0]).toHaveTextContent('parcialmente oculto');
    expect(definitions[1]).toHaveTextContent('—');
  });
});

const MONTHS = [
  { id: '2026-01', label: 'jan', sublabel: '2026' },
  { id: '2026-02', label: 'fev', sublabel: '2026' },
  { id: '2026-03', label: 'mar', sublabel: '2026' },
];

function GridHarness() {
  const [rows, setRows] = React.useState<MoneyGridRow[]>([
    { id: 'agua', label: 'Água', values: ['10.00', '20.00', ''] },
    { id: 'luz', label: 'Luz', values: ['5.50', '', ''] },
  ]);
  return (
    <MoneyGrid
      caption="Orçamento"
      columns={MONTHS}
      rows={rows}
      onCellChange={(rowId, index, value) =>
        setRows((current) =>
          current.map((row) =>
            row.id === rowId
              ? { ...row, values: row.values.map((v, i) => (i === index ? value : v)) }
              : row,
          ),
        )
      }
    />
  );
}

describe('MoneyGrid', () => {
  it('soma por linha e por coluna e atualiza ao digitar', async () => {
    render(<GridHarness />);
    const table = screen.getByRole('table', { name: 'Orçamento' });
    const rows = within(table).getAllByRole('row');
    expect(rows).toHaveLength(4);
    expect(rows[1]).toHaveTextContent('R$ 30,00');
    expect(rows[3]).toHaveTextContent('R$ 35,50');
    await userEvent.type(screen.getByRole('textbox', { name: 'Luz, mar' }), '1000');
    expect(rows[3]).toHaveTextContent('R$ 45,50');
  });

  it('anda entre as células com as setas e Enter', async () => {
    render(<GridHarness />);
    const first = screen.getByRole('textbox', { name: 'Água, jan' });
    first.focus();
    await userEvent.keyboard('{ArrowRight}');
    expect(screen.getByRole('textbox', { name: 'Água, fev' })).toHaveFocus();
    await userEvent.keyboard('{ArrowDown}');
    expect(screen.getByRole('textbox', { name: 'Luz, fev' })).toHaveFocus();
    await userEvent.keyboard('{ArrowLeft}');
    expect(screen.getByRole('textbox', { name: 'Luz, jan' })).toHaveFocus();
    await userEvent.keyboard('{ArrowLeft}');
    expect(screen.getByRole('textbox', { name: 'Luz, jan' })).toHaveFocus();
    await userEvent.keyboard('{ArrowUp}');
    expect(first).toHaveFocus();
    await userEvent.keyboard('{Enter}');
    expect(screen.getByRole('textbox', { name: 'Luz, jan' })).toHaveFocus();
  });

  it('em modo leitura não tem campos', () => {
    render(
      <MoneyGrid
        caption="Orçamento"
        readOnly
        columns={MONTHS}
        rows={[{ id: 'a', label: 'Água', values: ['1.00', '1.00', '1.00'] }]}
        onCellChange={() => undefined}
      />,
    );
    expect(screen.queryByRole('textbox')).toBeNull();
  });
});

describe('BarChart e LineChart', () => {
  const props = {
    title: 'Previsto x realizado',
    categories: ['jan', 'fev'],
    series: [
      { id: 'p', label: 'Previsto', values: [100, -50] },
      { id: 'r', label: 'Realizado', values: [80, 20] },
    ],
  };

  it('BarChart é uma imagem com resumo e tabela alternativa', () => {
    const { container } = render(<BarChart {...props} />);
    const image = screen.getByRole('img', { name: 'Previsto x realizado' });
    expect(image).toHaveAccessibleDescription(/Previsto: jan 100; fev -50/);
    expect(container.querySelectorAll('rect')).toHaveLength(4);
    const table = screen.getByRole('table', { name: 'Previsto x realizado', hidden: true });
    expect(within(table).getAllByRole('row', { hidden: true })).toHaveLength(3);
    expect(screen.getAllByText('Realizado')).toHaveLength(2);
  });

  it('LineChart desenha uma linha por série, com cores dos tokens', () => {
    const { container } = render(<LineChart {...props} />);
    expect(container.querySelectorAll('polyline')).toHaveLength(2);
    expect(container.querySelector('polyline')).toHaveClass('stroke-chart-1');
    expect(container.innerHTML).not.toMatch(/#[0-9a-f]{3,6}/i);
  });

  it('aceita série só com zeros', () => {
    const { container } = render(
      <BarChart title="Zero" categories={['a']} series={[{ id: 's', label: 'S', values: [0] }]} />,
    );
    expect(container.querySelector('svg')).toBeInTheDocument();
  });
});
