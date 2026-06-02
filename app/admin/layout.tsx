import { ProtectedRoute } from "@/components/auth/ProtectedRoute";
import { DashboardSidebar } from "@/components/dashboard/DashboardSidebar";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ProtectedRoute adminOnly>
      <div className="flex min-h-screen bg-llm-surface">
        <DashboardSidebar />
        <div className="flex-1 overflow-auto p-4 md:p-8">{children}</div>
      </div>
    </ProtectedRoute>
  );
}
