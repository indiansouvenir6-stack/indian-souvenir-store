import type { ThemeMode } from "../features/types";
import { useAppStore } from "../features/store";

const themes: { label: string; value: ThemeMode }[] = [
  { label: "Dark Minimal", value: "dark-minimal" },
  { label: "Glassmorphism", value: "glass" },
  { label: "Indian Gradient", value: "indian-gradient" }
];

export function ThemeSwitcher() {
  const theme = useAppStore((state) => state.theme);
  const setTheme = useAppStore((state) => state.setTheme);

  return (
    <div className="theme-switcher">
      {themes.map((item) => (
        <button
          key={item.value}
          type="button"
          className={`theme-pill ${theme === item.value ? "active" : ""}`}
          onClick={() => setTheme(item.value)}
        >
          {item.label}
        </button>
      ))}
    </div>
  );
}