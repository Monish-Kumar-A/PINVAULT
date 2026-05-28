"use client";

import { useEffect, useState } from "react";
import { useThemeMode } from "@/context/ThemeContext";

export default function ThemeSwitcher() {
  const { theme, setTheme } = useThemeMode();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  return (
    <button
      onClick={toggleTheme}
      className="rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-2 transition hover:scale-105"
    >
      {theme === "dark" ? "☀️" : "🌙"}
    </button>
  );
}