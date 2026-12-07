'use client';

// Seleção única com busca (autocomplete), no padrão WAI-ARIA "editable combobox with list
// autocomplete": o foco fica no campo, a lista é um `listbox` e a opção ativa é indicada por
// `aria-activedescendant`. Não usa `cmdk`: o shadcn o usa para filtrar e rolar uma lista, e aqui
// o filtro é simples e o consumidor pode trazer as opções do servidor (`onSearchChange`).
import { CheckIcon, ChevronsUpDownIcon } from 'lucide-react';
import * as React from 'react';

import { cn } from '../lib/utils.js';
import { Popover, PopoverAnchor, PopoverContent } from './popover.js';
import { Spinner } from './spinner.js';

type ComboboxOption = {
  value: string;
  label: string;
  disabled?: boolean;
};

type ComboboxProps = {
  options: ComboboxOption[];
  /** Valor selecionado, ou `null`/`undefined` quando nada está selecionado. */
  value?: string | null;
  onValueChange?: (value: string | null, option?: ComboboxOption) => void;
  /**
   * Chamado a cada digitação, para buscar no servidor. Com ele, as `options` já vêm filtradas e
   * o filtro local deixa de rodar. O consumidor faz o debounce.
   */
  onSearchChange?: (query: string) => void;
  /** Mostra "Carregando" no lugar da lista (busca assíncrona em andamento). */
  loading?: boolean;
  /** Rótulo do valor selecionado quando ele não está em `options` (opções assíncronas). */
  valueLabel?: string;
  /** Permite limpar a seleção apagando o texto. */
  clearable?: boolean;
  placeholder?: string;
  emptyText?: string;
  loadingText?: string;
  disabled?: boolean;
  /** Gera um `<input type="hidden">` com o valor, para formulários nativos. */
  name?: string;
  id?: string;
  className?: string;
  'aria-label'?: string;
  'aria-labelledby'?: string;
  'aria-describedby'?: string;
  'aria-invalid'?: boolean;
};

function normalize(text: string): string {
  return text.normalize('NFD').replace(/\p{M}/gu, '').toLocaleLowerCase('pt-BR');
}

