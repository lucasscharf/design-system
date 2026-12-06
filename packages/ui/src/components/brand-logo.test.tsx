import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { BrandLogo } from './brand-logo.js';

const mark = <svg data-testid="marca" />;

describe('BrandLogo', () => {
  it('mostra a marca e o nome do produto', () => {
    render(<BrandLogo mark={mark} name="ERP Estudantil" />);

    expect(screen.getByText('ERP Estudantil')).toBeVisible();
    expect(screen.getByTestId('marca').parentElement).toHaveAttribute('aria-hidden', 'true');
  });

  it('com markOnly o nome some da tela, mas continua para leitores de tela', () => {
    render(<BrandLogo mark={mark} name="LLM Plex" markOnly />);

    expect(screen.getByText('LLM Plex')).toHaveClass('sr-only');
  });

  it('o tamanho lg aumenta a marca', () => {
    const { container } = render(<BrandLogo mark={mark} name="Condomínio ERP" size="lg" />);

    expect(container.querySelector('[data-slot="brand-logo"]')).toHaveAttribute('data-size', 'lg');
    expect(screen.getByTestId('marca').parentElement).toHaveClass('size-11');
  });
});
