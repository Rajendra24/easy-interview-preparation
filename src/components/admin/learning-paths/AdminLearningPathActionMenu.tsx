'use client';

import Link from 'next/link';
import {useEffect, useRef, useState} from 'react';
import {
  Archive,
  Eye,
  Layers,
  MoreVertical,
  Pencil,
  RotateCcw,
} from 'lucide-react';
import type {ResolvedLearningPath} from '@/types/adminLearningPaths';

interface AdminLearningPathActionMenuProps {
  learningPath: ResolvedLearningPath;
  openUpward?: boolean;
  onToggleArchive: (learningPath: ResolvedLearningPath) => void;
}

export function AdminLearningPathActionMenu({
  learningPath,
  openUpward = false,
  onToggleArchive,
}: AdminLearningPathActionMenuProps) {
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

  const isArchived = learningPath.status === 'archived';
  const detailsHref = `/admin/learning-paths/${learningPath.id}`;

  return (
    <div ref={containerRef} className="relative inline-flex items-center gap-1.5">
      <Link
        href={detailsHref}
        aria-label={`Edit ${learningPath.name}`}
        title={`Edit ${learningPath.name}`}
        className="inline-flex h-9 w-9 items-center justify-center rounded-control border border-border bg-surface text-ink-secondary transition-colors duration-200 ease-out hover:border-brand/50 hover:bg-brand-soft hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
      >
        <Pencil className="h-4 w-4" strokeWidth={1.85} aria-hidden="true" />
      </Link>

      <button
        type="button"
        onClick={() => setMenuOpen((prev) => !prev)}
        aria-expanded={menuOpen}
        aria-haspopup="menu"
        aria-label={`More actions for ${learningPath.name}`}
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
          aria-label={`Actions for ${learningPath.name}`}
          className={[
            'absolute right-0 z-30 w-56 rounded-card-compact border border-border bg-surface p-1.5 shadow-card',
            openUpward ? 'bottom-full mb-1.5' : 'top-full mt-1.5',
          ].join(' ')}
        >
          <Link
            href={detailsHref}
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

          <Link
            href={detailsHref}
            role="menuitem"
            onClick={() => setMenuOpen(false)}
            className="flex min-h-control w-full items-center gap-2.5 rounded-control px-3 text-left type-small text-ink-secondary transition-colors duration-150 ease-out hover:bg-subtle hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
          >
            <Layers
              className="h-4 w-4 shrink-0"
              strokeWidth={1.85}
              aria-hidden="true"
            />
            <span>Manage Subjects</span>
          </Link>

          <div className="my-1 border-t border-border" />

          <button
            type="button"
            role="menuitem"
            onClick={() => {
              setMenuOpen(false);
              onToggleArchive(learningPath);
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
            <span>
              {isArchived ? 'Restore Learning Path' : 'Archive Learning Path'}
            </span>
          </button>
        </div>
      )}
    </div>
  );
}
