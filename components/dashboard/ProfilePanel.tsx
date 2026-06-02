"use client";

import { useAuth } from "@/components/providers/AuthProvider";
import { motion } from "framer-motion";
import { Crown, Mail, User } from "lucide-react";

export function ProfilePanel() {
  const { user } = useAuth();
  if (!user) return null;

  return (
    <div className="max-w-2xl">
      <h1 className="font-display text-3xl font-bold text-llm-ink">Profile</h1>
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="mt-8 rounded-2xl border border-llm-blue-pale bg-white p-8 shadow-sm"
      >
        <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-2xl bg-llm-blue-pale">
          <User className="h-10 w-10 text-llm-blue" />
        </div>
        <dl className="space-y-4">
          <div>
            <dt className="text-sm text-slate-500">Username</dt>
            <dd className="font-display text-lg font-semibold">{user.username}</dd>
          </div>
          <div className="flex items-center gap-2">
            <Mail className="h-4 w-4 text-slate-400" />
            <dd>{user.email}</dd>
          </div>
          <div>
            <dt className="text-sm text-slate-500">Account Status</dt>
            <dd className="capitalize">{user.status}</dd>
          </div>
          <div>
            <dt className="text-sm text-slate-500">Role</dt>
            <dd className="capitalize">{user.role}</dd>
          </div>
          <div>
            <dt className="text-sm text-slate-500">Member Since</dt>
            <dd>{new Date(user.createdAt).toLocaleDateString()}</dd>
          </div>
          <div className="flex items-center gap-2">
            <Crown className="h-4 w-4 text-amber-500" />
            <dd className="font-semibold">
              {user.premium ? "Premium Active" : "Free Tier"}
            </dd>
          </div>
        </dl>
      </motion.div>
    </div>
  );
}
