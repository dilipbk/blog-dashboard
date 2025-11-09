"use client";

import Link from "next/link";
import Icon from "../common/icon";
import { usePathname } from "next/navigation";
import Logo from "../common/logo";
import { useSideBarStore } from "@/store/app-store";
import { cn } from "@/utils/cn";
const ICON_SIZE = 18;

const links = [
  {
    label: "Dashboard",
    path: "/",
    icon: <Icon name="layout-dashboard" size={ICON_SIZE} />,
  },
  {
    label: "Posts",
    path: "/posts",
    icon: <Icon name="podcast" size={ICON_SIZE} />,
  },
  {
    label: "Settings",
    path: "/settings",
    icon: <Icon name="settings" size={ICON_SIZE} />,
  },
  {
    label: "Profile",
    path: "/profile",
    icon: <Icon name="user" size={ICON_SIZE} />,
  },
];

const SideBar = () => {
  const pathname = usePathname();
  const { open } = useSideBarStore();
  return (
    <aside
      className={cn(
        "w-full overflow-hidden max-w-xs border-r border-border bg-sidebar/10 p-4 h-dvh",
        open ? "w-full" : "w-0 border-none p-0 m-0"
      )}
      id="sidebar"
    >
      <Link className="hover:opacity-70 block w-fit mb-6" href="/dashboard">
        <Logo />
      </Link>
      <ul className="list-none space-y-2 list-outside">
        {links.map(({ label, path, icon }) => {
          const isActive = pathname === path;
          return (
            <li key={label}>
              <Link
                className={`px-4 py-[11px] hover:bg-primary transition-none rounded-lg w-full flex hover:text-white font-medium items-center gap-2 h-full ${
                  isActive ? "bg-primary text-white" : ""
                }`}
                href={path}
              >
                {icon}
                {label}
              </Link>
            </li>
          );
        })}
      </ul>
    </aside>
  );
};

export default SideBar;
