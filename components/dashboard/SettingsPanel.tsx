"use client";

import { useAuth } from "@/components/providers/AuthProvider";
import { AI_MODEL_OPTIONS, COFFEE_TIERS, STORAGE_KEYS } from "@/lib/constants";
import {
  generateActivationCode,
  getActivationCodes,
  getChatHistory,
  getSettings,
  getUserConversations,
  getUsers,
  redeemActivationCode,
  saveChatHistory,
  saveSettings,
  saveUserConversations,
  saveUsers,
} from "@/lib/storage";
import { PREMIUM_CONFIG } from "@/lib/premium";
import { motion } from "framer-motion";
import {
  Coffee,
  Crown,
  Key,
  DownloadCloud,
  UploadCloud,
  Trash2,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { SectionHeader } from "../ui/SectionHeader";

const DEFAULT_PROVIDER: "groq" | "openrouter" = "groq";

function getSafeSettings() {
  const s = getSettings();
  const provider =
    s?.aiProvider in AI_MODEL_OPTIONS
      ? (s.aiProvider as "groq" | "openrouter")
      : DEFAULT_PROVIDER;
  const models = AI_MODEL_OPTIONS[provider];
  const model = models.includes(s?.aiModel) ? s.aiModel : models[0];
  return {
    ...s,
    aiProvider: provider,
    aiModel: model,
    customInstructions: {
      aboutYou: "",
      responseStyle: "",
      ...s?.customInstructions,
    },
  };
}

export function SettingsPanel() {
  const { user, refreshUser } = useAuth();
  const [code, setCode] = useState("");
  const [msg, setMsg] = useState("");
  const [generated, setGenerated] = useState<string | null>(null);
  const [settings, setSettingsState] = useState(getSafeSettings);
  const [aiSaved, setAiSaved] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    setSettingsState(getSafeSettings());
  }, []);

  if (!user) return null;

  const handleSaveSettings = () => {
    saveSettings(settings);
    setAiSaved(true);
    setTimeout(() => setAiSaved(false), 2000);
  };

  const handleProviderChange = (provider: "groq" | "openrouter") => {
    const options = AI_MODEL_OPTIONS[provider];
    setSettingsState((prev) => ({
      ...prev,
      aiProvider: provider,
      aiModel: options[0],
    }));
  };

  const handleModelChange = (model: string) => {
    setSettingsState((prev) => ({ ...prev, aiModel: model }));
  };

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

  const exportData = () => {
    const conversations = getUserConversations(user.id);
    const chat = conversations.reduce((acc, conv) => {
      acc[conv.id] = getChatHistory(user.id, conv.id);
      return acc;
    }, {} as Record<string, unknown>);
    const payload = {
      settings: getSettings(),
      users: getUsers(),
      codes: getActivationCodes(),
      conversations,
      chat,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "llm-data-export.json";
    link.click();
    URL.revokeObjectURL(url);
  };

  const importData = async (file: File) => {
    try {
      const text = await file.text();
      const imported = JSON.parse(text);
      if (imported.settings) saveSettings(imported.settings);
      if (Array.isArray(imported.users)) saveUsers(imported.users);
      if (Array.isArray(imported.codes)) {
        localStorage.setItem(STORAGE_KEYS.codes, JSON.stringify(imported.codes));
      }
      if (Array.isArray(imported.conversations)) {
        saveUserConversations(user.id, imported.conversations);
      }
      if (imported.chat && typeof imported.chat === "object") {
        Object.entries(imported.chat).forEach(([convId, messages]) => {
          if (Array.isArray(messages)) {
            saveChatHistory(user.id, convId, messages as any);
          }
        });
      }
      setMsg("Data imported successfully.");
      refreshUser();
    } catch {
      setMsg("Import failed. Please provide a valid JSON file.");
    }
  };

  const handleImportClick = () => {
    fileInputRef.current?.click();
  };

  const resetData = () => {
    if (!confirm("Reset all local application data? This will clear saved settings and history.")) {
      return;
    }
    [
      STORAGE_KEYS.users,
      STORAGE_KEYS.session,
      STORAGE_KEYS.codes,
      STORAGE_KEYS.settings,
      STORAGE_KEYS.conversations,
      STORAGE_KEYS.chat,
    ].forEach((key) => localStorage.removeItem(key));
    window.location.reload();
  };

  return (
    <div className="space-y-10">
      <div>
        <h1 className="font-display text-3xl font-bold text-gray-900">Settings</h1>
        <p className="text-gray-600">Manage AI provider settings, premium access, appearance, and data persistence.</p>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
      >
        <SectionHeader badge="Premium" title="Premium Settings" />

        <div className="mb-4 rounded-2xl border border-slate-100 bg-slate-50 p-4 text-sm text-slate-700">
          <p>Premium is configured in <code className="rounded bg-slate-200 px-2 py-0.5">lib/premium.ts</code>.</p>
          <p className="mt-2">Demo codes are reusable and not limited by hardwired chat tiers.</p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-sm font-medium text-slate-700">Redeem Activation Code</label>
            <div className="mt-2 flex gap-2">
              <input
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder="Enter code"
                className="flex-1 rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-blue-500"
              />
              <button
                type="button"
                onClick={redeem}
                className="rounded-2xl bg-blue-600 px-4 py-3 text-sm font-semibold text-white hover:bg-blue-700"
              >
                Redeem
              </button>
            </div>
            <p className="mt-2 text-sm text-slate-500">Try <code className="rounded bg-slate-200 px-2 py-0.5">LLM-DEMO-PREMIUM</code> for reusable demo access.</p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
            <p className="text-sm font-medium text-slate-700">Premium Feature Flags</p>
            <ul className="mt-3 space-y-2 text-sm text-slate-600">
              {Object.entries(PREMIUM_CONFIG.featureFlags).map(([flag, value]) => (
                <li key={flag} className="flex items-center justify-between">
                  <span>{flag}</span>
                  <span className="rounded-full bg-slate-200 px-2 py-1 text-xs font-semibold uppercase tracking-wide text-slate-700">
                    {value ? "Enabled" : "Disabled"}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {msg && <p className="mt-4 text-sm text-slate-700">{msg}</p>}
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
      >
        <SectionHeader badge="AI" title="AI Provider & Model Settings" />

        <div className="grid gap-6 lg:grid-cols-2">
          <div>
            <p className="text-sm font-medium text-slate-700">AI Provider</p>
            <div className="mt-3 flex gap-3">
              {(["groq", "openrouter"] as const).map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => handleProviderChange(option)}
                  className={`rounded-2xl px-4 py-3 text-sm font-semibold transition ${
                    settings.aiProvider === option
                      ? "bg-blue-600 text-white"
                      : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                  }`}
                >
                  {option === "groq" ? "Groq" : "OpenRouter"}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700">Model</label>
            <select
              value={settings.aiModel}
              onChange={(e) => handleModelChange(e.target.value)}
              className="mt-3 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-blue-500"
            >
              {(AI_MODEL_OPTIONS[settings.aiProvider] ?? []).map((model) => (
                <option key={model} value={model}>
                  {model}
                </option>
              ))}
            </select>
          </div>

          <div className="lg:col-span-2">
            <label className="block text-sm font-medium text-slate-700">API Key</label>
            <input
              type="password"
              value={
                settings.aiProvider === "openrouter"
                  ? settings.openRouterApiKey
                  : settings.groqApiKey
              }
              onChange={(e) =>
                setSettingsState((prev) => ({
                  ...prev,
                  [
                    prev.aiProvider === "openrouter"
                      ? "openRouterApiKey"
                      : "groqApiKey"
                  ]: e.target.value,
                }))
              }
              placeholder="Paste your API key"
              className="mt-3 w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-blue-500"
            />
            <p className="mt-2 text-sm text-slate-500">
              The selected provider key is saved in settings and used for all AI requests.
            </p>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={handleSaveSettings}
            className="rounded-2xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700"
          >
            Save AI Settings
          </button>
          {aiSaved && <span className="text-sm text-emerald-600">Saved!</span>}
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
      >
        <SectionHeader badge="AI" title="Custom Instructions" />
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700">What should the AI know about you?</label>
            <textarea
              value={settings.customInstructions.aboutYou}
              onChange={(e) =>
                setSettingsState((prev) => ({
                  ...prev,
                  customInstructions: {
                    ...prev.customInstructions,
                    aboutYou: e.target.value,
                  },
                }))
              }
              rows={4}
              className="mt-3 w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-blue-500"
              placeholder="Tell the AI your goals, experience, and preferences."
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700">How should the AI respond?</label>
            <textarea
              value={settings.customInstructions.responseStyle}
              onChange={(e) =>
                setSettingsState((prev) => ({
                  ...prev,
                  customInstructions: {
                    ...prev.customInstructions,
                    responseStyle: e.target.value,
                  },
                }))
              }
              rows={4}
              className="mt-3 w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-blue-500"
              placeholder="Example: Keep answers clear, professional, and include actionable next steps."
            />
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
      >
        <SectionHeader badge="Appearance" title="Appearance Settings" />
        <div className="flex flex-wrap gap-3">
          {(["system", "light", "dark"] as const).map((mode) => (
            <button
              key={mode}
              type="button"
              onClick={() => setSettingsState((prev) => ({ ...prev, appearanceMode: mode }))}
              className={`rounded-2xl px-4 py-3 text-sm font-semibold transition ${
                settings.appearanceMode === mode
                  ? "bg-blue-600 text-white"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }`}
            >
              {mode.charAt(0).toUpperCase() + mode.slice(1)}
            </button>
          ))}
        </div>
        <p className="mt-3 text-sm text-slate-500">Appearance selection is saved locally and applied on next page load.</p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
      >
        <SectionHeader badge="Data" title="Data Management" />
        <div className="grid gap-4 sm:grid-cols-2">
          <button
            type="button"
            onClick={exportData}
            className="inline-flex items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-slate-100 px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-200"
          >
            <DownloadCloud className="h-4 w-4" />
            Export Data
          </button>
          <button
            type="button"
            onClick={handleImportClick}
            className="inline-flex items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-slate-100 px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-200"
          >
            <UploadCloud className="h-4 w-4" />
            Import Data
          </button>
          <button
            type="button"
            onClick={resetData}
            className="inline-flex items-center justify-center gap-2 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-700 hover:bg-red-100"
          >
            <Trash2 className="h-4 w-4" />
            Reset App Data
          </button>
        </div>
        <input
          ref={fileInputRef}
          type="file"
          accept="application/json"
          className="hidden"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) importData(file);
          }}
        />
      </motion.div>
    </div>
  );
}
