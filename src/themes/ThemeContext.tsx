import React, { createContext, useState, ReactNode, useEffect } from "react";
import { Appearance } from "react-native";

interface Theme {
  background: string;
  text: string;
  secondaryText: string;
  card: string;
  muted: string;
  placeholder: string;
  primary: string;
  success: string;
  warning: string;
}

interface ThemeContextType {
  theme: Theme;
  isDark: boolean;
  toggleTheme: () => void;
}

const lightTheme: Theme = {
  background: "#F8F9FB",
  text: "#111827",
  secondaryText: "#6B7280",
  card: "#FFFFFF",
  muted: "#E5E7EB",
  placeholder: "#9CA3AF",
  primary: "#2563EB",
  success: "#10B981",
  warning: "#F59E0B",
};

const darkTheme: Theme = {
  background: "#121212",
  text: "#FFFFFF",
  secondaryText: "#9CA3AF",
  card: "#1E1E1E",
  muted: "#2C2C2C",
  placeholder: "#6B7280",
  primary: "#2563EB",
  success: "#10B981",
  warning: "#F59E0B",
};

export const ThemeContext = createContext<ThemeContextType>({
  theme: lightTheme,
  isDark: false,
  toggleTheme: () => {},
});

export const ThemeProvider = ({ children }: { children: ReactNode }) => {
  const colorScheme = Appearance.getColorScheme();
  const [isDark, setIsDark] = useState(colorScheme === "dark");
  const [theme, setTheme] = useState(isDark ? darkTheme : lightTheme);

  const toggleTheme = () => {
    setIsDark(!isDark);
  };

  useEffect(() => {
    setTheme(isDark ? darkTheme : lightTheme);
  }, [isDark]);

  return (
    <ThemeContext.Provider value={{ theme, isDark, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};
