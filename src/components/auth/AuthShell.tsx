import type {ReactNode} from 'react';
import {AuthHeroPanel} from './AuthHeroPanel';
import type {AuthMode} from './AuthModeTabs';

interface AuthShellProps {
  mode: AuthMode;
  children: ReactNode;
}

export function AuthShell({mode, children}: AuthShellProps) {
  const isSignup = mode === 'signup';

  return (
    <section className="app-container flex flex-1 items-center py-6 sm:py-10 lg:py-12">
      <div
        className={[
          'grid w-full grid-cols-1 items-center gap-8 lg:grid-cols-12',
          isSignup ? 'lg:gap-8' : 'lg:gap-0',
        ].join(' ')}
      >
        {/* Hero Panel: Top on Mobile & Tablet, Left on Desktop */}
        <div
          className={
            isSignup
              ? 'lg:col-span-5'
              : 'lg:col-span-6 lg:border-r lg:border-border/70 lg:pr-12'
          }
        >
          <AuthHeroPanel />
        </div>

        {/* Auth Form: Below Hero on Mobile & Tablet, Right on Desktop */}
        <div className={isSignup ? 'lg:col-span-7' : 'lg:col-span-6 lg:pl-12'}>
          {isSignup ? (
            <div className="mx-auto w-full max-w-2xl rounded-card border border-border bg-surface p-5 shadow-card sm:p-7">
              {children}
            </div>
          ) : (
            <div className="mx-auto w-full max-w-md">{children}</div>
          )}
        </div>
      </div>
    </section>
  );
}
