"use client";

import { useAuth } from "@/components/providers/AuthProvider";
import { DEFAULT_SETTINGS } from "@/lib/constants";
import {
  deleteUser,
  getActivationCodes,
  getSettings,
  getUsers,
  saveActivationCodes,
  saveSettings,
  saveUsers,
} from "@/lib/storage";
import type { ActivationCode, User, UserStatus } from "@/lib/types";
import { motion } from "framer-motion";
import { Shield, Trash2, Users } from "lucide-react";
import { useEffect, useState } from "react";

export function AdminPanel() {
  const { user: currentUser } = useAuth();
  const [users, setUsers] = useState<User[]>([]);
  const [codes, setCodes] = useState<ActivationCode[]>([]);
  const [settings, setSettingsState] = useState(getSettings());
  const [tab, setTab] = useState<"users" | "codes" | "system">("users");
  const [editing, setEditing] = useState<User | null>(null);

  const load = () => {
    setUsers(getUsers());
    setCodes(getActivationCodes());
    setSettingsState(getSettings());
  };

  useEffect(() => {
    load();
  }, []);

  const updateUserField = (id: string, patch: Partial<User>) => {
    const list = getUsers().map((u) => (u.id === id ? { ...u, ...patch } : u));
    saveUsers(list);
    load();
    if (editing?.id === id) setEditing({ ...editing, ...patch });
  };

  const removeUser = (id: string) => {
    if (id === currentUser?.id) {
      alert("Cannot delete your own admin account");
      return;
    }
    if (!confirm("Delete this user permanently?")) return;
    deleteUser(id);
    load();
  };

  const revokeCode = (code: string) => {
    const list = getActivationCodes().map((c) =>
      c.code === code ? { ...c, revoked: true } : c
    );
    saveActivationCodes(list);
    load();
  };

  const saveSystem = () => {
    saveSettings(settings);
    alert("System settings saved");
  };

  return (
    <div>
      <div className="mb-8 flex items-center gap-3">
        <Shield className="h-8 w-8 text-amber-600" />
        <div>
          <h1 className="font-display text-3xl font-bold text-llm-ink">
            Admin Dashboard
          </h1>
          <p className="text-slate-600">Manage users, codes, and system settings</p>
        </div>
      </div>

      <div className="mb-6 flex gap-2">
        {(["users", "codes", "system"] as const).map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setTab(t)}
            className={`rounded-xl px-4 py-2 text-sm font-semibold capitalize ${
              tab === t ? "bg-llm-blue text-white" : "bg-white text-slate-600 border"
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {tab === "users" && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="overflow-x-auto rounded-2xl border border-llm-blue-pale bg-white shadow-sm"
        >
          <table className="w-full text-left text-sm">
            <thead className="border-b bg-llm-surface">
              <tr>
                <th className="px-4 py-3">User</th>
                <th className="px-4 py-3">Role</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Cash</th>
                <th className="px-4 py-3">Premium</th>
                <th className="px-4 py-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u.id} className="border-b border-slate-100">
                  <td className="px-4 py-3 font-medium">{u.username}</td>
                  <td className="px-4 py-3">{u.role}</td>
                  <td className="px-4 py-3">
                    <select
                      value={u.status}
                      onChange={(e) =>
                        updateUserField(u.id, {
                          status: e.target.value as UserStatus,
                        })
                      }
                      className="rounded border px-2 py-1"
                    >
                      <option value="active">active</option>
                      <option value="suspended">suspended</option>
                      <option value="revoked">revoked</option>
                    </select>
                  </td>
                  <td className="px-4 py-3">
                    <input
                      type="number"
                      value={u.cash}
                      onChange={(e) =>
                        updateUserField(u.id, {
                          cash: parseFloat(e.target.value) || 0,
                        })
                      }
                      className="w-24 rounded border px-2 py-1"
                    />
                  </td>
                  <td className="px-4 py-3">
                    <input
                      type="checkbox"
                      checked={u.premium}
                      onChange={(e) =>
                        updateUserField(u.id, { premium: e.target.checked })
                      }
                    />
                  </td>
                  <td className="px-4 py-3">
                    <button
                      type="button"
                      onClick={() => setEditing(u)}
                      className="mr-2 text-llm-blue hover:underline"
                    >
                      Edit
                    </button>
                    {u.role !== "admin" && (
                      <button
                        type="button"
                        onClick={() => removeUser(u.id)}
                        className="text-red-500"
                      >
                        <Trash2 className="inline h-4 w-4" />
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {editing && (
            <div className="border-t p-4">
              <p className="mb-2 font-semibold">Edit portfolio for {editing.username}</p>
              <p className="text-xs text-slate-500">
                Holdings: {editing.portfolio.map((h) => `${h.symbol}×${h.shares}`).join(", ") || "none"}
              </p>
              <button
                type="button"
                onClick={() => {
                  updateUserField(editing.id, { portfolio: [], orders: [] });
                  setEditing(null);
                }}
                className="mt-2 text-sm text-amber-600 hover:underline"
              >
                Reset portfolio & orders
              </button>
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="ml-4 text-sm text-slate-500"
              >
                Close
              </button>
            </div>
          )}
          <p className="flex items-center gap-2 p-4 text-xs text-slate-500">
            <Users className="h-4 w-4" /> {users.length} total users
          </p>
        </motion.div>
      )}

      {tab === "codes" && (
        <div className="rounded-2xl border bg-white p-4 shadow-sm">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b">
                <th className="py-2 text-left">Code</th>
                <th className="py-2 text-left">Tier</th>
                <th className="py-2 text-left">Used</th>
                <th className="py-2 text-left">Actions</th>
              </tr>
            </thead>
            <tbody>
              {codes.map((c) => (
                <tr key={c.code} className="border-b border-slate-50">
                  <td className="py-2 font-mono">{c.code}</td>
                  <td className="py-2">{c.tier}</td>
                  <td className="py-2">
                    {c.revoked ? "Revoked" : c.used ? `Yes (${c.usedBy})` : "No"}
                  </td>
                  <td className="py-2">
                    {!c.revoked && !c.used && (
                      <button
                        type="button"
                        onClick={() => revokeCode(c.code)}
                        className="text-red-500 hover:underline"
                      >
                        Revoke
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === "system" && (
        <div className="max-w-lg space-y-4 rounded-2xl border bg-white p-6 shadow-sm">
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={settings.marketOpen}
              onChange={(e) =>
                setSettingsState({ ...settings, marketOpen: e.target.checked })
              }
            />
            Market Open (allow trading)
          </label>
          <div>
            <label className="mb-1 block text-sm font-medium">Featured Courses (comma-separated IDs)</label>
            <input
              value={settings.featuredCourses.join(", ")}
              onChange={(e) =>
                setSettingsState({
                  ...settings,
                  featuredCourses: e.target.value.split(",").map((s) => s.trim()),
                })
              }
              className="w-full rounded-xl border px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium">Groq API Key (client demo)</label>
            <input
              type="password"
              value={settings.groqApiKey}
              onChange={(e) =>
                setSettingsState({ ...settings, groqApiKey: e.target.value })
              }
              className="w-full rounded-xl border px-3 py-2 text-sm"
              placeholder="gsk_..."
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium">OpenRouter API Key</label>
            <input
              type="password"
              value={settings.openRouterApiKey}
              onChange={(e) =>
                setSettingsState({ ...settings, openRouterApiKey: e.target.value })
              }
              className="w-full rounded-xl border px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium">AI Model</label>
            <input
              value={settings.aiModel}
              onChange={(e) =>
                setSettingsState({ ...settings, aiModel: e.target.value })
              }
              className="w-full rounded-xl border px-3 py-2 text-sm"
            />
          </div>
          <button
            type="button"
            onClick={saveSystem}
            className="rounded-xl bg-llm-blue px-5 py-2.5 font-semibold text-white"
          >
            Save Settings
          </button>
          <button
            type="button"
            onClick={() => setSettingsState(DEFAULT_SETTINGS)}
            className="ml-2 text-sm text-slate-500 hover:underline"
          >
            Reset defaults
          </button>
        </div>
      )}
    </div>
  );
}