function Combobox({
  options,
  value = null,
  onValueChange,
  onSearchChange,
  loading = false,
  valueLabel,
  clearable = false,
  placeholder,
  emptyText = 'Nenhum resultado',
  loadingText = 'Carregando',
  disabled,
  name,
  id,
  className,
  ...aria
}: ComboboxProps) {
  const baseId = React.useId();
  const listId = `${baseId}-list`;
  const anchorRef = React.useRef<HTMLDivElement>(null);
  const inputRef = React.useRef<HTMLInputElement>(null);
  const [open, setOpen] = React.useState(false);
  // `null` = o campo mostra o rótulo selecionado; texto = o usuário está buscando.
  const [query, setQuery] = React.useState<string | null>(null);
  const [activeIndex, setActiveIndex] = React.useState(0);

  const selected = options.find((option) => option.value === value);
  const selectedLabel = selected?.label ?? (value === null ? '' : (valueLabel ?? ''));
  const inputValue = query ?? selectedLabel;

  const visible = React.useMemo(() => {
    if (onSearchChange || !query) return options;
    const needle = normalize(query);
    return options.filter((option) => normalize(option.label).includes(needle));
  }, [options, onSearchChange, query]);

  const showList = open && !loading && visible.length > 0;
  const safeIndex = Math.min(activeIndex, Math.max(visible.length - 1, 0));
  const optionId = (index: number) => `${baseId}-option-${index}`;

  function close() {
    setOpen(false);
    setQuery(null);
  }

  function commit(option: ComboboxOption) {
    if (option.disabled) return;
    onValueChange?.(option.value, option);
    close();
  }

  function move(step: 1 | -1) {
    if (!open) {
      setOpen(true);
      return;
    }
    const count = visible.length;
    if (count === 0) return;
    for (let i = 1; i <= count; i += 1) {
      const next = (safeIndex + step * i + count * i) % count;
      if (!visible[next]?.disabled) {
        setActiveIndex(next);
        return;
      }
    }
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    switch (event.key) {
      case 'ArrowDown':
        event.preventDefault();
        move(1);
        break;
      case 'ArrowUp':
        event.preventDefault();
        move(-1);
        break;
      case 'Home':
      case 'End':
        if (showList) {
          event.preventDefault();
          setActiveIndex(event.key === 'Home' ? 0 : visible.length - 1);
        }
        break;
      case 'Enter': {
        const option = visible[safeIndex];
        if (showList && option) {
          event.preventDefault();
          commit(option);
        }
        break;
      }
      case 'Escape':
        if (open) {
          event.preventDefault();
          close();
        }
        break;
    }
  }

  function handleBlur() {
    if (clearable && query === '' && value !== null) onValueChange?.(null);
    close();
  }

  return (
    <Popover open={open} onOpenChange={(next) => (next ? setOpen(true) : close())}>
      <PopoverAnchor asChild>
        <div
          ref={anchorRef}
          data-slot="combobox"
          className={cn(
            'border-input min-h-touch focus-within:border-ring focus-within:ring-ring/50 has-[[aria-invalid=true]]:border-destructive has-[[aria-invalid=true]]:ring-destructive/20 flex w-full min-w-0 items-center rounded-md border shadow-xs transition-[color,box-shadow] focus-within:ring-[3px] has-[:disabled]:opacity-50',
            className,
          )}
        >
          <input
            ref={inputRef}
            id={id}
            role="combobox"
            type="text"
            autoComplete="off"
            aria-expanded={open}
            aria-controls={showList ? listId : undefined}
            aria-autocomplete="list"
            aria-activedescendant={showList ? optionId(safeIndex) : undefined}
            disabled={disabled}
            placeholder={placeholder}
            value={inputValue}
            onChange={(event) => {
              setQuery(event.target.value);
              setActiveIndex(0);
              setOpen(true);
              onSearchChange?.(event.target.value);
            }}
            onFocus={(event) => event.target.select()}
            onClick={() => setOpen(true)}
            onKeyDown={handleKeyDown}
            onBlur={handleBlur}
            data-slot="combobox-input"
            className="placeholder:text-muted-foreground min-h-touch w-full min-w-0 flex-1 rounded-md bg-transparent px-3 py-2 text-base outline-none disabled:cursor-not-allowed md:text-sm"
            {...aria}
          />
          <ChevronsUpDownIcon aria-hidden className="text-muted-foreground mr-3 size-4 shrink-0" />
          {name ? <input type="hidden" name={name} value={value ?? ''} /> : null}
        </div>
      </PopoverAnchor>
      <PopoverContent
        align="start"
        className="w-(--radix-popover-trigger-width) min-w-[8rem] p-1"
        onOpenAutoFocus={(event) => event.preventDefault()}
        onCloseAutoFocus={(event) => event.preventDefault()}
        onInteractOutside={(event) => {
          if (anchorRef.current?.contains(event.target as Node)) event.preventDefault();
        }}
      >
        {loading ? (
          <div className="text-muted-foreground flex items-center gap-2 px-2 py-2 text-sm">
            <Spinner label={loadingText} />
            <span aria-hidden>{loadingText}...</span>
          </div>
        ) : visible.length === 0 ? (
          <div role="status" className="text-muted-foreground px-2 py-2 text-sm">
            {emptyText}
          </div>
        ) : (
          <div
            id={listId}
            role="listbox"
            aria-label={aria['aria-label']}
            data-slot="combobox-list"
            className="max-h-60 overflow-y-auto"
          >
            {visible.map((option, index) => (
              <div
                key={option.value}
                id={optionId(index)}
                role="option"
                // O foco real fica no campo (aria-activedescendant); a opção só precisa ser focalizável.
                tabIndex={-1}
                aria-selected={option.value === value}
                aria-disabled={option.disabled || undefined}
                data-active={index === safeIndex || undefined}
                data-slot="combobox-option"
                // Mantém o foco no campo: sem isto o clique tira o foco e fecha a lista.
                onMouseDown={(event) => event.preventDefault()}
                onMouseMove={() => !option.disabled && setActiveIndex(index)}
                onClick={() => commit(option)}
                className={cn(
                  'min-h-touch relative flex cursor-default items-center gap-2 rounded-sm py-2 pr-8 pl-2 text-sm select-none',
                  'data-[active]:bg-accent data-[active]:text-accent-foreground',
                  option.disabled && 'pointer-events-none opacity-50',
                )}
              >
                {option.label}
                {option.value === value ? (
                  <CheckIcon aria-hidden className="absolute right-2 size-4" />
                ) : null}
              </div>
            ))}
          </div>
        )}
      </PopoverContent>
    </Popover>
  );
}

export { Combobox };
export type { ComboboxOption, ComboboxProps };
