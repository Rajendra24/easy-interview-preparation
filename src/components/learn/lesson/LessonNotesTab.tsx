'use client';

import {useState} from 'react';
import {CheckCircle2, FileText} from 'lucide-react';
import {AlertBanner} from '@/components/ui/AlertBanner';
import {Button} from '@/components/ui/Button';

interface LessonNotesTabProps {
  sectionTitle: string;
  quickNotes: string[];
}

export function LessonNotesTab({
  sectionTitle,
  quickNotes,
}: LessonNotesTabProps) {
  const [personalNote, setPersonalNote] = useState('');
  const [noteNotice, setNoteNotice] = useState<string | null>(null);

  return (
    <div className="flex flex-col gap-5">
      <div>
        <h2 className="type-h3 text-ink">{sectionTitle} — Key Notes</h2>
        <p className="mt-0.5 type-small text-ink-secondary">
          High-signal revision bullets and a quick scratchpad for this section.
        </p>
      </div>

      {/* Curated Key Takeaways */}
      <div className="rounded-card-compact border border-brand/20 bg-brand-soft/60 p-4">
        <div className="flex items-center gap-2 text-brand">
          <FileText className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
          <h3 className="type-small font-semibold text-ink">
            Quick Revision Takeaways
          </h3>
        </div>
        <ul className="mt-3 flex flex-col gap-2">
          {quickNotes.map((note) => (
            <li
              key={note}
              className="flex items-start gap-2.5 type-small text-ink-secondary"
            >
              <CheckCircle2
                className="mt-0.5 h-4 w-4 shrink-0 text-success"
                strokeWidth={2}
                aria-hidden="true"
              />
              <span>{note}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Session Scratchpad */}
      <div className="flex flex-col gap-2.5">
        <label
          htmlFor="lesson-personal-note"
          className="type-small font-semibold text-ink"
        >
          Your Personal Notes
        </label>
        <textarea
          id="lesson-personal-note"
          rows={4}
          value={personalNote}
          onChange={(e) => {
            setPersonalNote(e.target.value);
            if (noteNotice) setNoteNotice(null);
          }}
          placeholder="Jot down your own summary, edge cases, or interview reminders for this section..."
          className="w-full rounded-control border border-border bg-canvas p-3.5 type-small text-ink placeholder:text-ink-muted transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
        />

        {noteNotice && <AlertBanner tone="info" message={noteNotice} />}

        <div className="flex justify-end">
          <Button
            type="button"
            variant="primary"
            disabled={!personalNote.trim()}
            onClick={() =>
              setNoteNotice(
                'Notes are kept in this browser session preview. Cloud note syncing will be connected in a later backend phase.',
              )
            }
          >
            Save Note
          </Button>
        </div>
      </div>
    </div>
  );
}
