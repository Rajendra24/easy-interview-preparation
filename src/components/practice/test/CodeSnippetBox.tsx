'use client';

interface CodeSnippetBoxProps {
  code: string;
  language?: string;
}

/**
 * Reusable numbered code display using the design system's dark code surface tokens.
 */
export function CodeSnippetBox({code, language}: CodeSnippetBoxProps) {
  const lines = code.split('\n');

  return (
    <div className="overflow-hidden rounded-card-compact border border-border bg-code-bg text-code-ink">
      {language && (
        <div className="border-b border-border/20 px-4 py-1.5">
          <span className="font-mono type-caption text-code-muted">
            {language}
          </span>
        </div>
      )}
      <pre className="overflow-x-auto px-4 py-3.5 type-code">
        <code>
          {lines.map((line, index) => (
            <span key={index} className="flex gap-4">
              <span
                aria-hidden="true"
                className="w-5 shrink-0 select-none text-right text-code-muted/70 tabular-nums"
              >
                {index + 1}
              </span>
              <span className="whitespace-pre">{line}</span>
            </span>
          ))}
        </code>
      </pre>
    </div>
  );
}
