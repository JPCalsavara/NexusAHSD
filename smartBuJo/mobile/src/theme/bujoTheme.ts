import { MD3DarkTheme, MD3LightTheme } from "react-native-paper";

export type ColorMode = "light" | "dark";

export function getBujoTheme(mode: ColorMode) {
  if (mode === "dark") {
    return {
      ...MD3DarkTheme,
      colors: {
        ...MD3DarkTheme.colors,
        primary: "#d8b37b",
        onPrimary: "#1a130b",
        primaryContainer: "#3b2a18",
        onPrimaryContainer: "#f9ddb3",
        secondary: "#9ec399",
        onSecondary: "#10210f",
        secondaryContainer: "#243b24",
        onSecondaryContainer: "#d3f1cf",
        tertiary: "#f0b46b",
        onTertiary: "#2d1b09",
        tertiaryContainer: "#4b2e11",
        onTertiaryContainer: "#ffd7ad",
        background: "#0f1114",
        onBackground: "#f1f3f5",
        surface: "#171a1f",
        onSurface: "#edf0f2",
        surfaceVariant: "#21262d",
        onSurfaceVariant: "#b8c0ca",
        outline: "#596372",
      },
    };
  }

  return {
    ...MD3LightTheme,
    colors: {
      ...MD3LightTheme.colors,
      primary: "#7a4d2a",
      onPrimary: "#fff7ed",
      primaryContainer: "#ead3b4",
      onPrimaryContainer: "#30170a",
      secondary: "#4d6542",
      onSecondary: "#f2f8eb",
      secondaryContainer: "#dce9cf",
      onSecondaryContainer: "#182112",
      tertiary: "#d1884b",
      onTertiary: "#2f1a09",
      tertiaryContainer: "#f7d5b7",
      onTertiaryContainer: "#3a200f",
      background: "#fcfcfc",
      onBackground: "#101214",
      surface: "#ffffff",
      onSurface: "#15181d",
      surfaceVariant: "#f1f3f5",
      onSurfaceVariant: "#3e4651",
      outline: "#c0c8d2",
    },
  };
}
