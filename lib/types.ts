export type UserRole = "user" | "admin";
export type UserStatus = "active" | "suspended" | "revoked";

export interface Holding {
  symbol: string;
  shares: number;
  avgCost: number;
}

export interface Order {
  id: string;
  symbol: string;
  side: "buy" | "sell";
  shares: number;
  price: number;
  total: number;
  timestamp: string;
}

export interface Goal {
  id: string;
  name: string;
  target: number;
  current: number;
}

export interface BudgetCategory {
  name: string;
  limit: number;
  spent: number;
}

export interface User {
  id: string;
  username: string;
  email: string;
  password: string;
  role: UserRole;
  status: UserStatus;
  premium: boolean;
  cash: number;
  portfolio: Holding[];
  watchlist: string[];
  orders: Order[];
  academyProgress: Record<string, number>;
  goals: Goal[];
  budgets: BudgetCategory[];
  createdAt: string;
}

export interface ActivationCode {
  code: string;
  tier: string;
  amount: number;
  used: boolean;
  usedBy?: string;
  revoked: boolean;
  createdAt: string;
}

export interface SystemSettings {
  marketOpen: boolean;
  featuredCourses: string[];
  groqApiKey: string;
  openRouterApiKey: string;
  aiModel: string;
}

export interface Session {
  userId: string;
  username: string;
  role: UserRole;
}

export interface StockQuote {
  symbol: string;
  price: number;
  change: number;
  changePercent: number;
  previousClose: number;
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: string;
}

export interface Course {
  id: string;
  tier: "8-13" | "14-18" | "19+";
  title: string;
  description: string;
  lessons: { id: string; title: string; duration: string }[];
}
