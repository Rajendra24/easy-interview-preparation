'use client';

import {
  BookOpen,
  ChevronRight,
  Code2,
  Globe,
  HelpCircle,
  Info,
  Layers,
} from 'lucide-react';
import type {SettingsAboutInfo} from '@/types/settings';

interface AboutSettingsPanelProps {
  about: SettingsAboutInfo;
  onPlaceholderAction: (message: string) => void;
}

export function AboutSettingsPanel({
  about,
  onPlaceholderAction,
}: AboutSettingsPanelProps) {
  const metadataItems = [
    {
      label: 'Application',
      value: about.appName,
      icon: <Code2 className="h-4 w-4" strokeWidth={1.85} />,
    },
    {
      label: 'Version',
      value: `${about.version} · ${about.releaseStage}`,
      icon: <Layers className="h-4 w-4" strokeWidth={1.85} />,
    },
    {
      label: 'Active Curriculum',
      value: about.activeCurriculum,
      icon: <BookOpen className="h-4 w-4" strokeWidth={1.85} />,
    },
    {
      label: 'Study Languages',
      value: about.supportedLanguages,
      icon: <Globe className="h-4 w-4" strokeWidth={1.85} />,
    },
  ];

  return (
    <div className="flex flex-col gap-5">
      <div className="flex items-start gap-2.5">
        <span aria-hidden="true" className="mt-0.5 inline-flex shrink-0 text-brand">
          <Info className="h-icon-md w-icon-md" strokeWidth={1.85} />
        </span>
        <div>
          <h2 className="type-h4 text-ink">About</h2>
          <p className="mt-0.5 type-caption text-ink-secondary">
            Application version details, active curriculum scope, and support resources.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {metadataItems.map((item) => (
          <div
            key={item.label}
            className="flex items-center gap-3 rounded-control border border-border/70 bg-canvas/50 p-3.5"
          >
            <span
              aria-hidden="true"
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-control bg-brand-soft text-brand"
            >
              {item.icon}
            </span>
            <div className="min-w-0">
              <p className="type-caption text-ink-muted">{item.label}</p>
              <p className="type-small font-semibold text-ink">{item.value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="border-t border-border pt-5">
        <h3 className="mb-3 type-small font-semibold text-ink">
          Help &amp; Support Resources
        </h3>
        <div className="flex flex-col gap-2.5">
          {about.resources.map((resource) => (
            <button
              key={resource.id}
              type="button"
              onClick={() =>
                onPlaceholderAction(
                  `${resource.title} will open once support documentation pages are published.`,
                )
              }
              className="group flex w-full items-center justify-between gap-3 rounded-control border border-border/70 bg-canvas/50 p-3.5 text-left transition-colors duration-200 ease-out hover:border-brand/40 hover:bg-subtle/70 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
            >
              <div className="flex min-w-0 items-center gap-3">
                <span
                  aria-hidden="true"
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-control bg-info-bg text-info-text"
                >
                  <HelpCircle className="h-4 w-4" strokeWidth={1.85} />
                </span>
                <div className="min-w-0">
                  <p className="type-small font-semibold text-ink group-hover:text-brand transition-colors duration-200">
                    {resource.title}
                  </p>
                  <p className="mt-0.5 type-caption text-ink-secondary">
                    {resource.description}
                  </p>
                </div>
              </div>
              <ChevronRight
                className="h-4 w-4 shrink-0 text-ink-muted group-hover:text-brand group-hover:translate-x-0.5 transition-all duration-200"
                strokeWidth={1.85}
                aria-hidden="true"
              />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
