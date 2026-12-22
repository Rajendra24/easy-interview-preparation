'use client';

import Link from 'next/link';
import {useEffect, useRef, useState} from 'react';
import {
  Archive,
  Eye,
  MoreVertical,
  Pencil,
  PlayCircle,
  RotateCcw,
} from 'lucide-react';
import type {ResolvedLesson} from '@/types/adminLessons';

interface AdminLessonActionMenuProps {
  lesson: ResolvedLesson;
  openUpward?: boolean;
  onPreview: (lesson: ResolvedLesson) => void;
  onToggleArchive: (lesson: ResolvedLesson) => void;
}

export function AdminLessonActionMenu({
  lesson,
  openUpward = false,
  onPreview,
  onToggleArchive,
}: AdminLessonActionMenuProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!menuOpen) return;

    function handleOutsideClick(event: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setMenuOpen(false);
      }
    }

    function handleEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    }

    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [menuOpen]);

  const isArchived = lesson.status === 'archived';
  const editHref = `/admin/lessons/${lesson.id}`;

  return (
    <div ref={containerRef} className="relative inline-flex items-center gap-1.5">
      <Link
        href={editHref}
        aria-label={`Edit ${lesson.title}`}
        title={`Edit ${lesson.title}`}
        className="inline-flex h-9 w-9 items-center justify-center rounded-control border border-border bg-surface text-ink-secondary transition-colors duration-200 ease-out hover:border-brand/50 hover:bg-brand-soft hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
      >
        <Pencil className="h-4 w-4" strokeWidth={1.85} aria-hidden="true" />
      </Link>

      <button
        type="button"
        onClick={() => setMenuOpen((prev) => !prev)}
        aria-expanded={menuOpen}
        aria-haspopup="menu"
        aria-label={`More actions for ${lesson.title}`}
        title="More actions"
        className="inline-flex h-9 w-9 items-center justify-center rounded-control border border-border bg-surface text-ink-secondary transition-colors duration-200 ease-out hover:border-brand/50 hover:bg-subtle hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus cursor-pointer"
      >
        <MoreVertical
          className="h-4 w-4"
          strokeWidth={1.85}
          aria-hidden="true"
        />
      </button>

      {menuOpen && (
        <div
          role="menu"
          aria-label={`Actions for ${lesson.title}`}
          className={[
            'absolute right-0 z-30 w-52 rounded-card-compact border border-border bg-surface p-1.5 shadow-card',
            openUpward ? 'bottom-full mb-1.5' : 'top-full mt-1.5',
          ].join(' ')}
        >
          <Link
            href={editHref}
            role="menuitem"
            onClick={() => setMenuOpen(false)}
            className="flex min-h-control w-full items-center gap-2.5 rounded-control px-3 text-left type-small text-ink-secondary transition-colors duration-150 ease-out hover:bg-subtle hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
          >
            <Eye
              className="h-4 w-4 shrink-0"
              strokeWidth={1.85}
              aria-hidden="true"
            />
            <span>View Details</span>
          </Link>

          <button
            type="button"
            role="menuitem"
            onClick={() => {
              setMenuOpen(false);
              onPreview(lesson);
            }}
            className="flex min-h-control w-full items-center gap-2.5 rounded-control px-3 text-left type-small text-ink-secondary transition-colors duration-150 ease-out hover:bg-subtle hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus cursor-pointer"
          >
            <PlayCircle
              className="h-4 w-4 shrink-0"
              strokeWidth={1.85}
              aria-hidden="true"
            />
            <span>Preview Lesson</span>
          </button>

          <div className="my-1 border-t border-border" />

          <button
            type="button"
            role="menuitem"
            onClick={() => {
              setMenuOpen(false);
              onToggleArchive(lesson);
            }}
            className={[
              'flex min-h-control w-full items-center gap-2.5 rounded-control px-3 text-left type-small font-medium transition-colors duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus cursor-pointer',
              isArchived
                ? 'text-brand hover:bg-brand-soft'
                : 'text-warning-text hover:bg-warning-soft',
            ].join(' ')}
          >
            {isArchived ? (
              <RotateCcw
                className="h-4 w-4 shrink-0"
                strokeWidth={1.85}
                aria-hidden="true"
              />
            ) : (
              <Archive
                className="h-4 w-4 shrink-0"
                strokeWidth={1.85}
                aria-hidden="true"
              />
            )}
            <span>{isArchived ? 'Restore Lesson' : 'Archive Lesson'}</span>
          </button>
        </div>
      )}
    </div>
  );
}
