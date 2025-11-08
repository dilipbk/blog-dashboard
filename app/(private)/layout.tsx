import Header from "@/components/layout/Header";
import SideBar from "@/components/layout/SideBar";
import React from "react";

const DashboardLayout = ({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) => {
  return (
    <div className="layout relative min-h-dvh">
      <Header />
      <main className="flex gap-3 p-4">
        <SideBar />
        {children}
      </main>
    </div>
  );
};

export default DashboardLayout;
