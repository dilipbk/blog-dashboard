"use client";

import { useSideBarStore } from "@/store/app-store";
import { Button } from "../common/button";
import Icon from "../common/icon";

import ThemeToggler from "../common/theme/ThemeToggler";

const Header = () => {
  const { toggleSidebar } = useSideBarStore();
  return (
    <header className="h-16 border-b border-border w-full flex items-center justify-between bg-sidebar/10 p-4">
      <div className="flex items-center gap-4">
        <button className="cursor-pointer" onClick={toggleSidebar}>
          <Icon name="sidebar" size={22} />
        </button>
        <p className="text-xl font-medium">Dashboard</p>
      </div>
      <ThemeToggler />
    </header>
  );
};

export default Header;
