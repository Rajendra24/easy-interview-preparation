import type {ReactNode} from 'react';
import {AuthHeroPanel} from './AuthHeroPanel';
import type {AuthMode} from './AuthModeTabs';

interface AuthShellProps {
  mode: AuthMode;
  children: ReactNode;
}

export function AuthShell({children}: AuthShellProps) {
  return (
    <section className="app-container flex flex-1 items-center py-6 sm:py-10 lg:py-12">
      <div className="grid w-full grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-0">
        {/* Hero Panel: Top on Mobile & Tablet, Left on Desktop */}
        <div className="lg:col-span-6 lg:border-r lg:border-border/70 lg:pr-12">
          <AuthHeroPanel />
        </div>

        {/* Auth Form: Below Hero on Mobile & Tablet, Right on Desktop */}
        <div className="lg:col-span-6 lg:pl-12">
          <div className="mx-auto w-full max-w-md">{children}</div>
        </div>
      </div>
    </section>
  );
}
