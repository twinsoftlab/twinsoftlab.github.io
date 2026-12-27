export type ThemeMode = "dark" | "light";

export const THEME_STORAGE_KEY = "tsl-theme";

export function isThemeMode(value: unknown): value is ThemeMode {
  return value === "dark" || value === "light";
}

export function resolveInitialTheme(
  storedValue: string | null | undefined,
  fallback: ThemeMode = "dark"
): ThemeMode {
  if (isThemeMode(storedValue)) {
    return storedValue;
  }
  return fallback;
}

export function getNextTheme(current: ThemeMode): ThemeMode {
  return current === "dark" ? "light" : "dark";
}

export function getThemeColorMeta(mode: ThemeMode): string {
  return mode === "dark" ? "#040b18" : "#f8fbfe";
}
