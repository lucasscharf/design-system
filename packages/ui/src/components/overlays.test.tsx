import { render, screen, waitFor, within } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

import { Alert } from './alert.js';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from './card.js';
import { ConfirmDialog } from './confirm-dialog.js';
import { CopyField } from './copy-field.js';
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from './dialog.js';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from './dropdown-menu.js';
import { FileInput } from './file-input.js';
import { Sheet, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from './sheet.js';
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from './table.js';

describe('Alert', () => {
  it('erro é anunciado como alerta e os outros tons como status', () => {
    const { rerender } = render(<Alert tone="danger" title="Falhou" />);
    expect(screen.getByRole('alert')).toHaveTextContent('Falhou');
    rerender(
      <Alert tone="success" title="Salvo" action={<button type="button">Desfazer</button>} />,
    );
    expect(screen.getByRole('status')).toHaveTextContent('Salvo');
    expect(screen.getByRole('button', { name: 'Desfazer' })).toBeInTheDocument();
  });
});

describe('Card', () => {
  it('compõe cabeçalho, conteúdo e rodapé', () => {
    render(
      <Card>
        <CardHeader>
          <CardTitle>Título</CardTitle>
          <CardDescription>Descrição</CardDescription>
        </CardHeader>
        <CardContent>Corpo</CardContent>
        <CardFooter>Rodapé</CardFooter>
      </Card>,
    );
    expect(screen.getByText('Título')).toBeInTheDocument();
    expect(screen.getByText('Rodapé')).toBeInTheDocument();
  });
});

describe('Table', () => {
  it('expõe papéis de tabela', () => {
    render(
      <Table>
        <TableCaption>Contas</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead>Nome</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow>
            <TableCell>Luz</TableCell>
          </TableRow>
        </TableBody>
      </Table>,
    );
    expect(screen.getByRole('table', { name: 'Contas' })).toBeInTheDocument();
    expect(screen.getByRole('columnheader', { name: 'Nome' })).toBeInTheDocument();
    expect(screen.getByRole('cell', { name: 'Luz' })).toBeInTheDocument();
  });
});

describe('CopyField', () => {
  it('copia o valor, avisa quem chamou e mostra a confirmação', async () => {
    const writeText = vi.fn(async () => undefined);
    Object.defineProperty(navigator, 'clipboard', { value: { writeText }, configurable: true });
    const onCopied = vi.fn();
    render(
      <CopyField
        label="Link do convite"
        value="https://aurora.exemplo.com.br/x"
        onCopied={onCopied}
      />,
    );
    expect(screen.getByRole('textbox', { name: 'Link do convite' })).toHaveAttribute('readonly');
    await userEvent.click(screen.getByRole('button', { name: 'Copiar' }));
    expect(writeText).toHaveBeenCalledWith('https://aurora.exemplo.com.br/x');
    expect(onCopied).toHaveBeenCalled();
    expect(await screen.findByRole('button', { name: 'Copiado' })).toBeInTheDocument();
  });

  it('sem permissão da área de transferência ainda confirma e deixa o texto selecionável', async () => {
    const writeText = vi.fn(async () => {
      throw new Error('negado');
    });
    Object.defineProperty(navigator, 'clipboard', { value: { writeText }, configurable: true });
    render(<CopyField label="Pix" value="000201" copyLabel="Copiar Pix" />);
    await userEvent.click(screen.getByRole('button', { name: 'Copiar Pix' }));
    expect(await screen.findByRole('button', { name: 'Copiado' })).toBeInTheDocument();
  });
});

describe('ConfirmDialog', () => {
  it('confirma pelo botão e cancela pelo Voltar', async () => {
    const onConfirm = vi.fn();
    const onOpenChange = vi.fn();
    render(
      <ConfirmDialog
        open
        onOpenChange={onOpenChange}
        title="Excluir?"
        description="Não dá para desfazer."
        confirmLabel="Excluir"
        destructive
        onConfirm={onConfirm}
      />,
    );
    const dialog = screen.getByRole('dialog', { name: 'Excluir?' });
    await userEvent.click(within(dialog).getByRole('button', { name: 'Excluir' }));
    expect(onConfirm).toHaveBeenCalledTimes(1);
    await userEvent.click(within(dialog).getByRole('button', { name: 'Voltar' }));
    expect(onOpenChange).toHaveBeenCalledWith(false);
  });

  it('bloqueia a confirmação enquanto falta preencher ou a ação roda', () => {
    const onConfirm = vi.fn();
    const { rerender } = render(
      <ConfirmDialog
        open
        onOpenChange={() => {}}
        title="Motivo"
        confirmDisabled
        onConfirm={onConfirm}
      />,
    );
    expect(screen.getByRole('button', { name: 'Confirmar' })).toBeDisabled();
    rerender(
      <ConfirmDialog open onOpenChange={() => {}} title="Motivo" pending onConfirm={onConfirm} />,
    );
    expect(screen.getByRole('button', { name: 'Aguarde...' })).toBeDisabled();
    expect(screen.getByRole('button', { name: 'Voltar' })).toBeDisabled();
  });
});

describe('Dialog e Sheet', () => {
  it('abre e fecha o diálogo pelo gatilho e pelo Esc', async () => {
    render(
      <Dialog>
        <DialogTrigger>Abrir diálogo</DialogTrigger>
        <DialogContent>
          <DialogTitle>Detalhes</DialogTitle>
          <DialogDescription>Mais informações</DialogDescription>
        </DialogContent>
      </Dialog>,
    );
    await userEvent.click(screen.getByRole('button', { name: 'Abrir diálogo' }));
    expect(await screen.findByRole('dialog', { name: 'Detalhes' })).toBeInTheDocument();
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
  });

  it('abre o painel lateral', async () => {
    render(
      <Sheet>
        <SheetTrigger>Menu</SheetTrigger>
        <SheetContent side="left">
          <SheetTitle>Navegação</SheetTitle>
          <SheetDescription>Seções do app</SheetDescription>
        </SheetContent>
      </Sheet>,
    );
    await userEvent.click(screen.getByRole('button', { name: 'Menu' }));
    expect(await screen.findByRole('dialog', { name: 'Navegação' })).toBeInTheDocument();
  });
});

describe('DropdownMenu', () => {
  it('chama a ação do item escolhido', async () => {
    const onSelect = vi.fn();
    render(
      <DropdownMenu>
        <DropdownMenuTrigger>Conta</DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuLabel>Marina</DropdownMenuLabel>
          <DropdownMenuItem onSelect={onSelect}>Sair</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>,
    );
    await userEvent.click(screen.getByRole('button', { name: 'Conta' }));
    await userEvent.click(await screen.findByRole('menuitem', { name: 'Sair' }));
    expect(onSelect).toHaveBeenCalled();
  });
});

describe('FileInput', () => {
  it('mostra o arquivo escolhido e avisa a mudança', async () => {
    const onFileChange = vi.fn();
    const { rerender } = render(
      <FileInput buttonLabel="Escolher planilha" onFileChange={onFileChange} />,
    );
    expect(screen.getByText('Nenhum arquivo escolhido')).toBeInTheDocument();
    const file = new File(['x'], 'moradores.csv', { type: 'text/csv' });
    await userEvent.upload(screen.getByLabelText('Escolher planilha'), file);
    expect(onFileChange).toHaveBeenCalledWith(file);
    rerender(<FileInput buttonLabel="Escolher planilha" file={file} onFileChange={onFileChange} />);
    expect(screen.getByText('moradores.csv')).toBeInTheDocument();
  });
});
