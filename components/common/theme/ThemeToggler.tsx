"use client";

import { useThemeStore } from "@/store/app-store";
import Icon from "../icon";

const ThemeToggler = () => {
  const { theme, toggleTheme } = useThemeStore();
  const iconName = theme === "dark" ? "sun" : "moon";
  return (
    <button
      onClick={toggleTheme}
      className="p-3 rounded-lg border border-foreground/40 hover:border-foreground/70"
    >
      <Icon size={16} name={iconName} />
    </button>
  );
};

export default ThemeToggler;
