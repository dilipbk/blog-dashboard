import React from "react";
import Icon from "../common/icon";
import Link from "next/link";
import Logo from "../common/logo";
import ThemeToggler from "../common/theme/ThemeToggler";

const Header = () => {
  return (
    <header className="h-16 border-b border-border flex items-center justify-between bg-sidebar p-4">
      <nav>
        <Link className="hover:opacity-70" href="/dashboard">
          <Logo />
        </Link>
      </nav>
      <ThemeToggler />
    </header>
  );
};

export default Header;
