
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  ListTodo,
  CalendarDays,
  Target,
  ChartNoAxesCombined,
  Settings,
} from "lucide-react";

const navigationItems = [
  { label: "Dashboard", href: "/", icon: LayoutDashboard },
  { label: "My Activities", href: "/activities", icon: ListTodo },
  { label: "Calendar", href: "/calendar", icon: CalendarDays },
  { label: "Goals", href: "/goals", icon: Target },
  { label: "Progress", href: "/progress", icon: ChartNoAxesCombined },
  { label: "Settings", href: "/settings", icon: Settings },
];

function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="flex min-h-screen w-64 shrink-0 flex-col border-r border-[#E7E5DF] bg-[#F7F5F0] px-5 py-7">

      {/* Logo */}
      <div className="mb-12">
        <h2 className="text-2xl font-bold tracking-tight text-[#343B35]">
          LIFE<span className="text-[#8AA693]">.</span>
        </h2>

        <p className="mt-1 text-xs text-[#858B85]">
          Your life, organized.
        </p>
      </div>

      {/* Navigation */}
      <nav className="flex flex-col gap-2">
        {navigationItems.map((item) => {
          const Icon = item.icon;

          const isActive =
            item.href === "/"
              ? pathname === "/"
              : pathname === item.href ||
                pathname.startsWith(`${item.href}/`);

          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive ? "page" : undefined}
              className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-colors ${
                isActive
                  ? "bg-[#DCE8DF] text-[#343B35]"
                  : "text-[#777F78] hover:bg-[#ECEFEA] hover:text-[#343B35]"
              }`}
            >
              <Icon size={18} strokeWidth={1.8} />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

    </aside>
  );
}

export default Sidebar;
