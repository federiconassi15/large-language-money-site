import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

const SYSTEM_PROMPT = `You are LLM (Large Language Money), a friendly AI financial advisor. 
Give practical budgeting, saving, and investing education. 
Never guarantee returns. Remind users paper trading uses virtual money.
Keep answers concise (2-4 paragraphs max). Use bullet points when helpful.`;

function mockResponse(message: string): string {
  const lower = message.toLowerCase();
  if (lower.includes("budget"))
    return "Start with the 50/30/20 rule: 50% needs, 30% wants, 20% savings. Track every expense for two weeks — patterns reveal quick wins. In LLM, use the Dashboard to set category limits and let AI flag overspending.";
  if (lower.includes("invest") || lower.includes("stock"))
    return "For beginners: diversify with broad ETFs (like VTI or SPY), keep an emergency fund first, and practice in our Paper Trading simulator before real money. Never invest more than you can afford to lose.";
  if (lower.includes("goal"))
    return "SMART goals work best: Specific, Measurable, Achievable, Relevant, Time-bound. Break big goals (house, retirement) into monthly targets. LLM's goal tracker shows progress automatically.";
  return "I'm your LLM financial copilot! Ask about budgeting, saving, investing basics, or how to use paper trading. For live AI responses, add a GROQ_API_KEY or OPENROUTER_API_KEY to your environment.";
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { messages, settings: clientSettings } = body as {
      messages: { role: string; content: string }[];
      settings?: { groqApiKey?: string; openRouterApiKey?: string; aiModel?: string };
    };

    const groqKey =
      process.env.GROQ_API_KEY ||
      clientSettings?.groqApiKey ||
      "";
    const openRouterKey =
      process.env.OPENROUTER_API_KEY ||
      clientSettings?.openRouterApiKey ||
      "";
    const model =
      clientSettings?.aiModel || "llama-3.3-70b-versatile";

    const lastUser = [...messages].reverse().find((m) => m.role === "user");
    if (!lastUser) {
      return NextResponse.json({ error: "No message" }, { status: 400 });
    }

    if (groqKey) {
      const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${groqKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model,
          messages: [
            { role: "system", content: SYSTEM_PROMPT },
            ...messages.slice(-10),
          ],
          max_tokens: 800,
          temperature: 0.7,
        }),
      });
      if (res.ok) {
        const data = await res.json();
        const content = data.choices?.[0]?.message?.content;
        if (content) return NextResponse.json({ content, provider: "groq" });
      }
    }

    if (openRouterKey) {
      const res = await fetch("https://openrouter.ai/api/v1/chat/completions", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${openRouterKey}`,
          "Content-Type": "application/json",
          "HTTP-Referer": "https://llm.finance",
        },
        body: JSON.stringify({
          model: "meta-llama/llama-3.3-70b-instruct:free",
          messages: [
            { role: "system", content: SYSTEM_PROMPT },
            ...messages.slice(-10),
          ],
          max_tokens: 800,
        }),
      });
      if (res.ok) {
        const data = await res.json();
        const content = data.choices?.[0]?.message?.content;
        if (content) return NextResponse.json({ content, provider: "openrouter" });
      }
    }

    return NextResponse.json({
      content: mockResponse(lastUser.content),
      provider: "mock",
    });
  } catch (e) {
    return NextResponse.json(
      { error: e instanceof Error ? e.message : "AI error" },
      { status: 500 }
    );
  }
}
