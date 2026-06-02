import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

interface YahooChart {
  chart?: {
    result?: Array<{
      meta?: {
        symbol?: string;
        regularMarketPrice?: number;
        previousClose?: number;
        chartPreviousClose?: number;
      };
    }>;
  };
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const symbols = searchParams.get("symbols")?.toUpperCase() || "AAPL";
  const list = symbols.split(",").map((s) => s.trim()).filter(Boolean).slice(0, 20);

  const quotes = await Promise.all(
    list.map(async (symbol) => {
      try {
        const res = await fetch(
          `https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(symbol)}?interval=1d&range=1d`,
          {
            headers: { "User-Agent": "Mozilla/5.0" },
            next: { revalidate: 60 },
          }
        );
        if (!res.ok) return null;
        const data = (await res.json()) as YahooChart;
        const meta = data.chart?.result?.[0]?.meta;
        if (!meta?.regularMarketPrice) return null;
        const price = meta.regularMarketPrice;
        const prev =
          meta.previousClose ?? meta.chartPreviousClose ?? price;
        const change = price - prev;
        const changePercent = prev ? (change / prev) * 100 : 0;
        return {
          symbol: meta.symbol || symbol,
          price,
          change,
          changePercent,
          previousClose: prev,
        };
      } catch {
        return null;
      }
    })
  );

  const valid = quotes.filter(Boolean);
  return NextResponse.json({ quotes: valid });
}
