'use client';

import type {ReactNode} from 'react';

interface RoleOptionCardProps {
  name: string;
  value: string;
  title: string;
  description: string;
  icon: ReactNode;
  selected: boolean;
  onSelect: (value: string) => void;
}

export function RoleOptionCard({
  name,
  value,
  title,
  description,
  icon,
  selected,
  onSelect,
}: RoleOptionCardProps) {
  return (
    <label
      className={[
        'relative flex flex-col items-center rounded-card-compact p-card-mobile text-center transition-colors duration-200 ease-out cursor-pointer',
        'focus-within:ring-2 focus-within:ring-focus focus-within:ring-offset-2 focus-within:ring-offset-surface',
        selected
          ? 'border-2 border-brand bg-subtle'
          : 'border border-border bg-surface hover:border-brand/50 hover:bg-subtle/50',
      ].join(' ')}
    >
      <input
        type="radio"
        name={name}
        value={value}
        checked={selected}
        onChange={() => onSelect(value)}
        className="sr-only"
      />

      <span
        aria-hidden="true"
        className={[
          'absolute top-3 left-3 flex h-4 w-4 items-center justify-center rounded-pill border-2 transition-colors duration-200 ease-out',
          selected ? 'border-brand' : 'border-border bg-surface',
        ].join(' ')}
      >
        {selected && <span className="h-2 w-2 rounded-pill bg-brand" />}
      </span>

      <span className="mt-2 mb-2 inline-flex h-10 w-10 items-center justify-center rounded-control">
        {icon}
      </span>

      <span className="type-small font-semibold text-ink leading-snug">{title}</span>
      <span className="mt-1 type-caption text-ink-muted leading-snug">{description}</span>
    </label>
  );
}
