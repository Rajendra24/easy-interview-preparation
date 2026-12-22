'use client';

import {
  useEffect,
  useId,
  useRef,
  useState,
  type KeyboardEvent,
} from 'react';
import {Check, ChevronDown} from 'lucide-react';

export interface SelectDropdownOption<T extends string = string> {
  value: T;
  label: string;
  badge?: string;
  disabled?: boolean;
}

export interface SelectDropdownProps<T extends string = string> {
  id?: string;
  value: T;
  options: SelectDropdownOption<T>[];
  onChange: (value: T) => void;
  placeholder?: string;
  ariaLabel?: string;
  ariaLabelledBy?: string;
  disabled?: boolean;
  align?: 'left' | 'right';
  className?: string;
  triggerClassName?: string;
}

/**
 * Reusable accessible select dropdown aligned with UI/UX Design System v1.1.
 * Supports keyboard navigation, outside-click dismissal, Light/Dark theme tokens,
 * and optional status badges on items.
 */
export function SelectDropdown<T extends string = string>({
  id,
  value,
  options,
  onChange,
  placeholder = 'Select an option',
  ariaLabel,
  ariaLabelledBy,
  disabled = false,
  align = 'right',
  className = '',
  triggerClassName = '',
}: SelectDropdownProps<T>) {
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState<number>(-1);
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const listboxId = useId();

  const selectedOption = options.find((opt) => opt.value === value);

  useEffect(() => {
    if (!open) return;

    function handleOutsideClick(event: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    }

    function handleGlobalKeyDown(event: globalThis.KeyboardEvent) {
      if (event.key === 'Escape') {
        setOpen(false);
        triggerRef.current?.focus();
      }
    }

    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleGlobalKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleGlobalKeyDown);
    };
  }, [open]);

  function findNextEnabledIndex(startIndex: number, step: 1 | -1): number {
    if (options.length === 0) return -1;
    let index = startIndex;
    for (let i = 0; i < options.length; i += 1) {
      index = (index + step + options.length) % options.length;
      if (!options[index]?.disabled) {
        return index;
      }
    }
    return -1;
  }

  function openMenu() {
    if (disabled) return;
    const currentIndex = options.findIndex(
      (opt) => opt.value === value && !opt.disabled,
    );
    setActiveIndex(
      currentIndex >= 0 ? currentIndex : findNextEnabledIndex(-1, 1),
    );
    setOpen(true);
  }

  function selectOption(option: SelectDropdownOption<T>) {
    if (option.disabled) return;
    onChange(option.value);
    setOpen(false);
    triggerRef.current?.focus();
  }

  function handleTriggerKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    if (disabled) return;

    if (event.key === 'ArrowDown') {
      event.preventDefault();
      if (!open) {
        openMenu();
      } else {
        setActiveIndex((prev) => findNextEnabledIndex(prev, 1));
      }
      return;
    }

    if (event.key === 'ArrowUp') {
      event.preventDefault();
      if (!open) {
        openMenu();
      } else {
        setActiveIndex((prev) =>
          findNextEnabledIndex(prev < 0 ? 0 : prev, -1),
        );
      }
      return;
    }

    if (event.key === 'Home' && open) {
      event.preventDefault();
      setActiveIndex(findNextEnabledIndex(-1, 1));
      return;
    }

    if (event.key === 'End' && open) {
      event.preventDefault();
      setActiveIndex(findNextEnabledIndex(0, -1));
      return;
    }

    if ((event.key === 'Enter' || event.key === ' ') && open) {
      event.preventDefault();
      const target = options[activeIndex];
      if (target && !target.disabled) {
        selectOption(target);
      }
      return;
    }

    if (event.key === 'Tab' && open) {
      setOpen(false);
    }
  }

  return (
    <div
      ref={containerRef}
      className={['relative inline-block', className].filter(Boolean).join(' ')}
    >
      <button
        ref={triggerRef}
        id={id}
        type="button"
        disabled={disabled}
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listboxId}
        aria-label={ariaLabel}
        aria-labelledby={ariaLabelledBy}
        onClick={() => (open ? setOpen(false) : openMenu())}
        onKeyDown={handleTriggerKeyDown}
        className={[
          'inline-flex min-h-control w-full items-center justify-between gap-3 rounded-control border bg-canvas px-3.5 py-2 text-left type-small font-medium text-ink transition-colors duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus',
          disabled
            ? 'cursor-not-allowed border-border/70 opacity-60'
            : open
              ? 'cursor-pointer border-brand ring-2 ring-focus'
              : 'cursor-pointer border-border hover:border-brand/50 hover:bg-subtle/60',
          triggerClassName,
        ]
          .filter(Boolean)
          .join(' ')}
      >
        <span className="truncate">
          {selectedOption ? selectedOption.label : placeholder}
        </span>
        <ChevronDown
          className={[
            'h-4 w-4 shrink-0 transition-transform duration-200 ease-out',
            open ? 'rotate-180 text-brand' : 'text-ink-secondary',
          ].join(' ')}
          strokeWidth={1.75}
          aria-hidden="true"
        />
      </button>

      {open && (
        <ul
          id={listboxId}
          role="listbox"
          aria-label={ariaLabel}
          className={[
            'absolute top-full z-30 mt-1.5 max-h-60 min-w-full overflow-y-auto rounded-control border border-border bg-surface p-1.5 shadow-card',
            align === 'right' ? 'right-0' : 'left-0',
          ].join(' ')}
        >
          {options.map((option, index) => {
            const isSelected = option.value === value;
            const isActive = index === activeIndex;

            return (
              <li
                key={option.value}
                role="option"
                aria-selected={isSelected}
                aria-disabled={option.disabled}
              >
                <button
                  type="button"
                  disabled={option.disabled}
                  onMouseEnter={() => {
                    if (!option.disabled) setActiveIndex(index);
                  }}
                  onClick={() => selectOption(option)}
                  className={[
                    'flex w-full items-center justify-between gap-3 whitespace-nowrap rounded-control px-3 py-2 text-left type-small transition-colors duration-150 ease-out',
                    option.disabled
                      ? 'cursor-not-allowed text-ink-muted opacity-60'
                      : isSelected
                        ? 'cursor-pointer bg-brand-soft font-semibold text-brand'
                        : isActive
                          ? 'cursor-pointer bg-subtle text-ink'
                          : 'cursor-pointer text-ink-secondary hover:bg-subtle hover:text-ink',
                  ].join(' ')}
                >
                  <span className="flex items-center gap-2">
                    <span>{option.label}</span>
                    {option.badge && (
                      <span className="rounded-pill border border-border bg-canvas px-2 py-0.5 type-caption font-medium text-ink-muted">
                        {option.badge}
                      </span>
                    )}
                  </span>
                  {isSelected && (
                    <Check
                      className="h-4 w-4 shrink-0 text-brand"
                      strokeWidth={2}
                      aria-hidden="true"
                    />
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
