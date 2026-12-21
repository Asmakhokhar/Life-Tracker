
import type { ReactNode } from "react";
import Sidebar from "./Sidebar";
import Header from "./Header";

interface DashboardLayoutProps {
  children: ReactNode;
}

export default function DashboardLayout({
  children,
}: DashboardLayoutProps) {
  return (
    <div className="flex min-h-screen bg-[#FCFBF8]">
      <Sidebar />

      <main className="min-w-0 flex-1 p-6 md:p-8">
        <Header />
        {children}
      </main>
    </div>
  );
}
