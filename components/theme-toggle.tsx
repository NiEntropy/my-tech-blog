"use client";

import { useTheme } from "next-themes";

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  return (
    <button className="theme-toggle" onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")} aria-label="切换深浅色主题">
      <span aria-hidden="true">{resolvedTheme === "dark" ? "☀" : "◐"}</span>
    </button>
  );
}
