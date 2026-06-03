"use client";

import { useAuth } from "@/components/providers/AuthProvider";
import { useStockQuotes } from "@/hooks/useStockQuotes";
import {
  executeTrade,
  holdingPnL,
  portfolioValue,
  totalEquity,
} from "@/lib/portfolio";
import { getSettings } from "@/lib/storage";
import { Loader2 } from "lucide-react";
import { useMemo, useState } from "react";

type TradeSide = "BUY" | "SELL";

export function TradePanel() {
  const { user, updateCurrentUser } = useAuth();
  const settings = getSettings();

  const [symbol, setSymbol] = useState("AAPL");
  const [shares, setShares] = useState("1");
  const [side, setSide] = useState<TradeSide>("BUY");
  const [msg, setMsg] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  const allSymbols = useMemo(() => {
    if (!user) return [];
    const set = new Set([
      ...user.watchlist,
      ...user.portfolio.map((h) => h.symbol),
      symbol.toUpperCase(),
    ]);
    return [...set];
  }, [user, symbol]);

  const { quotes, loading, refetch } = useStockQuotes(allSymbols, 15000);

  if (!user) return null;

  const quote = quotes[symbol.toUpperCase()];
  const marketOpen = settings.marketOpen;

  const handleTrade = () => {
    setMsg(null);

    if (!marketOpen) {
      setMsg({ type: "err", text: "Market is closed (admin setting)" });
      return;
    }

    const sym = symbol.toUpperCase();
    const price = quote?.price;

    if (!price) {
      setMsg({ type: "err", text: "Wait for live price to load" });
      return;
    }

    const numShares = parseFloat(shares);

    if (!Number.isFinite(numShares) || numShares <= 0) {
      setMsg({ type: "err", text: "Enter valid share amount" });
      return;
    }

    const result = executeTrade(user, sym, side, numShares, price);

    if (result.error) {
      setMsg({ type: "err", text: result.error });
      return;
    }

    updateCurrentUser(result.user);

    try {
      const last = result.user.orders[0];
      if (last) {
        localStorage.setItem(
          `llm_last_trade_${result.user.id}`,
          JSON.stringify(last)
        );
      }
    } catch {}

    setMsg({
      type: "ok",
      text: `${side === "BUY" ? "Bought" : "Sold"} ${numShares} ${sym} @ $${price.toFixed(2)}`,
    });

    refetch();
  };

  const equity = totalEquity(user, quotes);
  const pv = portfolioValue(user, quotes);

  return (
    <div>
      <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-display text-3xl font-bold text-llm-ink">
            Paper Trading
          </h1>
          <p className="text-slate-600">
            Live Yahoo Finance prices · Updates every 15s
          </p>
        </div>

        <div className="text-right">
          <p className="text-sm text-slate-500">Total Equity</p>
          <p className="font-display text-2xl font-bold text-llm-ink">
            {loading
              ? "…"
              : `$${equity.toLocaleString(undefined, {
                  maximumFractionDigits: 2,
                })}`}
          </p>
          <p className="text-xs text-slate-500">
            Cash ${user.cash.toFixed(2)} · Holdings ${pv.toFixed(2)}
          </p>
        </div>
      </div>

      <div className="rounded-2xl border bg-white p-6 shadow-sm">
        <h2 className="mb-4 font-semibold">Place Order</h2>

        <div className="flex gap-2 mb-4">
          {(["BUY", "SELL"] as const).map((s) => (
            <button
              key={s}
              onClick={() => setSide(s)}
              className={`flex-1 rounded-xl py-2 font-semibold ${
                side === s
                  ? s === "BUY"
                    ? "bg-emerald-500 text-white"
                    : "bg-red-500 text-white"
                  : "bg-slate-100"
              }`}
            >
              {s}
            </button>
          ))}
        </div>

        <input
          value={symbol}
          onChange={(e) => setSymbol(e.target.value.toUpperCase())}
          className="w-full mb-2 rounded-xl border px-3 py-2 uppercase"
        />

        <input
          type="number"
          value={shares}
          onChange={(e) => setShares(e.target.value)}
          className="w-full mb-2 rounded-xl border px-3 py-2"
        />

        {msg && (
          <p
            className={
              msg.type === "ok" ? "text-green-600" : "text-red-500"
            }
          >
            {msg.text}
          </p>
        )}

        <button
          onClick={handleTrade}
          disabled={loading || !quote}
          className="mt-3 w-full rounded-xl bg-blue-600 py-2 text-white"
        >
          {loading ? (
            <Loader2 className="mx-auto h-5 w-5 animate-spin" />
          ) : (
            `Confirm ${side}`
          )}
        </button>
      </div>

      <div className="mt-6 text-sm text-slate-500">
        Sidebar removed intentionally (clean build mode)
      </div>
    </div>
  );
}