import { createContext } from 'react';

type DarkMode = {
  isDarkMode: boolean;
  toggleDarkMode: () => void;
};

export const DarkModeContext = createContext<DarkMode | null>(null);
