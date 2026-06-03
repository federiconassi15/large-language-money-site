"use client";

import { useAuth } from "@/components/providers/AuthProvider";
import { AI_MODEL_OPTIONS } from "@/lib/constants";
import { getSettings, saveSettings } from "@/lib/storage";
import { useEffect, useState } from "react";
import { SectionHeader } from "../ui/SectionHeader";

type Provider = keyof typeof AI_MODEL_OPTIONS;

const DEFAULT_PROVIDER: Provider = "groq";

function getSafeSettings() {
  const s = getSettings();

  const provider: Provider =
    s.aiProvider in AI_MODEL_OPTIONS
      ? (s.aiProvider as Provider)
      : DEFAULT_PROVIDER;

  const models = AI_MODEL_OPTIONS[provider];

  // 🔥 FIX: no "any", fully type-safe runtime check
  const model =
    typeof s.aiModel === "string" &&
    (models as readonly string[]).includes(s.aiModel)
      ? s.aiModel
      : models[0];

  return {
    ...s,
    aiProvider: provider,
    aiModel: model,
  };
}

export function SettingsPanel() {
  const { user } = useAuth();

  const [settings, setSettingsState] = useState(getSafeSettings);
  const [aiSaved, setAiSaved] = useState(false);

  useEffect(() => {
    setSettingsState(getSafeSettings());
  }, []);

  if (!user) return null;

  const handleSaveSettings = () => {
    saveSettings(settings);
    setAiSaved(true);
    setTimeout(() => setAiSaved(false), 2000);
  };

  const providerModels = AI_MODEL_OPTIONS[settings.aiProvider];

  return (
    <div className="space-y-6">
      <SectionHeader badge="AI" title="AI Settings" />

      <div className="flex gap-2">
        {(Object.keys(AI_MODEL_OPTIONS) as Provider[]).map((p) => (
          <button
            key={p}
            onClick={() =>
              setSettingsState((prev) => ({
                ...prev,
                aiProvider: p,
                aiModel: AI_MODEL_OPTIONS[p][0],
              }))
            }
            className={`px-3 py-2 rounded ${
              settings.aiProvider === p
                ? "bg-blue-600 text-white"
                : "bg-slate-200"
            }`}
          >
            {p}
          </button>
        ))}
      </div>

      <select
        value={settings.aiModel}
        onChange={(e) =>
          setSettingsState((p) => ({
            ...p,
            aiModel: e.target.value,
          }))
        }
        className="border p-2 rounded w-full"
      >
        {providerModels.map((m) => (
          <option key={m} value={m}>
            {m}
          </option>
        ))}
      </select>

      <button
        onClick={handleSaveSettings}
        className="bg-blue-600 text-white px-4 py-2 rounded"
      >
        Save
      </button>

      {aiSaved && <p className="text-green-600">Saved!</p>}
    </div>
  );
}