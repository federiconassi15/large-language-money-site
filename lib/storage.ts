import {
  ADMIN_CREDENTIALS,
  COURSES,
  DEFAULT_SETTINGS,
  DEFAULT_WATCHLIST,
  STARTING_CASH,
  STORAGE_KEYS,
} from "./constants";
import type {
  ActivationCode,
  Session,
  SystemSettings,
  User,
} from "./types";

function isBrowser() {
  return typeof window !== "undefined";
}

function read<T>(key: string, fallback: T): T {
  if (!isBrowser()) return fallback;
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function write<T>(key: string, value: T) {
  if (!isBrowser()) return;
  localStorage.setItem(key, JSON.stringify(value));
}

function generateId() {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

function createDefaultGoals() {
  return [
    { id: "g1", name: "Emergency Fund", target: 10000, current: 0 },
    { id: "g2", name: "House Down Payment", target: 50000, current: 0 },
  ];
}

function createDefaultBudgets() {
  return [
    { name: "Housing", limit: 1400, spent: 0 },
    { name: "Food", limit: 600, spent: 0 },
    { name: "Transport", limit: 400, spent: 0 },
    { name: "Entertainment", limit: 200, spent: 0 },
  ];
}

export function seedDatabase() {
  if (!isBrowser()) return;
  const users = read<User[]>(STORAGE_KEYS.users, []);
  if (users.length === 0) {
    const admin: User = {
      id: "admin-001",
      username: ADMIN_CREDENTIALS.username,
      email: "admin@llm.finance",
      password: ADMIN_CREDENTIALS.password,
      role: "admin",
      status: "active",
      premium: true,
      cash: STARTING_CASH,
      portfolio: [],
      watchlist: [...DEFAULT_WATCHLIST],
      orders: [],
      academyProgress: {},
      goals: createDefaultGoals(),
      budgets: createDefaultBudgets(),
      createdAt: new Date().toISOString(),
    };
    write(STORAGE_KEYS.users, [admin]);
  }
  if (!localStorage.getItem(STORAGE_KEYS.settings)) {
    write(STORAGE_KEYS.settings, DEFAULT_SETTINGS);
  }
  if (!localStorage.getItem(STORAGE_KEYS.codes)) {
    const demoCodes: ActivationCode[] = [
      {
        code: "LLM-DEMO-PREMIUM",
        tier: "Demo",
        amount: 0,
        used: false,
        revoked: false,
        createdAt: new Date().toISOString(),
      },
    ];
    write(STORAGE_KEYS.codes, demoCodes);
  }
}

export function getUsers(): User[] {
  seedDatabase();
  return read<User[]>(STORAGE_KEYS.users, []);
}

export function saveUsers(users: User[]) {
  write(STORAGE_KEYS.users, users);
}

export function getUserById(id: string): User | undefined {
  return getUsers().find((u) => u.id === id);
}

export function getUserByUsername(username: string): User | undefined {
  return getUsers().find(
    (u) => u.username.toLowerCase() === username.toLowerCase()
  );
}

export function createUser(data: {
  username: string;
  email: string;
  password: string;
}): User {
  const users = getUsers();
  if (users.some((u) => u.username.toLowerCase() === data.username.toLowerCase())) {
    throw new Error("Username already exists");
  }
  if (users.some((u) => u.email.toLowerCase() === data.email.toLowerCase())) {
    throw new Error("Email already registered");
  }
  const user: User = {
    id: generateId(),
    username: data.username,
    email: data.email,
    password: data.password,
    role: "user",
    status: "active",
    premium: false,
    cash: STARTING_CASH,
    portfolio: [],
    watchlist: [...DEFAULT_WATCHLIST],
    orders: [],
    academyProgress: Object.fromEntries(COURSES.map((c) => [c.id, 0])),
    goals: createDefaultGoals(),
    budgets: createDefaultBudgets(),
    createdAt: new Date().toISOString(),
  };
  users.push(user);
  saveUsers(users);
  return user;
}

export function updateUser(user: User) {
  const users = getUsers();
  const idx = users.findIndex((u) => u.id === user.id);
  if (idx >= 0) {
    users[idx] = user;
    saveUsers(users);
  }
}

export function deleteUser(id: string) {
  saveUsers(getUsers().filter((u) => u.id !== id));
}

export function getSession(): Session | null {
  return read<Session | null>(STORAGE_KEYS.session, null);
}

export function setSession(session: Session | null) {
  if (session) write(STORAGE_KEYS.session, session);
  else localStorage.removeItem(STORAGE_KEYS.session);
}

export function getSettings(): SystemSettings {
  seedDatabase();
  return read<SystemSettings>(STORAGE_KEYS.settings, DEFAULT_SETTINGS);
}

export function saveSettings(settings: SystemSettings) {
  write(STORAGE_KEYS.settings, settings);
}

export function getActivationCodes(): ActivationCode[] {
  seedDatabase();
  return read<ActivationCode[]>(STORAGE_KEYS.codes, []);
}

export function saveActivationCodes(codes: ActivationCode[]) {
  write(STORAGE_KEYS.codes, codes);
}

export function generateActivationCode(
  tier: string,
  amount: number,
  prefix: string
): ActivationCode {
  const suffix = Math.random().toString(36).slice(2, 8).toUpperCase();
  const code: ActivationCode = {
    code: `${prefix}-${suffix}`,
    tier,
    amount,
    used: false,
    revoked: false,
    createdAt: new Date().toISOString(),
  };
  const codes = getActivationCodes();
  codes.push(code);
  saveActivationCodes(codes);
  return code;
}

export function redeemActivationCode(
  codeStr: string,
  userId: string
): { success: boolean; message: string } {
  const codes = getActivationCodes();
  const code = codes.find(
    (c) => c.code.toUpperCase() === codeStr.trim().toUpperCase()
  );
  if (!code) return { success: false, message: "Invalid activation code" };
  if (code.revoked) return { success: false, message: "This code has been revoked" };
  if (code.used) return { success: false, message: "This code has already been used" };

  code.used = true;
  code.usedBy = userId;
  saveActivationCodes(codes);

  const user = getUserById(userId);
  if (user) {
    user.premium = true;
    updateUser(user);
  }
  return { success: true, message: "Premium activated successfully!" };
}

export function getChatHistory(userId: string) {
  const all = read<Record<string, import("./types").ChatMessage[]>>(
    STORAGE_KEYS.chat,
    {}
  );
  return all[userId] ?? [];
}

export function saveChatHistory(
  userId: string,
  messages: import("./types").ChatMessage[]
) {
  const all = read<Record<string, import("./types").ChatMessage[]>>(
    STORAGE_KEYS.chat,
    {}
  );
  all[userId] = messages;
  write(STORAGE_KEYS.chat, all);
}
