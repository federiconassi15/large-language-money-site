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
import { Loader2, Plus, Search, Trash2 } from "lucide-react";
import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";

export function TradePanel() {
  const { user, updateCurrentUser } = useAuth();
  const settings = getSettings();
  const router = useRouter();
  const [symbol, setSymbol] = useState("AAPL");
  const [shares, setShares] = useState("1");
  const [side, setSide] = useState<"buy" | "sell">("buy");
  const [searchQ, setSearchQ] = useState("");
  const [searchResults, setSearchResults] = useState<
    { symbol: string; name: string }[]
  >([]);
  const [msg, setMsg] = useState<{ type: "ok" | "err"; text: string } | null>(
    null
  );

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

  const handleSearch = async () => {
    if (!searchQ.trim()) return;
    const res = await fetch(
      `/api/stocks/search?q=${encodeURIComponent(searchQ)}`
    );
    const data = await res.json();
    setSearchResults(data.results || []);
  };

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
    if (!numShares || numShares <= 0) {
      setMsg({ type: "err", text: "Enter valid share amount" });
      return;
    }
    const result = executeTrade(user, sym, side, numShares, price);
    if (result.error) {
      setMsg({ type: "err", text: result.error });
      return;
    }
    updateCurrentUser(result.user);
    // persist last trade for quick AI analysis
    try {
      const last = result.user.orders[0];
      if (last) localStorage.setItem(`llm_last_trade_${result.user.id}`, JSON.stringify(last));
    } catch {}
    setMsg({
      type: "ok",
      text: `${side === "buy" ? "Bought" : "Sold"} ${numShares} ${sym} @ $${price.toFixed(2)}`,
    });
    refetch();
  };

  const addToWatchlist = (sym: string) => {
    if (user.watchlist.includes(sym)) return;
    updateCurrentUser({
      ...user,
      watchlist: [...user.watchlist, sym],
    });
    setSymbol(sym);
  };

  const removeFromWatchlist = (sym: string) => {
    updateCurrentUser({
      ...user,
      watchlist: user.watchlist.filter((s) => s !== sym),
    });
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
            {loading ? "…" : `$${equity.toLocaleString(undefined, { maximumFractionDigits: 2 })}`}
          </p>
          <p className="text-xs text-slate-500">
            Cash ${user.cash.toFixed(2)} · Holdings ${pv.toFixed(2)}
          </p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <div className="rounded-2xl border border-llm-blue-pale bg-white p-6 shadow-sm">
            <h2 className="mb-4 font-display font-semibold">Place Order</h2>
            <div className="mb-4 flex gap-2">
              {(["buy", "sell"] as const).map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setSide(s)}
                  className={`flex-1 rounded-xl py-2.5 text-sm font-semibold capitalize ${
                    side === s
                      ? s === "buy"
                        ? "bg-emerald-500 text-white"
                        : "bg-red-500 text-white"
                      : "bg-llm-surface text-slate-600"
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-sm font-medium">Symbol</label>
                <input
                  value={symbol}
                  onChange={(e) => setSymbol(e.target.value.toUpperCase())}
                  className="w-full rounded-xl border border-slate-200 px-4 py-2.5 uppercase outline-none focus:border-llm-blue"
                />
                {quote && (
                  <p className="mt-1 text-sm text-slate-600">
                    ${quote.price.toFixed(2)}{" "}
                    <span
                      className={
                        quote.change >= 0 ? "text-emerald-600" : "text-red-500"
                      }
                    >
                      {quote.change >= 0 ? "+" : ""}
                      {quote.changePercent.toFixed(2)}%
                    </span>
                  </p>
                )}
              </div>
              <div>
                <label className="mb-1 block text-sm font-medium">Shares</label>
                <input
                  type="number"
                  min="0.0001"
                  step="any"
                  value={shares}
                  onChange={(e) => setShares(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 px-4 py-2.5 outline-none focus:border-llm-blue"
                />
                {quote && shares && (
                  <p className="mt-1 text-sm text-slate-500">
                    Est. total: $
                    {(parseFloat(shares || "0") * quote.price).toFixed(2)}
                  </p>
                )}
              </div>
            </div>
            {msg && (
              <p
                className={`mt-3 text-sm ${msg.type === "ok" ? "text-emerald-600" : "text-red-500"}`}
              >
                {msg.text}
              </p>
            )}
            {msg?.type === "ok" && (
              <div className="mt-3 flex gap-2">
                <button
                  type="button"
                  onClick={() => {
                    try {
                      const last = user.orders[0];
                      if (last) localStorage.setItem(`llm_analyze_trade_${user.id}`, JSON.stringify(last));
                      // navigate to AI Advisor
                      const router = useRouter();
                      router.push("/dashboard/advisor");
                    } catch {}
                  }}
                  className="rounded-xl bg-llm-blue px-4 py-2 font-semibold text-white hover:bg-blue-600"
                >
                  Ask AI to Analyze This Trade
                </button>
              </div>
            )}
            <button
              type="button"
              onClick={handleTrade}
              disabled={loading || !quote}
              className="mt-4 w-full rounded-xl bg-llm-blue py-3 font-semibold text-white hover:bg-blue-600 disabled:opacity-50"
            >
              {loading ? (
                <Loader2 className="mx-auto h-5 w-5 animate-spin" />
              ) : (
                `Confirm ${side}`
              )}
            </button>
          </div>

          <div className="rounded-2xl border border-llm-blue-pale bg-white shadow-sm">
            <h2 className="border-b border-llm-blue-pale px-6 py-4 font-display font-semibold">
              Holdings
            </h2>
            {user.portfolio.length === 0 ? (
              <p className="p-6 text-sm text-slate-500">No holdings yet. Place your first trade!</p>
            ) : (
              <div className="divide-y divide-slate-100">
                {user.portfolio.map((h) => {
                  const q = quotes[h.symbol];
                  const { value, pnl, pnlPercent } = holdingPnL(h, q);
                  return (
                    <div
                      key={h.symbol}
                      className="flex flex-wrap items-center justify-between gap-2 px-6 py-4"
                    >
                      <span className="font-semibold">{h.symbol}</span>
                      <span className="text-sm text-slate-600">
                        {h.shares} @ ${h.avgCost.toFixed(2)}
                      </span>
                      <span>${value.toFixed(2)}</span>
                      <span
                        className={
                          pnl >= 0 ? "text-emerald-600" : "text-red-500"
                        }
                      >
                        {pnl >= 0 ? "+" : ""}${pnl.toFixed(2)} ({pnlPercent.toFixed(1)}%)
                      </span>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          <div className="rounded-2xl border border-llm-blue-pale bg-white shadow-sm">
            <h2 className="border-b border-llm-blue-pale px-6 py-4 font-display font-semibold">
              Order History
            </h2>
            <div className="max-h-64 overflow-y-auto divide-y divide-slate-100">
              {user.orders.length === 0 ? (
                <p className="p-6 text-sm text-slate-500">No orders yet</p>
              ) : (
                user.orders.slice(0, 20).map((o) => (
                  <div
                    key={o.id}
                    className="flex justify-between px-6 py-3 text-sm"
                  >
                    <span>
                      <span
                        className={
                          o.side === "buy" ? "text-emerald-600" : "text-red-500"
                        }
                      >
                        {o.side.toUpperCase()}
                      </span>{" "}
                      {o.shares} {o.symbol}
                    </span>
                    <span>${o.total.toFixed(2)}</span>
                    <span className="text-slate-400">
                      {new Date(o.timestamp).toLocaleString()}
                    </span>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="rounded-2xl border border-llm-blue-pale bg-white p-4 shadow-sm">
            <div className="mb-3 flex gap-2">
              <input
                value={searchQ}
                onChange={(e) => setSearchQ(e.target.value)}
                placeholder="Search stocks..."
                className="flex-1 rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:border-llm-blue"
                onKeyDown={(e) => e.key === "Enter" && handleSearch()}
              />
              <button
                type="button"
                onClick={handleSearch}
                className="rounded-xl bg-llm-blue p-2 text-white"
              >
                <Search className="h-4 w-4" />
              </button>
            </div>
            {searchResults.map((r) => (
              <button
                key={r.symbol}
                type="button"
                onClick={() => {
                  setSymbol(r.symbol);
                  addToWatchlist(r.symbol);
                  setSearchResults([]);
                }}
                className="mb-1 flex w-full items-center justify-between rounded-lg px-2 py-2 text-left text-sm hover:bg-llm-blue-pale"
              >
                <span className="font-medium">{r.symbol}</span>
                <span className="truncate text-slate-500">{r.name}</span>
              </button>
            ))}
          </div>

          <div className="rounded-2xl border border-llm-blue-pale bg-white p-4 shadow-sm">
            <h3 className="mb-3 font-display font-semibold">Watchlist</h3>
            <ul className="space-y-2">
              {user.watchlist.map((sym) => {
                const q = quotes[sym];
                return (
                  <li
                    key={sym}
                    className="flex items-center justify-between rounded-lg bg-llm-surface px-3 py-2"
                  >
                    <button
                      type="button"
                      onClick={() => setSymbol(sym)}
                      className="text-left text-sm font-medium hover:text-llm-blue"
                    >
                      {sym}
                      {q && (
                        <span className="ml-2 text-slate-500">
                          ${q.price.toFixed(2)}
                        </span>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => removeFromWatchlist(sym)}
                      className="text-slate-400 hover:text-red-500"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </li>
                );
              })}
            </ul>
            <button
              type="button"
              onClick={() => addToWatchlist(symbol.toUpperCase())}
              className="mt-3 flex w-full items-center justify-center gap-1 rounded-xl border border-dashed border-llm-blue py-2 text-sm text-llm-blue"
            >
              <Plus className="h-4 w-4" /> Add {symbol.toUpperCase()}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
