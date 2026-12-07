import { render, screen, waitFor } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { useState } from 'react';
import { beforeAll, describe, expect, it, vi } from 'vitest';

import { Avatar, getInitials } from './avatar.js';
import { Combobox, type ComboboxOption } from './combobox.js';
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  InputGroupText,
} from './input-group.js';
import { Popover, PopoverContent, PopoverTrigger } from './popover.js';
import { Progress } from './progress.js';
import { RadioGroup, RadioGroupItem } from './radio-group.js';
import { Spinner } from './spinner.js';
import { Switch } from './switch.js';
import { ToggleGroup, ToggleGroupItem } from './toggle-group.js';
import { Tooltip, TooltipContent, TooltipTrigger } from './tooltip.js';

beforeAll(() => {
  globalThis.ResizeObserver ??= class {
    observe() {}
    unobserve() {}
    disconnect() {}
  };
});

describe('Popover', () => {
  it('abre pelo gatilho e fecha com Escape', async () => {
    const user = userEvent.setup();
    render(
      <Popover>
        <PopoverTrigger>Abrir</PopoverTrigger>
        <PopoverContent>Conteúdo</PopoverContent>
      </Popover>,
    );
    expect(screen.queryByText('Conteúdo')).not.toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Abrir' }));
    expect(screen.getByText('Conteúdo')).toBeInTheDocument();
    await user.keyboard('{Escape}');
    await waitFor(() => expect(screen.queryByText('Conteúdo')).not.toBeInTheDocument());
  });
});

describe('Tooltip', () => {
  it('mostra a dica no foco do gatilho', async () => {
    const user = userEvent.setup();
    render(
      <Tooltip>
        <TooltipTrigger>Ajuda</TooltipTrigger>
        <TooltipContent>Texto da ajuda</TooltipContent>
      </Tooltip>,
    );
    await user.tab();
    expect(await screen.findByRole('tooltip')).toHaveTextContent('Texto da ajuda');
  });
});

describe('RadioGroup', () => {
  it('seleciona uma opção por rótulo e pelas setas', async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(
      <RadioGroup aria-label="Turno" defaultValue="m" onValueChange={onValueChange}>
        <RadioGroupItem value="m" label="Manhã" description="07h às 12h" />
        <RadioGroupItem value="t" label="Tarde" />
      </RadioGroup>,
    );
    expect(screen.getByRole('radiogroup', { name: 'Turno' })).toBeInTheDocument();
    expect(screen.getByRole('radio', { name: /Manhã/ })).toBeChecked();
    await user.click(screen.getByRole('radio', { name: 'Tarde' }));
    expect(onValueChange).toHaveBeenCalledWith('t');
    await user.keyboard('{ArrowUp}');
    expect(screen.getByRole('radio', { name: /Manhã/ })).toHaveFocus();
  });
});

describe('Switch', () => {
  it('alterna com clique e teclado e expõe o estado', async () => {
    const user = userEvent.setup();
    const onCheckedChange = vi.fn();
    render(<Switch aria-label="Ativo" onCheckedChange={onCheckedChange} />);
    const control = screen.getByRole('switch', { name: 'Ativo' });
    expect(control).toHaveAttribute('aria-checked', 'false');
    await user.click(control);
    expect(control).toHaveAttribute('aria-checked', 'true');
    await user.keyboard(' ');
    expect(onCheckedChange).toHaveBeenLastCalledWith(false);
  });
});

describe('Avatar', () => {
  it('mostra as iniciais e o nome como rótulo quando não há imagem', () => {
    render(<Avatar name="Maria da Silva" />);
    const avatar = screen.getByRole('img', { name: 'Maria da Silva' });
    expect(avatar).toHaveTextContent('MS');
  });

  it('calcula iniciais de nomes simples e vazios', () => {
    expect(getInitials('maria')).toBe('M');
    expect(getInitials('  ')).toBe('');
  });
});

describe('Spinner', () => {
  it('é um status com texto para leitor de tela', () => {
    const { rerender } = render(<Spinner />);
    expect(screen.getByRole('status')).toHaveTextContent('Carregando');
    rerender(<Spinner label="Salvando" />);
    expect(screen.getByRole('status', { name: '' })).toHaveTextContent('Salvando');
  });
});

describe('Progress', () => {
  it('expõe a barra de progresso com o valor', () => {
    render(<Progress aria-label="Matrícula" value={40} />);
    const bar = screen.getByRole('progressbar', { name: 'Matrícula' });
    expect(bar).toHaveAttribute('aria-valuenow', '40');
    expect(bar).toHaveAttribute('aria-valuemax', '100');
  });
});

describe('InputGroup', () => {
  it('mostra adornos e aciona o botão sem enviar o formulário', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    const onSubmit = vi.fn((event: { preventDefault: () => void }) => event.preventDefault());
    render(
      <form onSubmit={onSubmit}>
        <InputGroup>
          <InputGroupAddon>
            <InputGroupText>R$</InputGroupText>
          </InputGroupAddon>
          <InputGroupInput aria-label="Valor" />
          <InputGroupAddon align="end">
            <InputGroupButton onClick={onClick}>Aplicar</InputGroupButton>
          </InputGroupAddon>
        </InputGroup>
      </form>,
    );
    expect(screen.getByText('R$')).toBeInTheDocument();
    await user.type(screen.getByRole('textbox', { name: 'Valor' }), '10');
    await user.click(screen.getByRole('button', { name: 'Aplicar' }));
    expect(onClick).toHaveBeenCalledOnce();
    expect(onSubmit).not.toHaveBeenCalled();
  });
});

