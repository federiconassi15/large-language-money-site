"use client";

import { useAuth } from "@/components/providers/AuthProvider";
import {
  getChatHistory,
  getSettings,
  saveChatHistory,
} from "@/lib/storage";
import type { ChatMessage } from "@/lib/types";
import { motion } from "framer-motion";
import { Bot, Loader2, Send, User } from "lucide-react";
import { useEffect, useRef, useState } from "react";

export function AdvisorChat() {
  const { user } = useAuth();
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  const settings = getSettings();

  const [llmKey, setLlmKey] = useState<string | null>(null);
  const [llmProvider, setLlmProvider] = useState<string | null>(null);

  useEffect(() => {
    try {
      setLlmKey(localStorage.getItem("llm_api_key"));
      setLlmProvider(localStorage.getItem("llm_provider"));
    } catch {}
  }, []);

  useEffect(() => {
    if (user) setMessages(getChatHistory(user.id, "advisor"));
  }, [user]);

  const [analyzePending, setAnalyzePending] = useState<{
    symbol: string;
    side: string;
    shares: number;
    price: number;
  } | null>(null);

  useEffect(() => {
    if (!user) return;
    try {
      const raw = localStorage.getItem(`llm_analyze_trade_${user.id}`);
      if (raw) {
        setAnalyzePending(JSON.parse(raw));
      }
    } catch {}
  }, [user]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const send = async (systemNote?: string) => {
    if (!user || loading) return;
    if (!input.trim() && !systemNote) return;

    if (!llmKey) {
      alert(
        "No AI API key configured. Set your key in Settings → AI Provider Settings."
      );
      return;
    }

    const freeLimit = user.premium ? 999 : 5;
    const userMsgs = messages.filter((m) => m.role === "user").length;

    if (userMsgs >= freeLimit) {
      alert("Free tier limit reached. Upgrade to Premium for unlimited AI chats.");
      return;
    }

    const hasUserInput = input.trim().length > 0;

    const userMsg: ChatMessage | undefined = hasUserInput
      ? {
          id: `m-${Date.now()}`,
          role: "user",
          content: input.trim(),
          timestamp: new Date().toISOString(),
        }
      : undefined;

    const next = userMsg ? [...messages, userMsg] : [...messages];

    if (userMsg) setMessages(next);
    if (hasUserInput) setInput("");

    setLoading(true);

    try {
      const clientSettings: {
        aiModel: string;
        groqApiKey?: string | null;
        openRouterApiKey?: string | null;
      } = { aiModel: settings.aiModel };

      if (llmProvider === "openrouter") {
        clientSettings.openRouterApiKey = llmKey;
      } else {
        clientSettings.groqApiKey = llmKey;
      }

      const messagesToSend: { role: string; content: string }[] = [];

      if (systemNote) {
        messagesToSend.push({
          role: "system",
          content: systemNote,
        });
      }

      messagesToSend.push(
        ...next.map((m) => ({
          role: m.role as "user" | "assistant",
          content: m.content,
        }))
      );

      const res = await fetch("/api/ai/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: messagesToSend,
          settings: clientSettings,
        }),
      });

      const data = await res.json();

      const assistant: ChatMessage = {
        id: `m-${Date.now()}-a`,
        role: "assistant",
        content:
          data.content || data.error || "Sorry, I could not respond.",
        timestamp: new Date().toISOString(),
      };

      const full = [...next, assistant];
      setMessages(full);
      saveChatHistory(user.id, "advisor", full);
    } catch {
      setMessages([
        ...next,
        {
          id: `m-err`,
          role: "assistant",
          content: "Connection error. Please try again.",
          timestamp: new Date().toISOString(),
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  if (!user) return null;

  return (
    <div className="flex h-[calc(100vh-8rem)] flex-col">
      <div className="mb-4">
        <h1 className="font-display text-3xl font-bold text-llm-ink">
          AI Money Advisor
        </h1>

        <p className="text-slate-600">
          Groq / OpenRouter powered ·{" "}
          {user.premium ? "Unlimited" : "5 free messages"}
        </p>

        {!llmKey && (
          <p className="mt-2 rounded-md bg-amber-50 p-3 text-sm text-amber-900">
            No AI API key configured. Go to Dashboard → Settings → AI Provider
            Settings to add your key for live responses.
          </p>
        )}

        {analyzePending && llmKey && (
          <div className="mt-3 rounded-md border border-llm-blue-pale bg-llm-blue-pale p-3">
            <p className="text-sm text-llm-blue font-medium">
              Analyze recent trade
            </p>

            <p className="text-sm text-slate-700">
              {analyzePending.symbol} ·{" "}
              {analyzePending.side.toUpperCase()} {analyzePending.shares} @ $
              {analyzePending.price.toFixed(2)}
            </p>

            <div className="mt-2">
              <button
                onClick={() => {
                  try {
                    const recent = (user.orders || [])
                      .slice(0, 10)
                      .map(
                        (o) =>
                          `${o.side.toUpperCase()} ${o.shares} ${
                            o.symbol
                          } @ $${o.price.toFixed(2)} on ${new Date(
                            o.timestamp
                          ).toLocaleString()}`
                      )
                      .join("\n");

                    const sys = `Account balance: $${user.cash.toFixed(
                      2
                    )}\nRecent trades:\n${recent}\n\nPlease analyze the following trade and explain if it was a good or bad trade and why:\n${analyzePending.side.toUpperCase()} ${
                      analyzePending.shares
                    } ${analyzePending.symbol} @ $${analyzePending.price.toFixed(
                      2
                    )}`;

                    send(sys);

                    localStorage.removeItem(
                      `llm_analyze_trade_${user.id}`
                    );
                    setAnalyzePending(null);
                  } catch {}
                }}
                className="mt-2 rounded-xl bg-llm-blue px-4 py-2 text-white"
              >
                Analyze this trade
              </button>
            </div>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col overflow-hidden rounded-2xl border border-llm-blue-pale bg-white shadow-sm">
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.length === 0 && (
            <div className="flex flex-col items-center justify-center py-12 text-center text-slate-500">
              <Bot className="mb-3 h-12 w-12 text-llm-blue" />
              <p>Ask about budgeting, investing, goals, or paper trading!</p>
            </div>
          )}

          {messages.map((m) => (
            <motion.div
              key={m.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex gap-3 ${
                m.role === "user" ? "justify-end" : ""
              }`}
            >
              {m.role === "assistant" && (
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-llm-blue-pale">
                  <Bot className="h-4 w-4 text-llm-blue" />
                </div>
              )}

              <div
                className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                  m.role === "user"
                    ? "bg-llm-blue text-white"
                    : "bg-llm-surface text-slate-700"
                }`}
              >
                {m.content}
              </div>

              {m.role === "user" && (
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-200">
                  <User className="h-4 w-4 text-slate-600" />
                </div>
              )}
            </motion.div>
          ))}

          {loading && (
            <Loader2 className="h-5 w-5 animate-spin text-llm-blue" />
          )}

          <div ref={bottomRef} />
        </div>

        <div className="border-t border-llm-blue-pale p-4">
          <div className="flex gap-2">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) =>
                e.key === "Enter" && !e.shiftKey && send()
              }
              placeholder="Ask your financial question..."
              className="flex-1 rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-llm-blue"
            />

            <button
              type="button"
              onClick={() => send()}
              disabled={loading}
              className="rounded-xl bg-llm-blue px-4 text-white hover:bg-blue-600 disabled:opacity-50"
            >
              <Send className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}