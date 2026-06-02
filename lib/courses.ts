export interface Lesson {
  id: string;
  title: string;
  durationMinutes: number;
  description: string;
}

export interface Course {
  id: string;
  title: string;
  ageRange: string;
  description: string;
  lessons: Lesson[];
}

export const COURSES: Course[] = [
  {
    id: "money-basics",
    title: "Money Basics",
    ageRange: "Ages 8–13",
    description: "An introduction to money, saving, and earning — perfect for young learners.",
    lessons: [
      {
        id: "what-is-money",
        title: "What is Money?",
        durationMinutes: 8,
        description: "Learn what money is and why people use it.",
      },
      {
        id: "needs-vs-wants",
        title: "Needs vs. Wants",
        durationMinutes: 10,
        description: "Understand the difference between things you need and things you want.",
      },
      {
        id: "saving-in-a-jar",
        title: "Saving in a Jar",
        durationMinutes: 12,
        description: "Simple saving techniques using jars and envelopes to build habits.",
      },
      {
        id: "earning-your-first-dollar",
        title: "Earning Your First Dollar",
        durationMinutes: 9,
        description: "Ideas for small jobs and entrepreneurs to earn money responsibly.",
      },
    ],
  },
  {
    id: "investing-fundamentals",
    title: "Investing Fundamentals",
    ageRange: "Ages 14–18",
    description: "Core investing concepts to prepare teens for responsible investing.",
    lessons: [
      {
        id: "stock-market-101",
        title: "Stock Market 101",
        durationMinutes: 15,
        description: "What the stock market is and how it works at a high level.",
      },
      {
        id: "how-stocks-work",
        title: "How Stocks Work",
        durationMinutes: 12,
        description: "Shares, ownership, and basics of company valuation.",
      },
      {
        id: "compound-interest-magic",
        title: "Compound Interest Magic",
        durationMinutes: 14,
        description: "Why saving early has an outsized effect thanks to compounding.",
      },
      {
        id: "your-first-paper-trade",
        title: "Your First Paper Trade",
        durationMinutes: 20,
        description: "A step-by-step guide to placing a simulated trade in the paper trading simulator.",
      },
    ],
  },
  {
    id: "advanced-wealth",
    title: "Advanced Wealth Building",
    ageRange: "Ages 19+",
    description: "Long-term strategies for retirement, taxes, and durable wealth building.",
    lessons: [
      {
        id: "401k-iras-explained",
        title: "401(k) & IRAs Explained",
        durationMinutes: 18,
        description: "Tax-advantaged retirement accounts and how to use them effectively.",
      },
      {
        id: "credit-scores-debt",
        title: "Credit Scores & Debt",
        durationMinutes: 16,
        description: "Managing credit, debt types, and why credit score matters.",
      },
      {
        id: "tax-advantaged-accounts",
        title: "Tax-Advantaged Accounts",
        durationMinutes: 22,
        description: "Overview of accounts and strategies to minimize taxes legally.",
      },
      {
        id: "building-long-term-wealth",
        title: "Building Long-Term Wealth",
        durationMinutes: 25,
        description: "Allocation, diversification, and long-horizon planning techniques.",
      },
    ],
  },
];

export function getCourseById(id: string): Course | undefined {
  return COURSES.find((c) => c.id === id);
}
