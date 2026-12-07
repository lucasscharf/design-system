import { render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from './breadcrumb.js';
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from './pagination.js';
import { Stepper } from './stepper.js';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './tabs.js';

describe('Tabs', () => {
  it('troca o painel ao clicar e navega com as setas', async () => {
    const user = userEvent.setup();
    render(
      <Tabs defaultValue="a">
        <TabsList aria-label="Seções">
          <TabsTrigger value="a">Dados</TabsTrigger>
          <TabsTrigger value="b">Notas</TabsTrigger>
        </TabsList>
        <TabsContent value="a">Painel dados</TabsContent>
        <TabsContent value="b">Painel notas</TabsContent>
      </Tabs>,
    );
    expect(screen.getByRole('tab', { name: 'Dados' })).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByRole('tabpanel')).toHaveTextContent('Painel dados');
    await user.click(screen.getByRole('tab', { name: 'Notas' }));
    expect(screen.getByRole('tabpanel')).toHaveTextContent('Painel notas');
    await user.keyboard('{ArrowLeft}');
    expect(screen.getByRole('tab', { name: 'Dados' })).toHaveFocus();
  });
});

describe('Breadcrumb', () => {
  it('é uma navegação rotulada e marca a página atual', () => {
    render(
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="/">Início</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>Alunos</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>,
    );
    expect(screen.getByRole('navigation', { name: 'Trilha de navegação' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Início' })).toHaveAttribute('href', '/');
    expect(screen.getByText('Alunos')).toHaveAttribute('aria-current', 'page');
  });
});

describe('Pagination', () => {
  it('rotula a navegação, marca a página atual e bloqueia o botão desabilitado', async () => {
    const user = userEvent.setup();
    const onPrevious = vi.fn();
    const onNext = vi.fn();
    render(
      <Pagination>
        <PaginationContent>
          <PaginationItem>
            <PaginationPrevious href="#" disabled onClick={onPrevious} />
          </PaginationItem>
          <PaginationItem>
            <PaginationLink href="#" isActive>
              1
            </PaginationLink>
          </PaginationItem>
          <PaginationItem>
            <PaginationNext href="#" onClick={onNext} />
          </PaginationItem>
        </PaginationContent>
      </Pagination>,
    );
    expect(screen.getByRole('navigation', { name: 'Paginação' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: '1' })).toHaveAttribute('aria-current', 'page');
    const previous = screen.getByRole('link', { name: 'Ir para a página anterior' });
    expect(previous).toHaveAttribute('aria-disabled', 'true');
    previous.click();
    expect(onPrevious).not.toHaveBeenCalled();
    await user.click(screen.getByRole('link', { name: 'Ir para a próxima página' }));
    expect(onNext).toHaveBeenCalledOnce();
  });

  it('sem href vira botão, acionável pelo teclado e desabilitado de verdade', async () => {
    const user = userEvent.setup();
    const onPrevious = vi.fn();
    const onNext = vi.fn();
    render(
      <Pagination>
        <PaginationContent>
          <PaginationItem>
            <PaginationPrevious disabled onClick={onPrevious} />
          </PaginationItem>
          <PaginationItem>
            <PaginationNext onClick={onNext} />
          </PaginationItem>
        </PaginationContent>
      </Pagination>,
    );
    const previous = screen.getByRole('button', { name: 'Ir para a página anterior' });
    expect(previous).toBeDisabled();
    await user.click(previous);
    expect(onPrevious).not.toHaveBeenCalled();
    screen.getByRole('button', { name: 'Ir para a próxima página' }).focus();
    await user.keyboard('{Enter}');
    expect(onNext).toHaveBeenCalledOnce();
  });
});

describe('Stepper', () => {
  it('é uma lista ordenada com o passo atual marcado e estados em texto', () => {
    render(
      <Stepper
        currentStep={1}
        steps={[{ label: 'Dados' }, { label: 'Endereço' }, { label: 'Fim' }]}
      />,
    );
    const items = screen.getAllByRole('listitem');
    expect(screen.getByRole('list', { name: 'Etapas' }).tagName).toBe('OL');
    expect(items[1]).toHaveAttribute('aria-current', 'step');
    expect(items[0]).not.toHaveAttribute('aria-current');
    expect(items[0]).toHaveTextContent('Dados (concluído)');
    expect(items[1]).toHaveTextContent('Endereço (atual)');
    expect(items[2]).toHaveTextContent('Fim (pendente)');
  });
});
