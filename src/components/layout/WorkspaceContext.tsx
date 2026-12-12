'use client';

import {
  createContext,
  useCallback,
  useContext,
  useState,
  type ReactNode,
} from 'react';

interface WorkspaceContextValue {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  statusMessage: string | null;
  notify: (message: string) => void;
  clearNotice: () => void;
}

const WorkspaceContext = createContext<WorkspaceContextValue | undefined>(undefined);

export function WorkspaceProvider({children}: {children: ReactNode}) {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const notify = useCallback((message: string) => {
    setStatusMessage(message);
  }, []);

  const clearNotice = useCallback(() => {
    setStatusMessage(null);
  }, []);

  return (
    <WorkspaceContext.Provider
      value={{
        searchQuery,
        setSearchQuery,
        statusMessage,
        notify,
        clearNotice,
      }}
    >
      {children}
    </WorkspaceContext.Provider>
  );
}

export function useWorkspace() {
  const context = useContext(WorkspaceContext);
  if (!context) {
    throw new Error('useWorkspace must be used within a WorkspaceProvider');
  }
  return context;
}
