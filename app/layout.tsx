import { AuthProvider } from "@/components/providers/AuthProvider";
import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

export const metadata: Metadata = {
  title: "LLM — Large Language Money | AI Money Manager & Paper Trading",
  description:
    "Let AI Master Your Money. Smart budgeting, paper trading simulator, and financial education for all ages — without risking real money.",
  keywords: [
    "paper trading",
    "AI finance",
    "financial education",
    "budgeting",
    "investing simulator",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // #region agent log
  fetch("http://127.0.0.1:7601/ingest/cb578553-d5b1-4dec-831d-4a50620d66e8", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Debug-Session-Id": "48caf7",
    },
    body: JSON.stringify({
      sessionId: "48caf7",
      runId: "debug-initial",
      hypothesisId: "H-layout-render",
      location: "app/layout.tsx:RootLayout",
      message: "RootLayout server render reached",
      data: { hasChildren: Boolean(children) },
      timestamp: Date.now(),
    }),
  }).catch(() => {});
  // #endregion

  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body className="font-sans">
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}
