import { STORAGE_KEYS } from "./constants";
import type { ActivationCode } from "./types";

export interface PremiumFeatureFlags {
  analyzeTrade: boolean;
  chatHistory: boolean;
  modelPicker: boolean;
  customInstructions: boolean;
}

export interface PremiumConfig {
  enabled: boolean;
  demoCodesEnabled: boolean;
  unlimitedDemoCodeUsage: boolean;
  featureFlags: PremiumFeatureFlags;
}

export const PREMIUM_CONFIG: PremiumConfig = {
  enabled: true,
  demoCodesEnabled: true,
  unlimitedDemoCodeUsage: true,
  featureFlags: {
    analyzeTrade: true,
    chatHistory: true,
    modelPicker: true,
    customInstructions: true,
  },
};

function readCodes(): ActivationCode[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.codes);
    return raw ? (JSON.parse(raw) as ActivationCode[]) : [];
  } catch {
    return [];
  }
}

function writeCodes(codes: ActivationCode[]) {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEYS.codes, JSON.stringify(codes));
}

export function seedPremiumCodes() {
  if (typeof window === "undefined") return;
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
    writeCodes(demoCodes);
  }
}

export function getPremiumCodes() {
  return readCodes();
}

export function savePremiumCodes(codes: ActivationCode[]) {
  writeCodes(codes);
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
  const codes = getPremiumCodes();
  codes.push(code);
  savePremiumCodes(codes);
  return code;
}

export function redeemActivationCode(
  codeStr: string,
  userId: string
): { success: boolean; message: string } {
  const codes = getPremiumCodes();
  const searchCode = codeStr.trim().toUpperCase();
  const code = codes.find((c) => c.code.toUpperCase() === searchCode);
  if (!code) {
    if (searchCode === "LLM-DEMO-PREMIUM" && PREMIUM_CONFIG.unlimitedDemoCodeUsage) {
      return { success: true, message: "Premium activated successfully!" };
    }
    return { success: false, message: "Invalid activation code" };
  }

  if (code.revoked) return { success: false, message: "This code has been revoked" };
  if (code.used && !(code.code === "LLM-DEMO-PREMIUM" && PREMIUM_CONFIG.unlimitedDemoCodeUsage)) {
    return { success: false, message: "This code has already been used" };
  }

  if (code.code !== "LLM-DEMO-PREMIUM") {
    code.used = true;
    code.usedBy = userId;
    savePremiumCodes(codes);
  }

  return { success: true, message: "Premium activated successfully!" };
}
