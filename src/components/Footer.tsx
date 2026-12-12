'use client';

import Link from 'next/link';
import {useState} from 'react';
import {Code2, X} from 'lucide-react';

type LegalTopic = 'privacy' | 'terms' | null;

export function Footer() {
  const [legalTopic, setLegalTopic] = useState<LegalTopic>(null);

  return (
    <footer className="w-full border-t border-border bg-surface transition-colors duration-200 ease-out">
      <div className="app-container py-8 sm:py-10 lg:py-12">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-5">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 rounded-control focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
            >
              <span
                aria-hidden="true"
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-control bg-brand text-brand-foreground"
              >
                <Code2 className="h-icon-sm w-icon-sm" strokeWidth={2} />
              </span>
              <span className="type-small font-bold text-ink">
                Easy Interview Preparation
              </span>
            </Link>
            <p className="mt-3 max-w-xs type-small text-ink-secondary">
              AI-assisted learning and technical interview preparation for students,
              freshers, and job seekers.
            </p>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="type-small font-semibold text-ink">Quick Links</h3>
            <ul className="mt-3 flex flex-col gap-2">
              <li>
                <Link
                  href="/"
                  className="type-small text-ink-secondary hover:text-brand transition-colors duration-200 ease-out"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/#features"
                  className="type-small text-ink-secondary hover:text-brand transition-colors duration-200 ease-out"
                >
                  Features
                </Link>
              </li>
              <li>
                <Link
                  href="/#how-it-works"
                  className="type-small text-ink-secondary hover:text-brand transition-colors duration-200 ease-out"
                >
                  How It Works
                </Link>
              </li>
            </ul>
          </div>

          {/* Account */}
          <div className="lg:col-span-2">
            <h3 className="type-small font-semibold text-ink">Account</h3>
            <ul className="mt-3 flex flex-col gap-2">
              <li>
                <Link
                  href="/login"
                  className="type-small text-ink-secondary hover:text-brand transition-colors duration-200 ease-out"
                >
                  Login
                </Link>
              </li>
              <li>
                <Link
                  href="/signup"
                  className="type-small text-ink-secondary hover:text-brand transition-colors duration-200 ease-out"
                >
                  Get Started
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div className="lg:col-span-3">
            <h3 className="type-small font-semibold text-ink">Legal</h3>
            <ul className="mt-3 flex flex-col gap-2">
              <li>
                <button
                  type="button"
                  onClick={() => setLegalTopic('privacy')}
                  className="type-small text-ink-secondary hover:text-brand transition-colors duration-200 ease-out cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus rounded-sm"
                >
                  Privacy Policy
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setLegalTopic('terms')}
                  className="type-small text-ink-secondary hover:text-brand transition-colors duration-200 ease-out cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus rounded-sm"
                >
                  Terms of Service
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 border-t border-border pt-6">
          <p className="type-caption text-ink-muted">
            © 2026 Easy Interview Preparation. All rights reserved.
          </p>
        </div>
      </div>

      {/* Accessible Static Legal Preview Modal */}
      {legalTopic && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="legal-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/50 p-4 backdrop-blur-xs"
          onClick={() => setLegalTopic(null)}
        >
          <div
            className="w-full max-w-modal rounded-card border border-border bg-surface p-card-mobile shadow-card sm:p-card-desktop"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 border-b border-border pb-3">
              <h2 id="legal-modal-title" className="type-h3 text-ink">
                {legalTopic === 'privacy' ? 'Privacy Policy' : 'Terms of Service'}
              </h2>
              <button
                type="button"
                onClick={() => setLegalTopic(null)}
                aria-label="Close modal"
                className="inline-flex h-control w-control items-center justify-center rounded-control text-ink-muted hover:bg-subtle hover:text-ink transition-colors duration-200 ease-out cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
              >
                <X className="h-icon-md w-icon-md" strokeWidth={1.75} aria-hidden="true" />
              </button>
            </div>
            <p className="mt-4 type-small text-ink-secondary">
              {legalTopic === 'privacy'
                ? 'Easy Interview Preparation currently stores only your local light/dark theme preference in your browser during this static UI phase. Full privacy details will be published when user accounts and backend storage go live.'
                : 'Easy Interview Preparation is provided as an educational learning and technical interview practice platform. Practice quizzes and AI doubt previews on this landing page are interactive static demonstrations.'}
            </p>
          </div>
        </div>
      )}
    </footer>
  );
}
