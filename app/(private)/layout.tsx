"use client";

import Header from "@/components/layout/Header";
import SideBar from "@/components/layout/SideBar";
import { useSideBarStore } from "@/store/app-store";
import { cn } from "@/utils/cn";
import React from "react";

const DashboardLayout = ({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) => {
  const { open } = useSideBarStore();
  return (
    <div className="layout flex min-h-dvh">
      {/* background circles */}
      <div className="fixed w-[550px] h-[550px] aspect-square bg-primary/10 dark:bg-primary/20 rounded-full blur-[200px] -z-10 -top-4 -left-4" />
      <div className="fixed w-[550px] h-[550px] aspect-square bg-primary/5 rounded-full blur-3xl -z-10 -bottom-2 -right-2" />
      <SideBar />
      <main
        className={cn(
          "post-container grow translate-x-0 w-full",

          open
            ? "translate-x-80 max-w-[calc(100%-320px)]"
            : "translate-x-0 w-full"
        )}
      >
        <Header />
        <section className="p-6">{children}</section>
      </main>
    </div>
  );
};

export default DashboardLayout;
