import type { Course, SystemSettings } from "./types";

export const STARTING_CASH = 100_000;
export const STORAGE_KEYS = {
  users: "llm_users",
  session: "llm_session",
  codes: "llm_activation_codes",
  settings: "llm_system_settings",
  conversations: "llm_chat_conversations",
  chat: "llm_chat_history",
} as const;

export const ADMIN_CREDENTIALS = {
  username: "admin",
  password: "1234",
} as const;

export const DEFAULT_WATCHLIST = ["AAPL", "MSFT", "GOOGL", "SPY", "VTI"];

export const DEFAULT_SETTINGS: SystemSettings = {
  marketOpen: true,
  featuredCourses: ["investing-fundamentals", "money-basics"],
  groqApiKey: "",
  openRouterApiKey: "",
  aiProvider: "groq",
  aiModel: "llama-3.3-70b-versatile",
  customInstructions: {
    aboutYou: "",
    responseStyle: "Keep responses friendly, clear, and helpful. Use professional report formatting when requested.",
  },
  appearanceMode: "system",
};

export const COFFEE_TIERS = [
  { amount: 5, label: "Espresso", prefix: "LLM-ESP" },
  { amount: 10, label: "Latte", prefix: "LLM-LAT" },
  { amount: 20, label: "Barista", prefix: "LLM-BAR" },
] as const;

export const AI_MODEL_OPTIONS = {
  groq: [
    "llama-3.3-70b-versatile",
    "deepseek-r1-distill-llama-70b",
    "qwen-qwq-32b",
  ] as const,
  openrouter: [
    "deepseek/deepseek-r1:free",
    "meta-llama/llama-3.3-70b-instruct:free",
    "qwen/qwen3-235b-a22b:free",
  ] as const,
};

export const COURSES: Course[] = [
  {
    id: "money-basics",
    tier: "8-13",
    title: "Money Basics",
    description: "Allowances, saving, and smart spending for young learners.",
    lessons: [
      { id: "mb1", title: "What is Money?", duration: "8 min" },
      { id: "mb2", title: "Needs vs. Wants", duration: "10 min" },
      { id: "mb3", title: "Saving in a Jar", duration: "12 min" },
      { id: "mb4", title: "Earning Your First Dollar", duration: "9 min" },
    ],
  },
  {
    id: "investing-fundamentals",
    tier: "14-18",
    title: "Investing Fundamentals",
    description: "Stocks, bonds, and paper trading for high school students.",
    lessons: [
      { id: "if1", title: "Stock Market 101", duration: "15 min" },
      { id: "if2", title: "How Stocks Work", duration: "12 min" },
      { id: "if3", title: "Compound Interest Magic", duration: "14 min" },
      { id: "if4", title: "Your First Paper Trade", duration: "20 min" },
    ],
  },
  {
    id: "advanced-wealth",
    tier: "19+",
    title: "Advanced Wealth Building",
    description: "Retirement, credit, and career-linked financial planning.",
    lessons: [
      { id: "aw1", title: "401(k) & IRAs Explained", duration: "18 min" },
      { id: "aw2", title: "Credit Scores & Debt", duration: "16 min" },
      { id: "aw3", title: "Tax-Advantaged Accounts", duration: "22 min" },
      { id: "aw4", title: "Building Long-Term Wealth", duration: "25 min" },
    ],
  },
];
