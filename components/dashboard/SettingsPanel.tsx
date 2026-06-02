"use client";

import { useAuth } from "@/components/providers/AuthProvider";
import { COFFEE_TIERS } from "@/lib/constants";
import {
  generateActivationCode,
  redeemActivationCode,
} from "@/lib/storage";
import { motion } from "framer-motion";
import { Coffee, Crown, Key } from "lucide-react";
import { useState } from "react";
import { useEffect } from "react";

export function SettingsPanel() {
  const { user, refreshUser } = useAuth();
  const [code, setCode] = useState("");
  const [msg, setMsg] = useState("");
  const [generated, setGenerated] = useState<string | null>(null);
  const [provider, setProvider] = useState<"groq" | "openrouter">("groq");
  const [apiKey, setApiKey] = useState("");
  const [aiMsg, setAiMsg] = useState("");

  useEffect(() => {
    try {
      const p = localStorage.getItem("llm_provider");
      const k = localStorage.getItem("llm_api_key");
      if (p === "openrouter") setProvider("openrouter");
      if (k) setApiKey(k);
    } catch {}
  }, []);

  const saveAiSettings = () => {
    try {
      localStorage.setItem("llm_provider", provider);
      localStorage.setItem("llm_api_key", apiKey);
      setAiMsg("Saved");
      setTimeout(() => setAiMsg(""), 2000);
    } catch (e) {
      setAiMsg("Unable to save");
    }
  };

  if (!user) return null;

  const buyCoffee = (tier: (typeof COFFEE_TIERS)[number]) => {
    const activation = generateActivationCode(tier.label, tier.amount, tier.prefix);
    setGenerated(activation.code);
    setMsg(`Thank you! Your activation code: ${activation.code}`);
  };

  const redeem = () => {
    const result = redeemActivationCode(code, user.id);
    setMsg(result.message);
    if (result.success) {
      setCode("");
      refreshUser();
    }
  };

  return (
    <div className="max-w-2xl space-y-8">
      <div>
        <h1 className="font-display text-3xl font-bold text-llm-ink">Settings</h1>
        <p className="text-slate-600">Premium & subscription</p>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-2xl border border-llm-blue-pale bg-white p-6 shadow-sm"
      >
        <div className="mb-4 flex items-center gap-2">
          <Key className="h-5 w-5 text-llm-blue" />
          <h2 className="font-display font-semibold">Redeem Activation Code</h2>
        </div>
        <p className="mb-4 text-sm text-slate-600">
          Try demo code: <code className="rounded bg-llm-blue-pale px-2 py-0.5">LLM-DEMO-PREMIUM</code>
        </p>
        <div className="flex gap-2">
          <input
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder="Enter code"
            className="flex-1 rounded-xl border border-slate-200 px-4 py-2.5 font-mono text-sm uppercase outline-none focus:border-llm-blue"
          />
          <button
            type="button"
            onClick={redeem}
            className="rounded-xl bg-llm-blue px-5 py-2.5 font-semibold text-white hover:bg-blue-600"
          >
            Redeem
          </button>
        </div>
        {msg && (
          <p className={`mt-3 text-sm ${msg.includes("success") ? "text-emerald-600" : "text-slate-600"}`}>
            {msg}
          </p>
        )}
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-2xl border border-llm-blue-pale bg-white p-6 shadow-sm"
      >
        <div className="mb-4 flex items-center gap-2">
          <Key className="h-5 w-5 text-llm-blue" />
          <h2 className="font-display font-semibold">AI Provider Settings</h2>
        </div>
        <p className="mb-4 text-sm text-slate-600">Choose Groq or OpenRouter and save your API key (stored in localStorage).</p>
        <div className="flex gap-2">
          <label className="flex items-center gap-2">
            <input type="radio" name="prov" checked={provider === "groq"} onChange={() => setProvider("groq")} />
            <span className="ml-2">Groq</span>
          </label>
          <label className="flex items-center gap-2">
            <input type="radio" name="prov" checked={provider === "openrouter"} onChange={() => setProvider("openrouter")} />
            <span className="ml-2">OpenRouter</span>
          </label>
        </div>
        <div className="mt-4">
          <label className="mb-1 block text-sm font-medium">API Key</label>
          <input
            value={apiKey}
            onChange={(e) => setApiKey(e.target.value)}
            placeholder="Paste your API key here"
            className="w-full rounded-xl border border-slate-200 px-4 py-2.5 outline-none focus:border-llm-blue"
          />
          <div className="mt-3 flex items-center justify-between">
            <p className="text-sm text-slate-500">Stored in localStorage under llm_api_key</p>
            <div className="flex items-center gap-2">
              {aiMsg && <span className="text-sm text-emerald-600">{aiMsg}</span>}
              <button onClick={saveAiSettings} className="rounded-xl bg-llm-blue px-4 py-2 text-white">Save</button>
            </div>
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-2xl border border-llm-blue-pale bg-gradient-to-br from-llm-blue-pale/50 to-white p-6"
      >
        <div className="mb-4 flex items-center gap-2">
          <Coffee className="h-5 w-5 text-amber-700" />
          <h2 className="font-display font-semibold">Buy Us a Coffee</h2>
        </div>
        <p className="mb-4 text-sm text-slate-600">
          Simulated payment — generates a unique premium activation code instantly.
        </p>
        <div className="grid gap-3 sm:grid-cols-3">
          {COFFEE_TIERS.map((tier) => (
            <button
              key={tier.amount}
              type="button"
              onClick={() => buyCoffee(tier)}
              className="rounded-xl border-2 border-white bg-white p-4 text-center shadow-sm hover:border-llm-blue"
            >
              <p className="font-display text-xl font-bold">${tier.amount}</p>
              <p className="text-sm text-llm-blue">{tier.label}</p>
            </button>
          ))}
        </div>
        {generated && (
          <div className="mt-4 rounded-xl bg-llm-blue p-4 text-center text-white">
            <p className="text-sm opacity-80">Your code</p>
            <p className="font-mono text-lg font-bold">{generated}</p>
          </div>
        )}
      </motion.div>

      {user.premium && (
        <div className="flex items-center gap-3 rounded-2xl border border-llm-blue bg-llm-blue-pale p-4">
          <Crown className="h-6 w-6 text-llm-blue" />
          <p className="font-semibold text-llm-ink">Premium benefits active</p>
        </div>
      )}
    </div>
  );
}
