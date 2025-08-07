import React, { createContext, ReactNode, useContext } from "react";
import { useColorScheme } from "react-native";
import { darkTheme, lightTheme } from "./theme";

const ThemeContext = createContext(lightTheme);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const colorScheme = useColorScheme();
  const theme = colorScheme === "dark" ? darkTheme : lightTheme;
  return <ThemeContext.Provider value={theme}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  return useContext(ThemeContext);
}