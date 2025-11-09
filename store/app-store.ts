import { appStorageKeys } from "@/config/storage-keys";
import { create } from "zustand";
import { persist } from "zustand/middleware";

type ThemeProps = "light" | "dark";

interface ThemeState {
  theme: ThemeProps;
  setTheme: (theme: ThemeProps) => void;
  toggleTheme: () => void;
}

export const useThemeStore = create<ThemeState>()(
  persist(
    (set) => ({
      theme: "light",
      setTheme: (newTheme: ThemeProps) => set({ theme: newTheme }),
      toggleTheme: () =>
        set((state) => ({ theme: state.theme === "light" ? "dark" : "light" })),
    }),
    { name: appStorageKeys.theme } // localStorage key
  )
);

interface SideBarState {
  open: boolean;
  toggleSidebar: () => void;
}

export const useSideBarStore = create<SideBarState>()(
  persist(
    (set) => ({
      open: true,
      toggleSidebar: () =>
        set((state) => ({ open: state.open ? false : true })),
    }),
    { name: appStorageKeys.sidebarVisibility } // localStorage key
  )
);
