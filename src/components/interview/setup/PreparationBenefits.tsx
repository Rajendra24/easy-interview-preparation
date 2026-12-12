'use client';

import {CheckCircle2, Lightbulb} from 'lucide-react';

interface PreparationBenefitsProps {
  benefits: string[];
}

export function PreparationBenefits({benefits}: PreparationBenefitsProps) {
  return (
    <section
      aria-labelledby="preparation-benefits-heading"
      className="rounded-card border border-border bg-surface p-card-mobile shadow-card sm:p-card-tablet lg:p-card-desktop"
    >
      <div className="flex items-center gap-2">
        <Lightbulb
          className="h-icon-md w-icon-md shrink-0 text-warning-text"
          strokeWidth={2}
          aria-hidden="true"
        />
        <h2 id="preparation-benefits-heading" className="type-h4 text-ink">
          What You&apos;ll Get
        </h2>
      </div>

      <ul className="mt-4 flex flex-col gap-3">
        {benefits.map((benefit) => (
          <li
            key={benefit}
            className="flex items-start gap-2.5 type-small text-ink"
          >
            <CheckCircle2
              className="mt-0.5 h-icon-sm w-icon-sm shrink-0 text-success"
              strokeWidth={2}
              aria-hidden="true"
            />
            <span>{benefit}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
