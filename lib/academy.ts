export type CourseTier = "8-13" | "14-18" | "19+";

export interface Lesson {
  id: string;
  title: string;
  duration: string; // e.g. "8 min"
  description: string;
  content: string;
  keyPoints: string[];
}

export interface Course {
  id: string;
  tier: CourseTier;
  title: string;
  shortDescription: string;
  fullDescription: string;
  lessons: Lesson[];
  icon: string;
}

export const ACADEMY_COURSES: Course[] = [
  {
    id: "money-basics",
    tier: "8-13",
    title: "Money Basics",
    shortDescription: "Allowances, saving, and smart spending for young learners.",
    fullDescription:
      "Learn the fundamentals of money, from what currency is to earning your first dollars. Perfect for kids ages 8–13 who are just starting their money journey.",
    icon: "💰",
    lessons: [
      {
        id: "mb1",
        title: "What is Money?",
        duration: "8 min",
        description: "Introduction to currency and why money exists",
        content: `Money is a medium of exchange that helps us buy and sell things. Instead of trading chickens for milk, we use money because it's easier to carry and universally accepted.

Throughout history, people have used different things as money: shells, beads, gold, and now digital currency. Modern money comes in two forms:
- Physical: coins and bills
- Digital: digital payments and bank accounts

Why do we need money?
- Convenience: easier than bartering
- Store of value: save it for later
- Standardized: everyone agrees on its value

Money flows through an economy in a cycle: you earn it, spend it, save it, or invest it. Understanding how money works is the first step to building wealth.`,
        keyPoints: [
          "Money is a universally accepted medium of exchange",
          "It replaces the need for bartering (direct trade)",
          "Money exists in physical and digital forms",
          "Understanding money is essential for financial health",
        ],
      },
      {
        id: "mb2",
        title: "Needs vs. Wants",
        duration: "10 min",
        description: "Learn to distinguish between essential purchases and desires",
        content: `One of the most important financial skills is knowing the difference between needs and wants.

NEEDS are things you must have to survive:
- Food and water
- Shelter (house/apartment)
- Clothing
- Basic transportation
- Healthcare

WANTS are things you desire but don't need to survive:
- Video games
- Fancy toys
- Eating out at restaurants
- Latest phone models
- Vacation trips

Why this matters:
When you spend money on needs first, you ensure your survival. Only after needs are met should you spend on wants. This is called the "needs-first" budgeting principle.

Smart shopping tip: Before buying something, ask yourself:
1. Do I NEED this or just WANT it?
2. Can I wait a week to decide?
3. Is there a cheaper alternative?
4. Does this fit my budget?

Remember: Millionaires got rich by spending on needs and investing the rest. Building wealth means making smart choices about wants.`,
        keyPoints: [
          "Needs are essential for survival (food, shelter, clothes)",
          "Wants are nice-to-haves (toys, games, treats)",
          "Always prioritize needs over wants",
          "Great wealth starts with smart spending choices",
        ],
      },
      {
        id: "mb3",
        title: "Saving in a Jar",
        duration: "12 min",
        description: "Start saving money physically and watching it grow",
        content: `Saving is one of the most powerful money skills you'll ever learn. The simplest way to start is with a jar.

The Jar Method:
1. Get a clear jar (so you can see the money growing)
2. Decide on a saving goal (new toy, video game, etc.)
3. Calculate how much you need
4. Add money to the jar regularly (weekly allowance, birthday money, etc.)
5. Watch it grow and celebrate when you reach your goal!

Why a jar is powerful:
- Visual: You see the money accumulating
- Motivating: Watching it grow keeps you excited
- No temptation: Money in a jar is "out of sight, out of mind"
- Teaches patience: You learn that good things take time

The Compound Effect:
If you save $5 per week:
- After 1 month: $20
- After 3 months: $60
- After 6 months: $120
- After 1 year: $260

Small amounts add up fast when you're consistent!

Real-world example: A 10-year-old saves $200 in a year. At 16, they can use that to buy a bike or gaming console. By 18, they've saved $1,600—enough for a used car!

Saving jars strategy:
- Jar 1: Short-term goal (1-3 months)
- Jar 2: Medium-term goal (3-12 months)
- Jar 3: "Just because" emergency fund`,
        keyPoints: [
          "A physical jar makes saving visual and real",
          "Consistency matters: small amounts compound",
          "$5/week = $260/year",
          "Seeing your jar fill up is motivating",
        ],
      },
      {
        id: "mb4",
        title: "Earning Your First Dollar",
        duration: "9 min",
        description: "Ways for kids to earn money ethically and build confidence",
        content: `Everyone starts somewhere. Here are realistic ways kids ages 8–13 can earn their first dollars:

ALLOWANCE (Most Common):
- Parents give you a set amount weekly or monthly
- Usually $0.50–$2 per week at age 8–10
- $2–$5 per week at age 11–13
- May be tied to chores or automatic

CHORES:
- Extra chores beyond standard allowance
- Mowing the lawn: $10–$20
- Car washing: $5–$10
- Cleaning garage: $15–$25
- Dog walking/pet sitting: $2–$5 per walk

ODD JOBS:
- Babysitting younger siblings: $2–$5/hour
- Yard work for neighbors: $5–$15
- Lemonade stand: $5–$20 per day
- Selling old toys/games: $1–$10+ each

SPECIAL SKILLS:
- Tutoring younger kids in math/reading
- Tech help for seniors
- Artwork/crafts to sell

First Dollar Tips:
1. Track all earnings (see them add up!)
2. Don't spend it all at once
3. Save at least 50% of what you earn
4. Celebrate your first $10, $50, $100

The Power of Your First Dollar:
That first dollar teaches you:
- Hard work = results
- Money comes from effort
- You have control over your finances
- Saving is possible and real

Remember: Warren Buffett (world's richest investors) earned money as a kid by delivering newspapers. Everyone starts small.`,
        keyPoints: [
          "Allowance, chores, and odd jobs are ways to earn",
          "Track all your earnings",
          "Your first dollar teaches that work = money",
          "Save at least 50% of what you earn",
        ],
      },
    ],
  },
  {
    id: "investing-fundamentals",
    tier: "14-18",
    title: "Investing Fundamentals",
    shortDescription: "Stocks, bonds, and paper trading for high school students.",
    fullDescription:
      "Discover how to grow money through investing. Learn stock market basics, how companies work, and start paper trading risk-free.",
    icon: "📈",
    lessons: [
      {
        id: "if1",
        title: "Stock Market 101",
        duration: "15 min",
        description: "What is the stock market and why it exists",
        content: `The stock market is a system where people buy and sell pieces of companies. Let's break it down.

WHAT IS A STOCK?
A stock is a small piece of ownership in a company. If a company is divided into 1,000,000 shares, and you own 100 shares, you own 0.01% of that company.

WHY DO COMPANIES SELL STOCK?
Companies need money to grow. Instead of borrowing from a bank, they sell shares to the public. If Apple needs $1 billion to build a new factory, they can:
- Borrow money (debt)
- Sell new shares (equity)

When you own stock, you own a piece of the company's future profits.

HOW THE STOCK MARKET WORKS:
1. A company "goes public" (IPO) by selling shares
2. Shares are bought and sold on exchanges (NYSE, NASDAQ)
3. Share price goes up or down based on demand
4. If company does well → stock price rises
5. If company struggles → stock price falls

MARKET INDEXES:
These track overall market performance:
- S&P 500: 500 largest U.S. companies
- Dow Jones: 30 mega-cap companies
- NASDAQ: tech-heavy index
- Russell 2000: smaller companies

KEY CONCEPTS:
Bull Market: Prices rising (good times)
Bear Market: Prices falling (tough times)
Volatility: How much prices jump around

WHY PEOPLE INVEST:
- Wealth building: Long-term growth
- Income: Dividends (company shares profits with you)
- Beating inflation: Money in savings loses value
- Retirement: Most retirement accounts hold stocks`,
        keyPoints: [
          "Stock = small ownership piece of a company",
          "Companies sell stock to raise money",
          "Stock price rises when company does well",
          "Stock market = exchange for buying/selling shares",
        ],
      },
      {
        id: "if2",
        title: "How Stocks Work",
        duration: "12 min",
        description: "Mechanics of buying, holding, and selling stocks",
        content: `Let's dig deeper into how stocks actually work in practice.

BUYING A STOCK:
You can buy stock through a brokerage account (Fidelity, Robinhood, etc.).
Example: Buy 10 shares of Apple (AAPL) at $150/share = $1,500 investment

STOCK PRICES MOVE:
When more people want to buy AAPL than sell:
→ Price goes UP (demand exceeds supply)

When more people want to sell AAPL than buy:
→ Price goes DOWN (supply exceeds demand)

WHAT CHANGES STOCK PRICES?
1. Company earnings (profit)
2. Industry trends (is tech booming?)
3. Economy (recession vs. growth)
4. News (new CEO, lawsuit, innovation)
5. Sentiment (fear or optimism about future)

MAKING MONEY FROM STOCKS:
Two ways:

1. CAPITAL GAINS
   You buy at $100 and sell at $120
   Profit = $20 per share
   If you owned 10 shares, you made $200

2. DIVIDENDS
   Some companies share profits with shareholders
   If Apple pays $0.25 per share per quarter
   And you own 100 shares
   You receive $25 every 3 months
   That's $100/year in dividend income

EXAMPLE TIMELINE:
2020: Buy 100 shares of Tesla (TSLA) at $100/share = $10,000
2022: Price rises to $250/share = $25,000 value (250% gain!)
2024: Price drops to $200/share = $20,000 value (still 100% profit)

YOUR CHOICES:
- Hold: Keep waiting for price to rise
- Sell: Lock in your $10,000 profit
- Average down: Buy more at lower prices

RISK VS. REWARD:
High-growth stocks (startups): Big gains possible but high risk
Stable stocks (utilities, banks): Smaller gains but more predictable
Dividends: Steady income but slower growth

The key: Diversify (own many stocks) to reduce risk.`,
        keyPoints: [
          "Stock price = intersection of supply and demand",
          "Prices move based on company performance and news",
          "Make money via capital gains or dividends",
          "Diversification reduces risk",
        ],
      },
      {
        id: "if3",
        title: "Compound Interest Magic",
        duration: "14 min",
        description: "How small investments grow exponentially over time",
        content: `Compound interest is called the 8th Wonder of the World. Here's why.

THE POWER OF COMPOUND INTEREST:
Instead of earning 10% once, you earn 10% on your original investment AND on the gains.

SIMPLE EXAMPLE:
Year 1: Start with $1,000 at 10% annual return = $100 gain → $1,100
Year 2: $1,100 at 10% = $110 gain → $1,210
Year 3: $1,210 at 10% = $121 gain → $1,331
Year 4: $1,331 at 10% = $133 gain → $1,464
Year 5: $1,464 at 10% = $146 gain → $1,610

Your money grew 61% in 5 years just from compounding!

THE FORMULA:
Future Value = Principal × (1 + rate)^years

THE POWER OF TIME:
$10,000 invested at 8% annual return:
- After 10 years: $21,589
- After 20 years: $46,610
- After 30 years: $100,627
- After 40 years: $217,245

Even with lower 5% returns:
$10,000 over 40 years = $70,400

START EARLY ADVANTAGE:
Person A: Invests $5,000/year from age 20–30 (10 years) = $50,000 invested
Person B: Invests $5,000/year from age 30–40 (10 years) = $50,000 invested

Both earn 8% average annual return.

At age 65:
Person A: ~$1,400,000 (started at 20!)
Person B: ~$490,000 (started at 30!)

Person A invested less money but started earlier = almost 3X more money!

COMPOUND INTEREST IN STOCKS:
Tesla investor from 2015–2024:
$10,000 initial investment grew to $500,000+
That's 50x return!

RULES FOR MAXIMUM COMPOUNDING:
1. Start early (even $100/month matters)
2. Stay invested long-term (20+ years)
3. Keep investing (add more money regularly)
4. Don't panic sell during crashes
5. Reinvest dividends (compound grows faster)

REAL WORLD EXAMPLE - 401(k):
A 25-year-old invests $500/month in a 401(k) at 7% average return:
- By age 65: $1.2 million
- They only contributed $240,000
- The market gave them $960,000 free money

That's the magic of time + compounding.`,
        keyPoints: [
          "Compound interest = earning returns on your returns",
          "Starting early matters more than investing a lot",
          "$10k at 8% = $217k after 40 years",
          "Time is your greatest investing asset as a teenager",
        ],
      },
      {
        id: "if4",
        title: "Your First Paper Trade",
        duration: "20 min",
        description: "Practice trading stocks with virtual money",
        content: `Now it's time to practice with real data but fake money: paper trading.

WHAT IS PAPER TRADING?
Simulated stock trading using real market prices but virtual money. Perfect for learning without risking real cash.

HOW LLM'S PAPER TRADING WORKS:
1. You start with $100,000 in virtual cash
2. Search for real stocks (Apple, Tesla, Microsoft, etc.)
3. Buy or sell shares at real current prices
4. Track your portfolio performance
5. Learn what works before risking real money

FIRST TRADE STRATEGY:
For your first trade, pick a company you know:
- Apple (AAPL): Phone/computer maker
- Microsoft (MSFT): Software/cloud provider
- Amazon (AMZN): E-commerce/cloud
- Google/Alphabet (GOOGL): Search engine/AI

DON'T PICK:
- Penny stocks (super cheap, super risky)
- Random stocks you know nothing about
- Everything at once

YOUR FIRST ORDER:
Let's say Apple is trading at $150/share.

Option 1 - Conservative:
- Buy 10 shares = $1,500
- See how this company performs
- Get comfortable with the platform

Option 2 - Aggressive:
- Buy 50 shares = $7,500
- Higher risk, higher potential reward

WHAT TO TRACK AFTER BUYING:
- Entry price: $150/share
- Current price: Changes daily
- Gain/loss: Difference between entry and current
- Total portfolio value: Cash + holdings

WHEN TO SELL:
Good reasons to sell:
- Your thesis changed (company fundamentals worsened)
- Price target reached (you wanted 20% return)
- Portfolio rebalancing (too much in one stock)
- You learned what you needed

Bad reasons to sell:
- Price dropped 5% (short-term noise)
- Panic because market is down
- You need the money (don't invest money you need)

MISTAKES TO AVOID:
1. Panic selling: Don't sell just because price drops
2. Revenge trading: Don't overtrade after a loss
3. Following tips: Do your own research
4. Timing the market: Long-term beats short-term trading
5. All-in: Diversify across multiple stocks

YOUR PAPER TRADING GOAL:
By end of course:
- Make 3–5 trades
- Understand what worked and why
- Build confidence for real investing later
- Prove you understand market basics

After paper trading practice, you'll be ready to:
- Understand your real investment options
- Feel confident starting with real money (if desired)
- Know how to research before buying
- Manage emotions when markets move`,
        keyPoints: [
          "Paper trading uses real prices but fake money",
          "Perfect for practice before real investing",
          "Start with companies you understand",
          "Track entry price and current price",
        ],
      },
    ],
  },
  {
    id: "advanced-wealth",
    tier: "19+",
    title: "Advanced Wealth Building",
    shortDescription: "Retirement, credit, and career-linked financial planning.",
    fullDescription:
      "Master tax-advantaged accounts, credit management, and long-term wealth strategies for building generational wealth.",
    icon: "🏦",
    lessons: [
      {
        id: "aw1",
        title: "401(k) & IRAs Explained",
        duration: "18 min",
        description: "Tax-advantaged retirement accounts that build wealth",
        content: `A 401(k) and IRA are the two most powerful wealth-building tools available to working adults. Here's what you need to know.

WHAT IS A 401(k)?
A 401(k) is a retirement account offered by employers where you contribute pre-tax money that grows tax-free until retirement.

KEY FEATURES:
- Employer match: Many employers match 3–6% of contributions
- Pre-tax: Reduces your taxable income this year
- Tax-deferred growth: No taxes until you withdraw (usually age 59.5)
- Contribution limits: $23,500/year (2024)
- Vesting: You may need to work X years to get full match

EXAMPLE:
You earn $60,000/year.
Your employer matches 100% up to 3% of salary.
You contribute 3% = $1,800/year
Employer contributes = $1,800/year
Total = $3,600/year into your retirement

That's FREE money from your employer!

WHAT IS AN IRA?
IRA = Individual Retirement Account (not employer-sponsored)

Two main types:

TRADITIONAL IRA:
- Pre-tax contributions (tax deduction this year)
- Money grows tax-deferred
- Withdraw at 59.5, pay income taxes then
- Required Minimum Distributions (RMDs) at age 73
- Good if: You're in high tax bracket now, expect lower taxes in retirement

ROTH IRA:
- After-tax contributions (no deduction this year)
- Money grows TAX-FREE forever
- Withdraw anytime after age 59.5 (no taxes!)
- No RMDs (you decide when to withdraw)
- Good if: You're young (decades of tax-free growth ahead)

CONTRIBUTION LIMITS:
- 2024: $7,000/year per IRA
- Age 50+: Additional $1,000 "catch-up"

THE POWER OF TAX-ADVANTAGED ACCOUNTS:
Regular brokerage account:
- $10,000 at 8% annual return
- After 30 years: $100,627
- Taxes on gains: ~$15,000
- Net: $85,627

Roth IRA (tax-free):
- Same $10,000 at 8%
- After 30 years: $100,627
- Taxes: $0
- Net: $100,627 (15% more!)

STRATEGY FOR MAXIMUM WEALTH:
1. Contribute to 401(k) up to employer match (free money)
2. Max out Roth IRA ($7,000/year)
3. Max out 401(k) ($23,500/year if possible)
4. Invest extra in taxable brokerage account
5. Repeat for 40+ years

A 25-year-old starting this path:
- $10,000/year to retirement accounts
- 7% average return
- By age 65: ~$2.2 million
- Most of it tax-free or tax-deferred!

COMMON MISTAKES:
- Not taking employer match (leaving free money on table)
- Withdrawing early (10% penalty + taxes)
- Choosing overly conservative investments
- Panic selling during downturns
- Not starting until age 40`,
        keyPoints: [
          "401(k) = employer retirement account with tax benefits",
          "Employer match is free money—always contribute enough",
          "Roth IRA = tax-free growth forever (best for young people)",
          "Max retirement account contributions for best results",
        ],
      },
      {
        id: "aw2",
        title: "Credit Scores & Debt",
        duration: "16 min",
        description: "Understanding credit and managing debt strategically",
        content: `Your credit score is a number (300–850) that represents your reliability as a borrower. It impacts everything from mortgage rates to job opportunities.

WHAT IS A CREDIT SCORE?
A calculation based on:
- Payment history (35%): Do you pay on time?
- Credit utilization (30%): How much of your credit limit do you use?
- Length of credit history (15%): How long have you had credit?
- Credit mix (10%): Cards, loans, mortgages (variety)
- New inquiries (10%): How many times you've applied recently

CREDIT SCORE RANGES:
- 300–579: Poor (likely to be denied)
- 580–669: Fair (high interest rates)
- 670–739: Good (approved, decent rates)
- 740–799: Very good (better rates)
- 800–850: Excellent (best rates available)

WHY IT MATTERS:
Your credit score affects:
- Mortgage rates: 750+ vs. 650 = $100,000+ difference over 30 years
- Car loan rates: Can differ by 4–8%
- Credit card rates: High rates = debt spiral
- Job opportunities: Employers check credit
- Insurance rates: Higher score = lower premiums
- Apartment rental: Landlords check credit

HOW TO BUILD EXCELLENT CREDIT:
1. Get a credit card (even $500 limit)
2. Charge small purchases (groceries, gas)
3. Pay full balance every month (no interest)
4. Repeat for 6–12 months
5. Credit score steadily rises

CREDIT UTILIZATION:
- $500 limit, use $500 = 100% utilization (bad)
- $500 limit, use $50 = 10% utilization (good)
- Aim for under 30% utilization

DEBT STRATEGY:
Good debt vs. bad debt:

GOOD DEBT:
- Mortgage: Builds home equity, tax deductible
- Student loans: Invest in earning power
- Business loan: Generates revenue
- Rate: 3–7% (lower than income growth)

BAD DEBT:
- Credit card: 18–25% interest (destroys wealth)
- Payday loans: 400%+ interest (predatory)
- Car loans on luxury cars: Depreciating asset
- Rate: 15%+ or on depreciating assets

DEBT PAYOFF STRATEGIES:

AVALANCHE METHOD (Most efficient):
- Pay minimums on all debts
- Attack highest interest rate debt with extra money
- Mathematically saves most interest

SNOWBALL METHOD (Psychologically satisfying):
- Pay minimums on all debts
- Attack smallest balance with extra money
- Quick wins feel good, build momentum

THE DEBT SPIRAL:
Credit card at 20% APR:
- $10,000 balance
- Minimum payment (2–3%): $200–$300
- If you only pay minimum: 5+ years to pay off
- Total paid: $13,000+ (30% more!)

THE CREDIT BUILDING TIMELINE:
Age 21: Open first credit card (0.1% utilization, on-time payments)
Age 22: Score climbs to 700+ (good range)
Age 24: Multiple cards, history shows consistency
Age 25: Score likely 750+ if payments always on time
Age 30: History of 9+ years = excellent score (800+)

PROTECTING YOUR SCORE:
- Never miss a payment (largest factor)
- Keep balances low (under 30%)
- Don't close old accounts (history matters)
- Limit new applications (multiple hard inquiries hurt)
- Monitor for fraud/errors`,
        keyPoints: [
          "Credit score = borrowing reliability (300–850)",
          "Payment history matters most (35%)",
          "Low utilization (under 30%) builds better scores",
          "Avoid high-interest debt; use credit strategically",
        ],
      },
      {
        id: "aw3",
        title: "Tax-Advantaged Accounts",
        duration: "22 min",
        description: "Maximizing tax efficiency across investment accounts",
        content: `Beyond 401(k)s and IRAs, here are other powerful tax-advantaged accounts.

HSA (HEALTH SAVINGS ACCOUNT):
The triple-tax-advantage account:
- Tax deduction: Contributions reduce taxable income
- Tax-free growth: Earnings compound tax-free
- Tax-free withdrawals: If used for medical expenses

Contribution limits (2024):
- Individual: $4,150/year
- Family: $8,300/year

Can invest HSA funds (not just use for immediate costs):
- Let it grow, reimburse medical costs out of pocket
- By age 65, you have $200k–$500k in tax-free medical account
- After 65, can withdraw for any reason (like IRA but with fewer taxes)

ADVANTAGE: Best account for young, healthy people who rarely use medical benefits.

529 EDUCATION SAVINGS PLAN:
Save for education tax-free:
- Contributions not tax deductible (but grow tax-free)
- Withdrawals tax-free if used for education
- Can cover tuition, books, room & board, computers
- Unused funds: Can now transfer to beneficiary's Roth IRA ($35,000 lifetime)

How it works:
- Parent opens 529 plan
- Contributes money (after-tax)
- Invests in stock/bond portfolios
- Grows tax-free for 15–20 years
- Withdrawals tax-free for college

Example:
Age 5: Parent opens 529, contributes $5,000/year for 13 years = $65,000
Age 18: Account worth $150,000 (grew tax-free!)
At college: Withdraw $150,000 tax-free for tuition
SAVED: ~$30,000 in taxes

DEPENDENT COVERDELL ESA:
Similar to 529 but:
- Smaller contribution limit ($2,000/year)
- More investment flexibility
- Can use for K-12 private school
- Account must be used by age 30

BACKDOOR ROTH:
For high earners who can't directly contribute to Roth IRA:

The strategy:
1. Contribute to Traditional IRA (non-deductible, after-tax)
2. Immediately convert to Roth IRA
3. No taxes (already paid with after-tax money)
4. Now have Roth money growing tax-free

Allows high earners to get Roth benefits despite income limits.

MEGA BACKDOOR ROTH:
If your 401(k) allows after-tax contributions:
- Contribute $69,000/year after-tax
- Convert to Roth IRA
- Massive Roth accumulation for high earners

TAX-LOSS HARVESTING (Advanced):
In taxable brokerage accounts:
1. Realize losses to offset gains/income
2. Immediately rebuy similar (not identical) investment
3. Zero impact on portfolio, reduce taxes

Example:
- Bought stock A for $10,000, now worth $8,000
- Sell at $8,000 loss (claim $2,000 loss)
- Immediately buy similar stock B
- Portfolio unchanged, tax-deferred
- Use $2,000 loss to offset gains/income

ESTATE TAX CONSIDERATIONS:
- Annual gift tax exclusion: $18,000/person (2024)
- Lifetime exemption: $13.61 million (2024)
- Pay life insurance tax-efficiently
- Set up trusts for large estates

THE WEALTH BUILDER'S ACCOUNT STRATEGY:
Age 25–35:
- Max out Roth IRA ($7,000/year)
- Contribute 401(k) up to employer match
- HSA (if high-deductible plan)
- Taxable brokerage for extra savings

Age 35–50:
- Max 401(k) + employer match
- Max Roth IRA ($7,000/year or backdoor)
- Max HSA
- 529 for kids' education
- Taxable brokerage

Age 50–65:
- Max 401(k) with catch-up ($30,500/year)
- Max IRA with catch-up ($8,000/year)
- Max HSA with catch-up
- Tax-loss harvest in taxable accounts
- Roth conversions (pre-65 strategy)

By age 65 with this strategy:
- Retirement accounts: $2–3 million+
- Most in tax-advantaged form
- Massive tax savings vs. regular investing`,
        keyPoints: [
          "HSA = triple-tax-advantaged (best for young people)",
          "529 plans = tax-free education savings",
          "Backdoor Roth = way for high earners to get Roth benefits",
          "Tax-loss harvesting = reduce taxes without changing portfolio",
        ],
      },
      {
        id: "aw4",
        title: "Building Long-Term Wealth",
        duration: "25 min",
        description: "Strategies for generational wealth and financial independence",
        content: `Building wealth isn't about one big win—it's about compound returns over decades. Here's the complete strategy.

THE 7 PILLARS OF WEALTH:

1. EARN
- Build valuable skills
- Increase income faster than inflation
- Career development
- Side income

2. SAVE
- Live below your means
- Automate savings
- Track net worth
- Emergency fund (6 months expenses)

3. INVEST
- Tax-advantaged accounts first
- Diversification (index funds)
- Long-term mindset
- Reinvest dividends

4. REDUCE TAXES
- 401(k), IRA contributions
- Tax-loss harvesting
- Charitable giving
- Strategic account placement

5. MANAGE DEBT
- Use "good debt" strategically
- Avoid high-interest debt
- Build credit score
- Refinance when rates drop

6. PROTECT
- Insurance (health, auto, home, liability)
- Emergency fund
- Diversification
- Estate planning

7. GIVE
- Generosity compounds returns (karma/psychology)
- Tax-deductible giving
- Family wealth transfer
- Creates meaning

THE WEALTH EQUATION:
Wealth = (Income - Expenses) × (Compound Return Rate)

Changing any variable dramatically changes outcome:

Scenario A: $50k income, $40k expenses, 7% returns
- Saves $10,000/year
- After 40 years: ~$1.4 million

Scenario B: $50k income, $30k expenses, 7% returns
- Saves $20,000/year
- After 40 years: ~$2.8 million (2X!)

Scenario C: $100k income, $50k expenses, 7% returns
- Saves $50,000/year
- After 40 years: ~$7 million

Small changes compound massively.

MILLIONAIRE TIMELINES:

Path 1: High income, aggressive saving
- $100k salary, save 50% ($50k/year)
- 7% returns
- Millionaire by age 36

Path 2: Moderate income, steady saving
- $60k salary, save 20% ($12k/year)
- 7% returns
- Millionaire by age 45

Path 3: Early start, patient approach
- $30k salary, save 20% ($6k/year)
- Starting at age 25
- 7% returns
- Millionaire by age 60

Path 4: High return focus (riskier)
- $30k salary, save $10k/year
- 12% returns (growth stocks)
- Millionaire by age 42
- But requires accepting volatility

THE MILLIONAIRE NEXT DOOR PROFILE:
Most millionaires:
- Didn't inherit wealth
- Have "boring" careers (plumbers, teachers, engineers)
- Live below their means
- Started saving early
- Never stopped compounding
- Drive modest cars
- Don't flaunt wealth
- Reinvest earnings

NOT about one big break—about consistency.

FINANCIAL INDEPENDENCE CONCEPTS:

FIRE (Financial Independence, Retire Early):
- 4% rule: Can withdraw 4% of savings/year indefinitely
- $1 million × 4% = $40,000/year (safe)
- $2 million × 4% = $80,000/year
- $5 million × 4% = $200,000/year

If you need $40,000/year to live, you need $1 million invested.

BARISTA FIRE:
- Build $500k invested
- Work part-time job ($20k/year)
- Investment income covers rest of expenses
- Much faster than full FIRE

COAST FIRE:
- Build $500k invested by age 40
- Stop investing
- Let it compound 25 years to $5 million
- Work flexible job (low pressure)
- Retire at 65 with $5 million

REAL ESTATE WEALTH:
Real estate accelerates wealth:
- Leverage: Use bank's money (30% down, finance 70%)
- Appreciation: 3–4% annual property value increase
- Cash flow: Rental income covers mortgage
- Tax benefits: Depreciation deduction

Example:
- Buy $300,000 property with $60,000 (20% down)
- Rent for $2,000/month = $24,000/year
- Mortgage + taxes + insurance: $15,000/year
- Net cash flow: $9,000/year
- Property appreciates 3%: $9,000/year growth
- Total wealth generation: $18,000/year

After 10 years:
- Paid down mortgage: ~$80,000
- Property appreciated: ~$100,000
- Rental income collected: $90,000 (some to mortgage)
- Net wealth from one property: $270,000+ from $60,000 initial

CAREER OPTIMIZATION:
Biggest wealth lever = income:

Get $10k raise:
- $10,000 × 50 years = $500,000 lifetime impact
- Plus tax benefits if through 401(k)
- Negotiate aggressively

Switch careers:
- Software engineer: $100k → $200k
- MBA gradiate: $60k → $120k+
- Specialized skills: $50k → $150k+

Side income:
- $5,000/year side business
- 7% returns over 40 years
- Grows to $700,000+

GENERATIONAL WEALTH:
How millionaires build family wealth:

Generation 1:
- Builds $1–2 million
- Teaches kids about money
- Creates estate plan

Generation 2:
- Receives inheritance
- Adds their own savings
- Grows to $5–10 million
- Real estate investments

Generation 3:
- Inherits $5–10 million
- Wealth-building habits embedded
- Grows to $25+ million
- Philanthropic focus

KEY HABITS OF WEALTHY PEOPLE:
1. Automate savings (pay yourself first)
2. Max tax-advantaged accounts
3. Read about investing annually
4. Rebalance portfolio yearly
5. Track net worth monthly
6. Negotiate salaries
7. Invest in self-education
8. Start side income early
9. Stay married/partner (combines incomes)
10. Avoid lifestyle inflation

YOUR 40-YEAR WEALTH PROJECTION:
Age 25: Start with $0, save $10k/year, 7% returns
- Age 35: $144,000
- Age 45: $516,000
- Age 55: $1,267,000
- Age 65: $2,746,000

It works. Consistency matters more than genius.`,
        keyPoints: [
          "Wealth = (Income - Expenses) × (Investment Return) over time",
          "Small income increases compound to hundreds of thousands",
          "FIRE/Coast FIRE make financial independence possible",
          "Real estate amplifies returns through leverage and tax benefits",
        ],
      },
    ],
  },
];

export function getProgress(userId: string, courseId: string): string[] {
  if (typeof window === "undefined") return [];
  const key = `academy_progress_${userId}_${courseId}`;
  const stored = localStorage.getItem(key);
  return stored ? JSON.parse(stored) : [];
}

export function saveProgress(userId: string, courseId: string, lessonIds: string[]): void {
  if (typeof window === "undefined") return;
  const key = `academy_progress_${userId}_${courseId}`;
  localStorage.setItem(key, JSON.stringify(lessonIds));
}

export function getCourse(id: string): Course | undefined {
  return ACADEMY_COURSES.find((c) => c.id === id);
}

export function getCourseTier(tier: CourseTier): string {
  const tiers = {
    "8-13": "Ages 8–13",
    "14-18": "Ages 14–18",
    "19+": "Ages 19+",
  };
  return tiers[tier];
}
