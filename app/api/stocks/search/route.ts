import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const q = searchParams.get("q")?.trim();
  if (!q || q.length < 1) {
    return NextResponse.json({ results: [] });
  }

  try {
    const res = await fetch(
      `https://query2.finance.yahoo.com/v1/finance/search?q=${encodeURIComponent(q)}&quotesCount=8&newsCount=0`,
      { headers: { "User-Agent": "Mozilla/5.0" }, next: { revalidate: 3600 } }
    );
    if (!res.ok) throw new Error("Search failed");
    const data = await res.json();
    const results = (data.quotes || [])
      .filter((item: { quoteType?: string }) =>
        ["EQUITY", "ETF", "CRYPTOCURRENCY"].includes(item.quoteType || "")
      )
      .map((item: { symbol: string; shortname?: string; longname?: string }) => ({
        symbol: item.symbol,
        name: item.shortname || item.longname || item.symbol,
      }));
    return NextResponse.json({ results });
  } catch {
    return NextResponse.json({ results: [] });
  }
}
