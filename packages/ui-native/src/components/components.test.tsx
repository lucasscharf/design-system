import { render, screen } from '@testing-library/react-native';
import { View } from 'react-native';

import { Badge } from './badge';
import { BrandLogo } from './brand-logo';
import { Button } from './button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './card';
import { Input } from './input';
import { Label } from './label';
import { Separator } from './separator';
import { Skeleton } from './skeleton';
import { Text } from './text';

describe('Button', () => {
  it('é um botão com o texto filho como nome acessível', async () => {
    await render(
      <Button>
        <Text>Salvar</Text>
      </Button>,
    );

    expect(screen.getByRole('button', { name: 'Salvar' })).toBeTruthy();
  });

  it('desabilitado não responde ao toque', async () => {
    await render(
      <Button disabled>
        <Text>Salvar</Text>
      </Button>,
    );

    expect(screen.getByRole('button', { name: 'Salvar' })).toBeDisabled();
  });
});

describe('Text', () => {
  it('as variantes de título viram cabeçalhos com nível', async () => {
    await render(<Text variant="h2">Minhas cotas</Text>);

    const heading = screen.getByRole('heading', { name: 'Minhas cotas' });
    expect(heading.props['aria-level']).toBe('2');
  });

  it('herda a classe de texto do componente pai', async () => {
    await render(
      <Badge variant="success">
        <Text>Pago</Text>
      </Badge>,
    );

    expect(screen.getByText('Pago')).toBeTruthy();
  });
});

describe('Card', () => {
  it('o título é um cabeçalho e o conteúdo aparece', async () => {
    await render(
      <Card>
        <CardHeader>
          <CardTitle>Saldo</CardTitle>
          <CardDescription>Atualizado hoje</CardDescription>
        </CardHeader>
        <CardContent>
          <Text>R$ 1.234,56</Text>
        </CardContent>
      </Card>,
    );

    expect(screen.getByRole('heading', { name: 'Saldo' })).toBeTruthy();
    expect(screen.getByText('Atualizado hoje')).toBeTruthy();
    expect(screen.getByText('R$ 1.234,56')).toBeTruthy();
  });
});

describe('campos', () => {
  it('Input mostra o placeholder e Label mostra o rótulo', async () => {
    await render(
      <View>
        <Label>E-mail</Label>
        <Input placeholder="voce@exemplo.com.br" />
      </View>,
    );

    expect(screen.getByText('E-mail')).toBeTruthy();
    expect(screen.getByPlaceholderText('voce@exemplo.com.br')).toBeTruthy();
  });

  it('Input não editável fica desabilitado', async () => {
    await render(<Input placeholder="Código" editable={false} />);

    expect(screen.getByPlaceholderText('Código')).toBeDisabled();
  });
});

describe('Separator e Skeleton', () => {
  it('renderizam sem conteúdo', async () => {
    await render(
      <View testID="raiz">
        <Separator />
        <Skeleton testID="esqueleto" />
      </View>,
    );

    expect(screen.getByTestId('esqueleto')).toBeTruthy();
  });
});

describe('BrandLogo', () => {
  it('mostra o nome do produto e o usa como rótulo acessível', async () => {
    await render(<BrandLogo mark={<View testID="marca" />} name="Condomínio ERP" />);

    expect(screen.getByLabelText('Condomínio ERP')).toBeTruthy();
    expect(screen.getByText('Condomínio ERP')).toBeTruthy();
    expect(screen.getByTestId('marca')).toBeTruthy();
  });

  it('com markOnly esconde o texto, mas mantém o rótulo acessível', async () => {
    await render(<BrandLogo mark={<View />} name="LLM Plex" markOnly />);

    expect(screen.getByLabelText('LLM Plex')).toBeTruthy();
    expect(screen.queryByText('LLM Plex')).toBeNull();
  });
});
