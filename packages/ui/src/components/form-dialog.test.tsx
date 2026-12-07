import { render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

import { FormDialog } from './form-dialog.js';
import { SwitchField } from './switch-field.js';

describe('FormDialog', () => {
  it('mostra o título e chama onClose ao pressionar Esc', async () => {
    const onClose = vi.fn();
    render(
      <FormDialog title="Novo título" onClose={onClose}>
        <p>conteúdo</p>
      </FormDialog>,
    );
    expect(screen.getByRole('dialog', { name: 'Novo título' })).toBeInTheDocument();
    await userEvent.keyboard('{Escape}');
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('não fecha ao clicar fora', async () => {
    const onClose = vi.fn();
    render(
      <FormDialog title="Janela" onClose={onClose}>
        <p>conteúdo</p>
      </FormDialog>,
    );
    await userEvent.click(document.body, { pointerEventsCheck: 0 });
    expect(onClose).not.toHaveBeenCalled();
  });
});

describe('SwitchField', () => {
  it('liga o rótulo ao interruptor e notifica a mudança', async () => {
    const onCheckedChange = vi.fn();
    render(<SwitchField label="Ativo" checked={false} onCheckedChange={onCheckedChange} />);
    await userEvent.click(screen.getByLabelText('Ativo'));
    expect(onCheckedChange).toHaveBeenCalledWith(true);
  });

  it('aceita rótulo acessível sem texto visível', () => {
    render(<SwitchField ariaLabel="Habilitar linha" checked onCheckedChange={() => undefined} />);
    expect(screen.getByRole('switch', { name: 'Habilitar linha' })).toBeChecked();
  });
});
