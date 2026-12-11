// Abas para alternar painéis na mesma tela. `TabsList` e `TabsTrigger` sozinhos servem de
// seletor de visão (sem `TabsContent`). Área de toque de 44 px em cada aba.
import * as React from 'react';
import { Pressable, View } from 'react-native';

import { Text } from './text';
import { cn } from '../lib/utils';

type TabsContextValue = { value: string; onValueChange: (value: string) => void };

const TabsContext = React.createContext<TabsContextValue | null>(null);

function useTabs(): TabsContextValue {
  const context = React.useContext(TabsContext);
  if (!context) throw new Error('Os componentes de Tabs precisam estar dentro de <Tabs>.');
  return context;
}

type TabsProps = React.ComponentProps<typeof View> & {
  value: string;
  onValueChange: (value: string) => void;
};

function Tabs({ value, onValueChange, className, ...props }: TabsProps) {
  const context = React.useMemo(() => ({ value, onValueChange }), [value, onValueChange]);
  return (
    <TabsContext.Provider value={context}>
      <View className={cn('gap-3', className)} {...props} />
    </TabsContext.Provider>
  );
}

function TabsList({ className, ...props }: React.ComponentProps<typeof View>) {
  return (
    <View
      accessibilityRole="tablist"
      className={cn('bg-muted flex-row rounded-lg p-1', className)}
      {...props}
    />
  );
}

type TabsTriggerProps = {
  value: string;
  label: string;
  /** Selo ao lado do rótulo, como um `CountBadge`. */
  badge?: React.ReactNode;
  /** Nome falado, quando diferente do texto visível. */
  accessibilityLabel?: string;
  disabled?: boolean;
  className?: string;
  testID?: string;
};

function TabsTrigger({
  value,
  label,
  badge,
  accessibilityLabel,
  disabled,
  className,
  testID,
}: TabsTriggerProps) {
  const tabs = useTabs();
  const selected = tabs.value === value;
  return (
    <Pressable
      accessibilityRole="tab"
      accessibilityLabel={accessibilityLabel ?? label}
      accessibilityState={{ selected, disabled: !!disabled }}
      disabled={disabled}
      onPress={() => tabs.onValueChange(value)}
      testID={testID}
      className={cn(
        'min-h-touch flex-1 flex-row items-center justify-center gap-2 rounded-md px-2',
        selected && 'bg-background',
        disabled && 'opacity-50',
        className,
      )}
    >
      <Text className={cn('text-sm', selected ? 'font-semibold' : 'text-muted-foreground')}>
        {label}
      </Text>
      {badge}
    </Pressable>
  );
}

function TabsContent({
  value,
  className,
  ...props
}: React.ComponentProps<typeof View> & { value: string }) {
  const tabs = useTabs();
  if (tabs.value !== value) return null;
  return <View className={className} {...props} />;
}

export { Tabs, TabsContent, TabsList, TabsTrigger };
export type { TabsProps, TabsTriggerProps };
