export type UserRole = "user" | "admin";
export type UserStatus = "active" | "suspended" | "revoked";

export interface Holding {
  symbol: string;
  shares: number;
  avgCost: number;
  currentPrice: number;
  unrealizedPnL?: number;
}

export interface Order {
  id: string;
  symbol: string;
  side: "BUY" | "SELL";
  shares: number;
  price: number;
  total: number;
  profit?: number;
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

export type AIProvider = "groq" | "openrouter";
export type AppearanceMode = "system" | "light" | "dark";

export interface CustomInstructions {
  aboutYou: string;
  responseStyle: string;
}

export interface ChatConversation {
  id: string;
  title: string;
  createdAt: string;
  updatedAt: string;
  archived: boolean;
}

export interface SystemSettings {
  marketOpen: boolean;
  featuredCourses: string[];
  groqApiKey: string;
  openRouterApiKey: string;
  aiProvider: AIProvider;
  aiModel: string;
  customInstructions: CustomInstructions;
  appearanceMode: AppearanceMode;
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
