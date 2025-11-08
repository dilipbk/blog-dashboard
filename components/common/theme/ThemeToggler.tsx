"use client";

import { useThemeStore } from "@/store/app-store";
import Icon from "../icon";
import { Button } from "../button";

const ThemeToggler = () => {
  const { theme, toggleTheme } = useThemeStore();
  const iconName = theme === "dark" ? "sun" : "moon";
  return (
    <Button onClick={toggleTheme} variant="secondary">
      <Icon size={16} name={iconName} />
    </Button>
  );
};

export default ThemeToggler;
