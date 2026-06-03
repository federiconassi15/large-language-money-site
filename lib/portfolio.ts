import type { Holding, Order, StockQuote, User } from "./types";

export function getHolding(user: User, symbol: string): Holding | undefined {
  return user.portfolio.find((h) => h.symbol === symbol);
}

export function portfolioValue(
  user: User,
  quotes: Record<string, StockQuote>
): number {
  return user.portfolio.reduce((sum, h) => {
    const price = quotes[h.symbol]?.price ?? h.avgCost;
    return sum + h.shares * price;
  }, 0);
}

export function totalEquity(
  user: User,
  quotes: Record<string, StockQuote>
): number {
  return user.cash + portfolioValue(user, quotes);
}

export function executeTrade(
  user: User,
  symbol: string,
  side: "BUY" | "SELL",
  shares: number,
  price: number
): { user: User; error?: string } {
  const total = shares * price;

  // 🔒 HARD GUARD (future-proof)
  if (
    !Number.isFinite(shares) ||
    !Number.isFinite(price) ||
    shares <= 0 ||
    price <= 0
  ) {
    return { user, error: "Invalid trade input" };
  }

  const updated: User = {
    ...user,
    portfolio: user.portfolio.map((h) => ({ ...h })),
    orders: user.orders.map((o) => ({ ...o })),
  };

  if (side === "BUY") {
    if (total > updated.cash) {
      return { user, error: "Insufficient cash" };
    }

    updated.cash -= total;

    const existing = getHolding(updated, symbol);

    if (existing) {
      const newShares = existing.shares + shares;

      existing.avgCost =
        (existing.avgCost * existing.shares + price * shares) / newShares;

      existing.shares = newShares;
    } else {
      updated.portfolio.push({
        symbol,
        shares,
        avgCost: price,
        currentPrice: price,
      });
    }
  } else {
    const holding = getHolding(updated, symbol);

    if (!holding || holding.shares < shares) {
      return { user, error: "Insufficient shares" };
    }

    updated.cash += total;
    holding.shares -= shares;

    if (holding.shares <= 0.0001) {
      updated.portfolio = updated.portfolio.filter(
        (h) => h.symbol !== symbol
      );
    }
  }

  const order: Order = {
    id: `ord-${Date.now()}`,
    symbol,
    side,
    shares,
    price,
    total,
    timestamp: new Date().toISOString(),
  };

  updated.orders = [order, ...updated.orders].slice(0, 100);

  return { user: updated };
}

export function holdingPnL(holding: Holding, quote?: StockQuote) {
  const price = quote?.price ?? holding.avgCost;
  const value = holding.shares * price;
  const cost = holding.shares * holding.avgCost;

  return {
    value,
    pnl: value - cost,
    pnlPercent: cost ? ((value - cost) / cost) * 100 : 0,
  };
}