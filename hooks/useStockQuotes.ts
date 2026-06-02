"use client";

import type { StockQuote } from "@/lib/types";
import { useCallback, useEffect, useRef, useState } from "react";

export function useStockQuotes(symbols: string[], refreshMs = 30000) {
  const [quotes, setQuotes] = useState<Record<string, StockQuote>>({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const symbolsKey = symbols.filter(Boolean).join(",");

  const fetchQuotes = useCallback(async () => {
    if (!symbolsKey) {
      setLoading(false);
      return;
    }
    try {
      const res = await fetch(
        `/api/stocks/quote?symbols=${encodeURIComponent(symbolsKey)}`
      );
      if (!res.ok) throw new Error("Failed to fetch quotes");
      const data = await res.json();
      const map: Record<string, StockQuote> = {};
      for (const q of data.quotes || []) {
        map[q.symbol] = q;
      }
      setQuotes(map);
      setError(null);
    } catch {
      setError("Unable to load live prices");
    } finally {
      setLoading(false);
    }
  }, [symbolsKey]);

  useEffect(() => {
    setLoading(true);
    fetchQuotes();
    const id = setInterval(fetchQuotes, refreshMs);
    return () => clearInterval(id);
  }, [fetchQuotes, refreshMs]);

  return { quotes, loading, error, refetch: fetchQuotes };
}
