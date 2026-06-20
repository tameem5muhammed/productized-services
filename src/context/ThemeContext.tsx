"use client";
import { createContext, useContext, useState, ReactNode } from "react";
import { ThemeConfig } from "@/types";

const defaultTheme: ThemeConfig = {
  primaryColor: "#7C3AED",
  accentColor:  "#F59E0B",
  fontFamily:   "inherit",
  borderRadius: "lg",
  cardStyle:    "shadow",
};

interface ThemeContextValue {
  theme: ThemeConfig;
  setTheme: (t: Partial<ThemeConfig>) => void;
}

const ThemeContext = createContext<ThemeContextValue>({
  theme: defaultTheme,
  setTheme: () => {},
});

export function ThemeProvider({ children, initial }: { children: ReactNode; initial?: Partial<ThemeConfig> }) {
  const [theme, setThemeState] = useState<ThemeConfig>({ ...defaultTheme, ...initial });

  const setTheme = (updates: Partial<ThemeConfig>) =>
    setThemeState(prev => ({ ...prev, ...updates }));

  // Inject CSS variables onto :root so Tailwind-based components can use them too
  const cssVars = {
    "--brand-primary": theme.primaryColor,
    "--brand-accent":  theme.accentColor,
    "--brand-font":    theme.fontFamily ?? "inherit",
  } as React.CSSProperties;

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      <div style={cssVars}>
        {children}
      </div>
    </ThemeContext.Provider>
  );
}

export const useTheme = () => useContext(ThemeContext);