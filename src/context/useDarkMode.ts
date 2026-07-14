import { useContext } from 'react';
import { DarkModeContext } from './DarkModeProvider';

export function useDarkMode() {
  const context = useContext(DarkModeContext);

  if (context === null)
    throw new Error('useDarkMode must be used within a DarkModeProvider');

  return context;
}