describe('ToggleGroup', () => {
  it('seleciona um item por vez e comunica o estado', async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(
      <ToggleGroup type="single" aria-label="Visão" onValueChange={onValueChange}>
        <ToggleGroupItem value="lista">Lista</ToggleGroupItem>
        <ToggleGroupItem value="grade">Grade</ToggleGroupItem>
      </ToggleGroup>,
    );
    const grade = screen.getByRole('radio', { name: 'Grade' });
    await user.click(grade);
    expect(onValueChange).toHaveBeenCalledWith('grade');
    expect(grade).toBeChecked();
    await user.click(screen.getByRole('radio', { name: 'Lista' }));
    expect(grade).not.toBeChecked();
  });
});

const OPTIONS: ComboboxOption[] = [
  { value: '1', label: 'Ana Souza' },
  { value: '2', label: 'Álvaro Lima' },
  { value: '3', label: 'Bruno Dias', disabled: true },
  { value: '4', label: 'Carla Rocha' },
];

function Controlled({ onChange }: { onChange?: (value: string | null) => void }) {
  const [value, setValue] = useState<string | null>(null);
  return (
    <Combobox
      aria-label="Aluno"
      options={OPTIONS}
      value={value}
      onValueChange={(next) => {
        setValue(next);
        onChange?.(next);
      }}
      clearable
      name="aluno"
    />
  );
}

describe('Combobox', () => {
  it('segue o padrão combobox: foco no campo, listbox e opção ativa', async () => {
    const user = userEvent.setup();
    render(<Controlled />);
    const input = screen.getByRole('combobox', { name: 'Aluno' });
    expect(input).toHaveAttribute('aria-expanded', 'false');
    await user.click(input);
    expect(input).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByRole('listbox', { name: 'Aluno' })).toBeInTheDocument();
    expect(screen.getAllByRole('option')).toHaveLength(4);
    const first = screen.getAllByRole('option')[0];
    expect(input).toHaveAttribute('aria-activedescendant', first?.id);
    expect(input).toHaveFocus();
  });

  it('filtra ignorando acentos e seleciona com o teclado', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<Controlled onChange={onChange} />);
    const input = screen.getByRole('combobox');
    await user.type(input, 'alv');
    expect(screen.getAllByRole('option')).toHaveLength(1);
    await user.keyboard('{Enter}');
    expect(onChange).toHaveBeenCalledWith('2');
    expect(input).toHaveValue('Álvaro Lima');
    expect(input).toHaveAttribute('aria-expanded', 'false');
    expect(document.querySelector('input[type="hidden"][name="aluno"]')).toHaveValue('2');
  });

  it('navega com as setas, pulando opção desabilitada, e seleciona com clique', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<Controlled onChange={onChange} />);
    const input = screen.getByRole('combobox');
    await user.click(input);
    await user.keyboard('{ArrowDown}{ArrowDown}');
    const options = screen.getAllByRole('option');
    expect(input).toHaveAttribute('aria-activedescendant', options[3]?.id);
    await user.click(options[1] as HTMLElement);
    expect(onChange).toHaveBeenCalledWith('2');
    expect(options[2]).toHaveAttribute('aria-disabled', 'true');
  });

  it('Escape fecha a lista e restaura o texto selecionado', async () => {
    const user = userEvent.setup();
    render(<Controlled />);
    const input = screen.getByRole('combobox');
    await user.type(input, 'an{Enter}');
    expect(input).toHaveValue('Ana Souza');
    await user.type(input, 'x');
    await user.keyboard('{Escape}');
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
    expect(input).toHaveValue('Ana Souza');
  });

  it('limpa a seleção quando o texto é apagado e o campo perde o foco', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<Controlled onChange={onChange} />);
    const input = screen.getByRole('combobox');
    await user.type(input, 'ana{Enter}');
    await user.clear(input);
    await user.tab();
    expect(onChange).toHaveBeenLastCalledWith(null);
    expect(input).toHaveValue('');
  });

  it('mostra o estado vazio', async () => {
    const user = userEvent.setup();
    render(<Controlled />);
    await user.type(screen.getByRole('combobox'), 'zzz');
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
    expect(screen.getByRole('status')).toHaveTextContent('Nenhum resultado');
  });

  it('em modo assíncrono avisa a busca, não filtra e mostra carregando', async () => {
    const user = userEvent.setup();
    const onSearchChange = vi.fn();
    const { rerender } = render(
      <Combobox aria-label="Aluno" options={[]} loading onSearchChange={onSearchChange} />,
    );
    await user.type(screen.getByRole('combobox'), 'ca');
    expect(onSearchChange).toHaveBeenLastCalledWith('ca');
    expect(screen.getByRole('status')).toHaveTextContent('Carregando');
    rerender(<Combobox aria-label="Aluno" options={OPTIONS} onSearchChange={onSearchChange} />);
    expect(screen.getAllByRole('option')).toHaveLength(4);
  });

  it('mostra o rótulo do valor que não está nas opções', () => {
    render(<Combobox aria-label="Aluno" options={[]} value="9" valueLabel="Zeca Prado" />);
    expect(screen.getByRole('combobox')).toHaveValue('Zeca Prado');
  });
});
