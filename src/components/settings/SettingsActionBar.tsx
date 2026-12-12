'use client';

import {Check, RotateCcw} from 'lucide-react';
import {Button} from '@/components/ui/Button';

interface SettingsActionBarProps {
  hasUnsavedChanges: boolean;
  isAtDefault: boolean;
  onResetToDefault: () => void;
  onCancel: () => void;
  onSaveChanges: () => void;
}

/**
 * Reusable footer action bar for Settings category panels.
 */
export function SettingsActionBar({
  hasUnsavedChanges,
  isAtDefault,
  onResetToDefault,
  onCancel,
  onSaveChanges,
}: SettingsActionBarProps) {
  return (
    <div className="mt-6 flex flex-col gap-3 border-t border-border pt-5 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex flex-wrap items-center gap-3">
        <Button
          type="button"
          variant="secondary"
          disabled={isAtDefault}
          onClick={onResetToDefault}
          leftIcon={
            <RotateCcw className="h-4 w-4" strokeWidth={1.85} aria-hidden="true" />
          }
        >
          Reset
        </Button>

        {hasUnsavedChanges && (
          <span className="type-caption font-medium text-brand-accent-text">
            Unsaved changes in this section
          </span>
        )}
      </div>

      <div className="flex flex-wrap items-center justify-end gap-2.5">
        <Button
          type="button"
          variant="secondary"
          disabled={!hasUnsavedChanges}
          onClick={onCancel}
        >
          Cancel
        </Button>

        <Button
          type="button"
          variant="primary"
          disabled={!hasUnsavedChanges}
          onClick={onSaveChanges}
          leftIcon={
            <Check className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
          }
        >
          Save
        </Button>
      </div>
    </div>
  );
}
