"use client";

import { useAuth } from "@/components/providers/AuthProvider";
import { Loader2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export function ProtectedRoute({
  children,
  adminOnly = false,
}: {
  children: React.ReactNode;
  adminOnly?: boolean;
}) {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (loading) return;
    if (!user) {
      router.replace("/login");
      return;
    }
    if (adminOnly && user.role !== "admin") {
      router.replace("/dashboard");
    }
  }, [user, loading, adminOnly, router]);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-llm-surface">
        <Loader2 className="h-8 w-8 animate-spin text-llm-blue" />
      </div>
    );
  }

  if (!user || (adminOnly && user.role !== "admin")) return null;

  return <>{children}</>;
}
