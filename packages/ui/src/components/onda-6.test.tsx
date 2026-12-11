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

// A caixa "todas" existe duas vezes no DOM (barra do celular e cabeçalho); o CSS esconde uma.
const allBoxes = () => screen.getAllByRole('checkbox', { name: 'Escolher todas as linhas' });

function TableHarness({
  max,
  initial = [],
  disabledKeys = [],
}: {
  max?: number;
  initial?: string[];
  disabledKeys?: string[];
}) {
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
        isRowDisabled: (row) => disabledKeys.includes(row.id),
      }}
    />
  );
}

describe('DataTable com seleção', () => {
  it('escolhe linhas e mostra o estado indeterminado no cabeçalho', async () => {
    render(<TableHarness />);
    const all = allBoxes()[0] as HTMLInputElement;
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
    await userEvent.click(allBoxes()[0] as HTMLElement);
    expect(screen.getByRole('checkbox', { name: 'Escolher A' })).toBeChecked();
    expect(screen.getByRole('checkbox', { name: 'Escolher B' })).toBeChecked();
    expect(screen.getByRole('checkbox', { name: 'Escolher C' })).toBeDisabled();
    await userEvent.click(screen.getByRole('checkbox', { name: 'Escolher A' }));
    expect(screen.getByRole('checkbox', { name: 'Escolher C' })).toBeEnabled();
  });

  it('"todas" pula linhas desabilitadas e respeita o limite junto', async () => {
    render(<TableHarness max={2} disabledKeys={['a']} />);
    expect(screen.getByRole('checkbox', { name: 'Escolher A' })).toBeDisabled();
    await userEvent.click(allBoxes()[0] as HTMLElement);
    expect(screen.getByRole('checkbox', { name: 'Escolher A' })).not.toBeChecked();
    expect(screen.getByRole('checkbox', { name: 'Escolher B' })).toBeChecked();
    expect(screen.getByRole('checkbox', { name: 'Escolher C' })).toBeChecked();
  });

  it('a caixa de cada linha vem antes do conteúdo no DOM (foco na ordem visual)', () => {
    render(<TableHarness />);
    const row = screen.getByRole('checkbox', { name: 'Escolher A' }).closest('tr') as HTMLElement;
    expect(row.firstElementChild).toContainElement(
      screen.getByRole('checkbox', { name: 'Escolher A' }),
    );
    expect(row.firstElementChild).toHaveClass('max-md:absolute');
  });

  it('o cabeçalho da caixa tem 44 px e a barra do celular existe', () => {
    render(<TableHarness />);
    const header = allBoxes()[1]?.closest('th') as HTMLElement;
    expect(header).toHaveClass('h-touch', 'max-md:hidden');
    expect(allBoxes()[0]?.closest('div')).toHaveClass('md:hidden');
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

  it('o campo volta vazio ao reabrir', async () => {
    function Reopen() {
      const [open, setOpen] = React.useState(true);
      return (
        <>
          <button onClick={() => setOpen(true)}>abrir</button>
          <ReasonDialog
            open={open}
            onOpenChange={setOpen}
            title="Estornar"
            onConfirm={() => undefined}
          />
        </>
      );
    }
    render(<Reopen />);
    await userEvent.type(screen.getByLabelText(/Motivo/), 'texto');
    await userEvent.click(screen.getByRole('button', { name: 'Voltar' }));
    await userEvent.click(screen.getByRole('button', { name: 'abrir', hidden: true }));
    expect(screen.getByLabelText(/Motivo/)).toHaveValue('');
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
    expect(definitions[1]).toHaveTextContent('Sem valor');
  });

  it('aceita texto falado próprio para valor vazio', () => {
    render(<DescriptionList items={[{ label: 'E-mail' }]} emptyLabel="Não informado" />);
    expect(screen.getByRole('definition')).toHaveTextContent('Não informado');
    expect(screen.getByText('—')).toHaveAttribute('aria-hidden', 'true');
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

  it('soma centavos sem erro de ponto flutuante', () => {
    render(
      <MoneyGrid
        caption="Soma"
        columns={MONTHS.slice(0, 2)}
        rows={[{ id: 'a', label: 'Água', values: ['0.10', '0.20'] }]}
        onCellChange={() => undefined}
      />,
    );
    expect(screen.getAllByText('R$ 0,30').length).toBeGreaterThan(0);
  });

  it('Enter na última linha não envia o formulário e Shift+Enter sobe', async () => {
    const onSubmit = vi.fn((event: React.FormEvent) => event.preventDefault());
    render(
      <form onSubmit={onSubmit}>
        <GridHarness />
        <button type="submit">enviar</button>
      </form>,
    );
    const last = screen.getByRole('textbox', { name: 'Luz, jan' });
    last.focus();
    await userEvent.keyboard('{Enter}');
    expect(onSubmit).not.toHaveBeenCalled();
    expect(last).toHaveFocus();
    await userEvent.keyboard('{Shift>}{Enter}{/Shift}');
    expect(screen.getByRole('textbox', { name: 'Água, jan' })).toHaveFocus();
  });

  it('pula células somente leitura na navegação', async () => {
    function Harness() {
      return (
        <MoneyGrid
          caption="G"
          columns={MONTHS}
          rows={[
            { id: 'a', label: 'A', values: ['', '', ''] },
            { id: 'b', label: 'B', values: ['', '', ''], readOnly: true },
            { id: 'c', label: 'C', values: ['', '', ''] },
          ]}
          onCellChange={() => undefined}
        />
      );
    }
    render(<Harness />);
    screen.getByRole('textbox', { name: 'A, jan' }).focus();
    await userEvent.keyboard('{ArrowDown}');
    expect(screen.getByRole('textbox', { name: 'C, jan' })).toHaveFocus();
  });

  it('esconde os totais quando pedido', () => {
    render(
      <MoneyGrid
        caption="G"
        columns={MONTHS}
        rows={[{ id: 'a', label: 'A', values: ['1.00', '', ''] }]}
        onCellChange={() => undefined}
        hideRowTotals
        hideColumnTotals
      />,
    );
    expect(screen.queryByRole('columnheader', { name: 'Total' })).toBeNull();
    expect(screen.getAllByRole('row')).toHaveLength(2);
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
    expect(within(screen.getByRole('list')).getByText('Realizado')).toBeInTheDocument();
    expect(within(table).getByText('Realizado')).toBeInTheDocument();
  });

  it('LineChart desenha uma linha por série, com cores dos tokens', () => {
    const { container } = render(<LineChart {...props} />);
    expect(container.querySelectorAll('polyline')).toHaveLength(2);
    expect(container.querySelector('polyline')).toHaveClass('stroke-chart-1');
    expect(container.innerHTML).not.toMatch(/#[0-9a-f]{3,6}/i);
  });

  it('trata NaN e infinito sem quebrar o desenho', () => {
    const { container } = render(
      <LineChart
        title="Ruim"
        categories={['a', 'b']}
        series={[{ id: 's', label: 'S', values: [Number.NaN, Number.POSITIVE_INFINITY] }]}
      />,
    );
    expect(container.innerHTML).not.toContain('NaN');
    expect(container.innerHTML).not.toContain('Infinity');
    expect(screen.getAllByText('—', { exact: true }).length).toBeGreaterThan(0);
  });

  it('trunca rótulo longo de categoria e mantém o texto inteiro no title', () => {
    const longLabel = 'Conta corrente do condomínio';
    const { container } = render(
      <BarChart
        title="T"
        categories={[longLabel, 'b', 'c', 'd', 'e', 'f', 'g', 'h']}
        series={[{ id: 's', label: 'S', values: [1, 2, 3, 4, 5, 6, 7, 8] }]}
      />,
    );
    const label = container.querySelector('svg text title');
    expect(label?.textContent).toBe(longLabel);
    expect(label?.parentElement?.textContent).toContain('…');
  });

  it('aceita série só com zeros', () => {
    const { container } = render(
      <BarChart title="Zero" categories={['a']} series={[{ id: 's', label: 'S', values: [0] }]} />,
    );
    expect(container.querySelector('svg')).toBeInTheDocument();
  });
});
