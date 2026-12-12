import type {ReactNode} from 'react';

interface SectionHeaderProps {
  title: string;
  description?: string;
  aside?: ReactNode;
  align?: 'left' | 'center';
}

export function SectionHeader({
  title,
  description,
  aside,
  align = 'left',
}: SectionHeaderProps) {
  if (align === 'center') {
    return (
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="type-h1 text-ink text-balance">{title}</h2>
        {description && (
          <p className="mt-3 type-body text-ink-secondary">{description}</p>
        )}
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
      <div className="max-w-2xl">
        <h2 className="type-h1 text-ink text-balance">{title}</h2>
        {description && (
          <p className="mt-3 type-body text-ink-secondary">{description}</p>
        )}
      </div>
      {aside && <div className="shrink-0">{aside}</div>}
    </div>
  );
}
