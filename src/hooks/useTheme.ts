import { useEffect, useState } from "react";
type Theme = "violet" | "petrol" | "green";
function read(key: string) { try { return localStorage.getItem(key); } catch { return null; } }
export function useTheme() {
  const [theme, setTheme] = useState<Theme>(() => { const saved = read("ui-theme"); return saved === "petrol" || saved === "green" ? saved : "violet"; });
  const [dark, setDark] = useState(() => { const saved = read("ui-mode"); return saved ? saved === "dark" : window.matchMedia("(prefers-color-scheme: dark)").matches; });
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.dataset.mode = dark ? "dark" : "light";
    try { localStorage.setItem("ui-theme", theme); localStorage.setItem("ui-mode", dark ? "dark" : "light"); } catch { /* Storage is optional. */ }
  }, [theme, dark]);
  return { theme, setTheme, dark, setDark };
}
