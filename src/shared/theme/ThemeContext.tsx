import React, { createContext, useContext, useState } from 'react';

export interface ThemeColors {
  bg: string;
  surface: string;
  card: string;
  text: string;
  subtext: string;
  border: string;
  accent: string;
  accentText: string;
  pillBg: string;
  inputBg: string;
}

const DARK_COLORS: ThemeColors = {
  bg: '#070B14',
  surface: 'rgba(15, 23, 42, 0.95)',
  card: 'rgba(15, 23, 42, 0.92)',
  text: '#F8FAFC',
  subtext: '#94A3B8',
  border: 'rgba(148, 163, 184, 0.2)',
  accent: '#38BDF8',
  accentText: '#070B14',
  pillBg: 'rgba(30, 41, 59, 0.9)',
  inputBg: 'rgba(30, 41, 59, 0.7)',
};

const LIGHT_COLORS: ThemeColors = {
  bg: '#F8FAFC',
  surface: '#FFFFFF',
  card: '#FFFFFF',
  text: '#0F172A',
  subtext: '#64748B',
  border: '#E2E8F0',
  accent: '#0F172A',
  accentText: '#FFFFFF',
  pillBg: '#F1F5F9',
  inputBg: '#FFFFFF',
};

interface ThemeContextValue {
  isDark: boolean;
  toggleTheme: () => void;
  colors: ThemeColors;
}

const ThemeContext = createContext<ThemeContextValue>({
  isDark: true,
  toggleTheme: () => {},
  colors: DARK_COLORS,
});

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isDark, setIsDark] = useState(true);
  const toggleTheme = () => setIsDark((prev) => !prev);
  const colors = isDark ? DARK_COLORS : LIGHT_COLORS;

  return (
    <ThemeContext.Provider value={{ isDark, toggleTheme, colors }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);
