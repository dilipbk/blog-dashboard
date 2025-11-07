"use client";

import { useThemeStore } from "@/store/app-store";

export default function Home() {
  const { toggleTheme } = useThemeStore();
  return (
    <div className="h-dvh bg-background p-4">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl text-foreground font-bold mb-3">hello world</h1>
        <button
          className="px-3 py-1.5 hover:bg-primary/90 text-sm font-medium rounded-md text-primary-foreground bg-primary "
          onClick={toggleTheme}
        >
          Toggle
        </button>
      </div>
    </div>
  );
}
