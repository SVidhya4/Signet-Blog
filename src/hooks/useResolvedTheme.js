import { useEffect, useState } from "react";
import { useSelector } from "react-redux";

export function useResolvedTheme() {
  const themeMode = useSelector(
    (state) => state.themeMode.mode || "system"
  );

  const [systemTheme, setSystemTheme] = useState("light");

  useEffect(() => {
    const mediaQuery = window.matchMedia(
      "(prefers-color-scheme: dark)"
    );

    const updateSystemTheme = () => {
      setSystemTheme(mediaQuery.matches ? "dark" : "light");
    };

    updateSystemTheme();

    mediaQuery.addEventListener("change", updateSystemTheme);

    return () => {
      mediaQuery.removeEventListener("change", updateSystemTheme);
    };
  }, []);

  return themeMode === "system" ? systemTheme : themeMode;
}