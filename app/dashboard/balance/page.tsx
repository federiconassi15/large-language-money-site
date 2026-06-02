"use client";

import { useState } from "react";
import { useAuth } from "@/components/providers/AuthProvider";
import { motion, AnimatePresence } from "framer-motion";
import { CurrencyDollar } from "lucide-react";

export default function BalancePage() {
  const { user, updateCurrentUser } = useAuth();
  const [open, setOpen] = useState(false);
  const [custom, setCustom] = useState(1000);
  const [adding, setAdding] = useState(false);
  const presets = [1000, 5000, 10000, 25000];

  if (!user) return null;

  const handleAdd = (amount: number) => {
    setAdding(true);
    try {
      const updated = { ...user, cash: Number((user.cash + amount).toFixed(2)) };
      updateCurrentUser(updated);
    } finally {
      setAdding(false);
      setOpen(false);
    }
  };

  return (
    <div className="p-6">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="font-display text-3xl font-bold text-llm-ink">Balance</h1>
          <p className="text-slate-600">Manage your virtual account balance</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="text-right">
            <p className="text-sm text-slate-500">Current Balance</p>
            <motion.p
              key={user.cash}
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ type: "spring", stiffness: 120 }}
              className="font-display text-3xl font-bold text-llm-ink"
            >
              ${user.cash.toLocaleString(undefined, { maximumFractionDigits: 2 })}
            </motion.p>
          </div>
          <button
            onClick={() => setOpen(true)}
            className="rounded-xl bg-llm-blue px-4 py-3 font-semibold text-white hover:bg-blue-600"
          >
            Add Money
          </button>
        </div>
      </div>

      <div className="rounded-2xl border border-llm-blue-pale bg-white p-6 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="rounded-lg bg-llm-blue-pale p-3">
            <CurrencyDollar className="h-6 w-6 text-llm-blue" />
          </div>
          <div>
            <p className="font-medium">Virtual Cash</p>
            <p className="text-sm text-slate-600">Use this cash to paper trade and learn.</p>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
          >
            <div className="absolute inset-0 bg-black/40" onClick={() => setOpen(false)} />
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 20, opacity: 0 }}
              transition={{ type: "spring", stiffness: 140 }}
              className="relative w-full max-w-md rounded-2xl bg-white p-6 shadow-lg"
            >
              <h2 className="font-display text-xl font-bold text-llm-ink">Add Virtual Money</h2>
              <p className="mt-2 text-sm text-slate-600">Choose an amount or enter a custom value.</p>

              <div className="mt-4 grid gap-3 grid-cols-2">
                {presets.map((p) => (
                  <button
                    key={p}
                    onClick={() => setCustom(p)}
                    className={`rounded-xl border px-3 py-2 text-sm font-semibold ${custom === p ? "bg-llm-blue text-white" : "bg-llm-surface text-slate-700"}`}
                  >
                    ${p.toLocaleString()}
                  </button>
                ))}
              </div>

              <div className="mt-4">
                <label className="mb-1 block text-sm font-medium">Custom amount</label>
                <input
                  type="number"
                  min="1"
                  value={custom}
                  onChange={(e) => setCustom(Number(e.target.value))}
                  className="w-full rounded-xl border border-slate-200 px-4 py-2.5 outline-none focus:border-llm-blue"
                />
              </div>

              <div className="mt-6 flex items-center justify-end gap-3">
                <button onClick={() => setOpen(false)} className="rounded-xl px-4 py-2 text-sm font-medium text-slate-600 hover:bg-llm-surface">Cancel</button>
                <button
                  onClick={() => handleAdd(custom)}
                  className="rounded-xl bg-llm-blue px-4 py-2 font-semibold text-white hover:bg-blue-600"
                >
                  {adding ? "Adding…" : `Add $${custom.toLocaleString()}`}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
