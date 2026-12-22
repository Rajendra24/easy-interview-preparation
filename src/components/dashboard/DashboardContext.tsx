'use client';

import {
  createContext,
  useCallback,
  useContext,
  useState,
  type ReactNode,
} from 'react';
import type {DashboardNavId} from '@/types/dashboard';
import type {SidebarTrackSummary} from '@/types/navigation';

interface DashboardContextValue {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  activeNav: DashboardNavId;
  setActiveNav: (id: DashboardNavId) => void;
  trackSummary: SidebarTrackSummary | null;
  setTrackSummary: (summary: SidebarTrackSummary | null) => void;
  statusMessage: string | null;
  notify: (message: string) => void;
  clearNotice: () => void;
}

const DashboardContext = createContext<DashboardContextValue | undefined>(undefined);

export function DashboardProvider({children}: {children: ReactNode}) {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeNav, setActiveNav] = useState<DashboardNavId>('dashboard');
  const [trackSummary, setTrackSummary] = useState<SidebarTrackSummary | null>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const notify = useCallback((message: string) => {
    setStatusMessage(message);
  }, []);

  const clearNotice = useCallback(() => {
    setStatusMessage(null);
  }, []);

  return (
    <DashboardContext.Provider
      value={{
        searchQuery,
        setSearchQuery,
        activeNav,
        setActiveNav,
        trackSummary,
        setTrackSummary,
        statusMessage,
        notify,
        clearNotice,
      }}
    >
      {children}
    </DashboardContext.Provider>
  );
}

export function useDashboard() {
  const context = useContext(DashboardContext);
  if (!context) {
    throw new Error('useDashboard must be used within a DashboardProvider');
  }
  return context;
}
