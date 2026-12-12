interface DividerWithTextProps {
  text: string;
}

export function DividerWithText({text}: DividerWithTextProps) {
  return (
    <div className="relative flex items-center" role="separator" aria-label={text}>
      <div className="flex-1 border-t border-border transition-colors duration-200 ease-out" />
      <span className="mx-3 rounded-pill bg-subtle px-3 py-1 type-caption font-semibold text-ink-muted transition-colors duration-200 ease-out">
        {text}
      </span>
      <div className="flex-1 border-t border-border transition-colors duration-200 ease-out" />
    </div>
  );
}
