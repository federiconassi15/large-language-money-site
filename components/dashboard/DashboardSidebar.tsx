"use client";

import { useAuth } from "@/components/providers/AuthProvider";
import { motion } from "framer-motion";
import {
  Brain,
  GraduationCap,
  LayoutDashboard,
  LineChart,
  Wallet,
  LogOut,
  MessageSquare,
  Settings,
  Shield,
  User,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const nav = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/dashboard/balance", label: "Balance", icon: Wallet },
  { href: "/dashboard/trade", label: "Trade", icon: LineChart },
  { href: "/dashboard/advisor", label: "AI Advisor", icon: MessageSquare },
  { href: "/dashboard/academy", label: "Academy", icon: GraduationCap },
  { href: "/dashboard/settings", label: "Settings", icon: Settings },
];

export function DashboardSidebar() {
  const pathname = usePathname();
  const { user, logout } = useAuth();

  return (
    <aside className="flex h-full w-64 flex-col border-r border-llm-blue-pale bg-white">
      <div className="flex items-center gap-2 border-b border-llm-blue-pale px-5 py-5">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-llm-blue">
          <Brain className="h-5 w-5 text-white" />
        </div>
        <div>
          <p className="font-display text-sm font-bold text-llm-ink">LLM</p>
          <p className="text-[10px] text-slate-500">@{user?.username}</p>
        </div>
      </div>

      <nav className="flex-1 space-y-1 p-3">
        {nav.map((item) => {
          const active =
            pathname === item.href ||
            (item.href !== "/dashboard" && pathname.startsWith(item.href));
          return (
            <Link key={item.href} href={item.href}>
              <motion.span
                whileHover={{ x: 2 }}
                className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
                  active
                    ? "bg-llm-blue text-white shadow-soft"
                    : "text-slate-600 hover:bg-llm-blue-pale hover:text-llm-blue"
                }`}
              >
                <item.icon className="h-4 w-4" />
                {item.label}
              </motion.span>
            </Link>
          );
        })}
        {user?.role === "admin" && (
          <Link href="/admin">
            <span
              className={`mt-2 flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium ${
                pathname.startsWith("/admin")
                  ? "bg-amber-500 text-white"
                  : "text-amber-700 hover:bg-amber-50"
              }`}
            >
              <Shield className="h-4 w-4" />
              Admin
            </span>
          </Link>
        )}
      </nav>

      <div className="border-t border-llm-blue-pale p-3">
        {user?.premium && (
          <span className="mb-2 block rounded-lg bg-llm-blue-pale px-3 py-1 text-center text-xs font-semibold text-llm-blue">
            Premium Active
          </span>
        )}
        <button
          type="button"
          onClick={() => {
            logout();
            window.location.href = "/";
          }}
          className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-slate-600 hover:bg-red-50 hover:text-red-600"
        >
          <LogOut className="h-4 w-4" />
          Log out
        </button>
      </div>
    </aside>
  );
}
