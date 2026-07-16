import React, { createContext, useContext, useState } from 'react';
import type { ReactNode } from 'react';

type KostaModeContextValue = {
  kostaMode: boolean;
  toggleKostaMode: () => void;
};

const KostaModeContext = createContext<KostaModeContextValue | null>(null);

export const KostaModeProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [kostaMode, setKostaMode] = useState(false);

  return (
    <KostaModeContext.Provider
      value={{
        kostaMode,
        toggleKostaMode: () => setKostaMode(v => !v),
      }}
    >
      {children}
    </KostaModeContext.Provider>
  );
};

export function useKostaMode() {
  const ctx = useContext(KostaModeContext);
  if (!ctx) {
    throw new Error('useKostaMode must be used within KostaModeProvider');
  }
  return ctx;
}
