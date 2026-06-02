"use client";

import { ProtectedRoute } from "@/components/auth/ProtectedRoute";
import { DashboardSidebar } from "@/components/dashboard/DashboardSidebar";
import { Menu } from "lucide-react";
import { useState } from "react";

export function DashboardShell({ children }: { children: React.ReactNode }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <ProtectedRoute>
      <div className="flex min-h-screen bg-llm-surface">
        <div
          className={`fixed inset-y-0 left-0 z-40 transform transition-transform lg:relative lg:translate-x-0 ${
            mobileOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <DashboardSidebar />
        </div>
        {mobileOpen && (
          <button
            type="button"
            className="fixed inset-0 z-30 bg-black/20 lg:hidden"
            onClick={() => setMobileOpen(false)}
            aria-label="Close menu"
          />
        )}
        <div className="flex flex-1 flex-col">
          <header className="flex items-center gap-3 border-b border-llm-blue-pale bg-white px-4 py-3 lg:hidden">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="rounded-lg p-2 hover:bg-llm-blue-pale"
            >
              <Menu className="h-5 w-5" />
            </button>
            <span className="font-display font-semibold text-llm-ink">
              LLM Dashboard
            </span>
          </header>
          <div className="flex-1 overflow-auto p-4 md:p-6 lg:p-8">{children}</div>
        </div>
      </div>
    </ProtectedRoute>
  );
}
