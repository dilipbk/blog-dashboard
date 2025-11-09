"use client";

import Link from "next/link";
import Icon from "../common/icon";
import { usePathname } from "next/navigation";
import Logo from "../common/logo";
import { useSideBarStore } from "@/store/app-store";
import { cn } from "@/utils/cn";
import { useEffect, useState } from "react";
import { logoutUser } from "@/app/actions/logout";
import { Button } from "../common/button";
import { toast } from "@/lib/toast";
const ICON_SIZE = 18;

const links = [
  {
    label: "Dashboard",
    path: "/",
    icon: <Icon name="layout-dashboard" size={ICON_SIZE} />,
  },
  {
    label: "Create Post",
    path: "/posts",
    icon: <Icon name="podcast" size={ICON_SIZE} />,
  },

  {
    label: "Profile",
    path: "/login",
    icon: <Icon name="user" size={ICON_SIZE} />,
  },

  {
    label: "Logout",
    path: null,
    type: "button",
    onClick: () => {
      toast.success("User logged out");
      logoutUser();
    },
    icon: <Icon name="log-out" size={24} />,
  },
];

const SideBar = () => {
  const pathname = usePathname();
  const { open } = useSideBarStore();

  return (
    <aside
      className={cn(
        "w-full overflow-hidden fixed top-0 left-0 -translate-x-full max-w-xs border-r border-border bg-sidebar/10 p-4 h-dvh",
        open ? "translate-x-0" : "-translate-x-full"
      )}
      id="sidebar"
    >
      <Link className="hover:opacity-70 block w-fit mb-6" href="/">
        <Logo />
      </Link>
      <ul className="list-none space-y-2 list-outside">
        {links.map(({ label, path, icon, type, onClick }) => {
          const isActive = pathname === path;
          return type !== "button" ? (
            <li key={label}>
              <Link
                className={`px-4 py-[11px] hover:bg-primary transition-none rounded-lg w-full flex hover:text-white font-medium items-center gap-2 h-full ${
                  isActive ? "bg-primary text-white" : ""
                }`}
                href={path ?? "/"}
              >
                {icon}
                {label}
              </Link>
            </li>
          ) : (
            <Button
              key={label}
              onClick={onClick}
              size="xl"
              className="absolute text-center font-semibold text-base bottom-10 left-1/2 
              border border-destructive/30
              -translate-x-1/2 w-[calc(100%-32px)]
              text-foreground/90 
              bg-destructive/5! hover:bg-destructive/20! transition-colors duration-200"
            >
              {label} {icon}
            </Button>
          );
        })}
      </ul>
    </aside>
  );
};

export default SideBar;
