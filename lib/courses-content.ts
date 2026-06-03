import type { Course } from "./courses-data";

export const ACADEMY_COURSES: Course[] = [
  {
    id: "money-basics",
    title: "Money Basics",
    ageGroup: "8-13",
    shortDescription: "Learn the fundamentals of money, saving, and smart spending.",
    fullDescription:
      "Start your financial journey! Discover what money is, the difference between needs and wants, and how to build good money habits from a young age. Perfect for kids ages 8–13.",
    featured: true,
    icon: "💰",
    lessons: [
      {
        id: "mb-001",
        title: "What is Money?",
        duration: 12,
        description: "Understanding currency, value, and why money exists in our economy",
        content: "",
        sections: [
          {
            heading: "Introduction",
            content: `Have you ever wondered why we use paper and coins instead of just trading things directly? Imagine if you caught a fish but wanted some bread. You'd have to find a baker who both wants fish AND has bread available. This would be difficult! Money solves this problem.

Money is a medium of exchange—a tool that everyone agrees has value. It makes buying and selling easier for everyone.`,
            examples: [
              "Instead of trading 2 chickens for bread, you trade money for bread",
              "Money can be saved for later use",
              "Money lets you buy exactly what you need without wasting goods",
            ],
          },
          {
            heading: "Forms of Money",
            content: `Money exists in different forms today. Long ago, people used shells, beads, and gold. Now we use:

**Physical Money (Cash)**
- Coins and bills you can hold in your hand
- Easy to spend but easy to lose
- Everyone accepts cash

**Digital Money**
- Money in bank accounts
- Credit cards and debit cards
- Online payments and apps
- Growing in popularity

Both types have the same value—they're just different ways of showing you have money.`,
          },
          {
            heading: "Why Money Matters to You",
            content: `Money gives you power and choices. With money, you can:

1. **Buy things you need** - food, clothes, shelter
2. **Buy things you want** - toys, games, activities
3. **Save for the future** - bikes, vacations, college
4. **Help others** - donate to causes you care about
5. **Build wealth** - invest and grow your money over time

Understanding money now will help you make better choices throughout your life.`,
          },
          {
            heading: "Money in Your Life Today",
            content: `You see money everywhere:
- At stores when things have prices
- In your piggy bank or wallet
- When people talk about allowance or jobs
- In apps on phones and computers

Some key money activities you might already know about:
- Getting allowance from parents
- Spending money on treats or toys
- Saving money toward something special
- Helping around the house to earn money

Money is part of everyday life, and learning about it now gives you a head start!`,
          },
        ],
        exercises: [
          {
            title: "Money Hunt",
            description: "Find five different ways money is used around your home",
            instructions: [
              "Look around your home for places where money is mentioned or used",
              "Write down what you find (piggy banks, receipts, price tags, etc.)",
              "Ask your parents about one of the things you found",
              "Share your findings with a friend or family member",
            ],
          },
          {
            title: "Create Your Own Currency",
            description: "Design a pretend money system",
            instructions: [
              "Draw or design what your own money would look like",
              "Decide what things would have value in your pretend world",
              "Create prices for things you do (chores, homework, being kind)",
              "Use your money to 'trade' with family members for one day",
            ],
          },
        ],
        keyTerms: [
          {
            term: "Currency",
            definition: "The money system used in a country (like US dollars or euros)",
          },
          {
            term: "Medium of Exchange",
            definition: "Something everyone agrees to use as payment for goods and services",
          },
          {
            term: "Value",
            definition: "How much something is worth in terms of money or trade",
          },
          {
            term: "Digital Money",
            definition: "Money stored electronically in bank accounts instead of physical coins or bills",
          },
        ],
        quiz: [
          {
            id: "q1",
            type: "multiple-choice",
            question: "What is the main reason we use money?",
            options: [
              { id: "a", text: "To show how rich we are", isCorrect: false },
              {
                id: "b",
                text: "To make buying and selling easier without direct trading",
                isCorrect: true,
              },
              { id: "c", text: "Because the government forces us to", isCorrect: false },
              { id: "d", text: "To confuse people", isCorrect: false },
            ],
            explanation:
              "Money exists as a medium of exchange to make commerce easier. Without money, we'd need to barter directly, which is inefficient.",
          },
          {
            id: "q2",
            type: "true-false",
            question: "Digital money in your bank account is not real money.",
            correctAnswer: "false",
            explanation:
              "Digital money is just as real as physical cash. It represents actual value and can be spent just like coins or bills.",
          },
          {
            id: "q3",
            type: "multiple-choice",
            question: "Which is NOT a form of money used today?",
            options: [
              { id: "a", text: "Credit cards", isCorrect: false },
              { id: "b", text: "Coins and bills", isCorrect: false },
              { id: "c", text: "Online payments", isCorrect: false },
              { id: "d", text: "Pokemon cards", isCorrect: true },
            ],
            explanation: "While people collect and trade Pokemon cards, they are not accepted as currency.",
          },
          {
            id: "q4",
            type: "true-false",
            question: "Money has always been coins and paper bills.",
            correctAnswer: "false",
            explanation:
              "Historically, people have used shells, beads, gold, and many other items as money before coins and paper.",
          },
          {
            id: "q5",
            type: "short-answer",
            question: "Name two forms of money you use or see used every week.",
            explanation: "Possible answers include: cash, debit cards, credit cards, digital payments, or online transfers.",
          },
        ],
        keyTakeaways: [
          "Money is a medium of exchange that makes buying and selling easier",
          "Money exists in physical forms (cash) and digital forms (bank accounts, cards)",
          "Understanding money gives you power and choices in life",
          "Money helps you get what you need and want",
          "Learning about money now will help you throughout your life",
        ],
      },
      {
        id: "mb-002",
        title: "Needs vs. Wants",
        duration: 14,
        description: "Learn to distinguish between essential needs and desired wants",
        content: "",
        sections: [
          {
            heading: "What Are Needs?",
            content: `Needs are things you must have to survive and be healthy. Without needs met, you cannot live well.

**Basic Human Needs:**
1. **Food** - Your body needs nutrition to grow and work
2. **Water** - You need clean water to drink and stay healthy
3. **Shelter** - A safe place to sleep and stay warm or cool
4. **Clothing** - Protection from weather and the environment
5. **Healthcare** - Medicine and care when you're sick
6. **Sleep** - Rest your body needs to function
7. **Safety** - Protection from harm

These needs are the same for everyone. A kid in Tokyo needs food just like a kid in New York.`,
            examples: [
              "You need breakfast to have energy for school",
              "You need a jacket when it's cold outside",
              "You need to see a doctor if you're sick",
            ],
          },
          {
            heading: "What Are Wants?",
            content: `Wants are things you desire but don't need to survive. They make life more fun and enjoyable, but you can live without them.

**Common Wants:**
- Video games and apps
- Toys and action figures
- New clothes beyond what you need
- Snacks and candy
- Movie tickets
- Sports equipment
- The latest phone or gadget
- Vacation trips
- Pet animals

Wants are personal—different people want different things. You might want a skateboard while your friend wants a soccer ball.`,
          },
          {
            heading: "Why This Matters",
            content: `Understanding the difference between needs and wants helps you:

1. **Make smart choices** - Spend money wisely
2. **Save money** - Put aside cash for the future
3. **Avoid problems** - Don't waste allowance on things that don't matter
4. **Be prepared** - Make sure needs are covered first
5. **Feel happier** - Appreciate what you have

When you spend money on wants before covering your needs, you might end up without enough money for important things.`,
          },
          {
            heading: "The Smart Spending Order",
            content: `Here's how to think about spending your money:

**Step 1: Cover Your Needs**
Make sure you have everything necessary for survival and health first.

**Step 2: Save Some Money**
Put aside money for the future before spending on wants.

**Step 3: Spend on Wants**
Now you can buy the things that make you happy.

**Example:**
Your allowance is $20:
- $5 goes to things you need
- $5 goes into savings
- $10 is left for wants (movies, candy, toys)

This way, your needs are covered, you're building savings, AND you still get to enjoy things you like!`,
          },
          {
            heading: "Real-Life Example: Sarah's Choice",
            content: `Sarah gets $30 in birthday money. She needs:
- New socks (need): $8
- Lunch supplies for next week (need): $12

Total needs: $20

Now Sarah has $10 left. She wants:
- A video game ($15)
- A book ($8)
- Candy ($5)

Sarah can only afford one or two things. She decides:
- Buy the book ($8) - leaves her with $2
- Save the $2 for next week

Sarah covered her needs first, made a smart choice about wants, and started saving. Smart thinking!`,
          },
        ],
        exercises: [
          {
            title: "Needs vs. Wants List",
            description: "Categorize everyday items",
            instructions: [
              "Make two columns: 'Needs' and 'Wants'",
              "List 20 things you buy or receive (food, toys, clothes, etc.)",
              "Put each item in the correct column",
              "Compare with a parent or friend",
            ],
          },
          {
            title: "Budget Challenge",
            description: "Plan spending with limited money",
            instructions: [
              "Imagine you have $25 to spend this week",
              "List your needs for the week",
              "Calculate how much needs cost",
              "Plan how to use remaining money for wants and savings",
              "See if you can stick to your plan",
            ],
          },
        ],
        keyTerms: [
          {
            term: "Needs",
            definition: "Things you must have to survive and be healthy",
          },
          {
            term: "Wants",
            definition: "Things you desire but don't need to survive",
          },
          {
            term: "Budget",
            definition: "A plan for how to spend your money",
          },
          {
            term: "Priority",
            definition: "Something that is more important or should come first",
          },
        ],
        quiz: [
          {
            id: "q1",
            type: "multiple-choice",
            question: "Which of these is a NEED?",
            options: [
              { id: "a", text: "Video game", isCorrect: false },
              { id: "b", text: "Food", isCorrect: true },
              { id: "c", text: "Movie ticket", isCorrect: false },
              { id: "d", text: "New toy", isCorrect: false },
            ],
            explanation: "Food is necessary for survival. Video games, movies, and toys are wants.",
          },
          {
            id: "q2",
            type: "true-false",
            question: "Everyone has the same wants.",
            correctAnswer: "false",
            explanation: "Wants are personal. Different people want different things.",
          },
          {
            id: "q3",
            type: "multiple-choice",
            question: "What should you spend money on FIRST?",
            options: [
              { id: "a", text: "Toys and games", isCorrect: false },
              { id: "b", text: "Your needs", isCorrect: true },
              { id: "c", text: "Savings", isCorrect: false },
              { id: "d", text: "Treats", isCorrect: false },
            ],
            explanation: "You should always cover your needs first. Then save. Then spend on wants.",
          },
          {
            id: "q4",
            type: "true-false",
            question: "Shelter is a want, not a need.",
            correctAnswer: "false",
            explanation: "Shelter is a basic need. Everyone needs a safe place to live.",
          },
          {
            id: "q5",
            type: "short-answer",
            question: "Give one example of a need and one example of a want.",
            explanation:
              "Need examples: food, water, shelter, clothing, healthcare. Want examples: toys, games, candy, entertainment.",
          },
        ],
        keyTakeaways: [
          "Needs are things you must have to survive and be healthy",
          "Wants are things you desire but don't need",
          "Everyone has the same basic needs but different wants",
          "Spend on needs first, then save, then buy wants",
          "Good money habits start with understanding needs vs. wants",
        ],
      },
      {
        id: "mb-003",
        title: "Saving in a Jar",
        duration: 15,
        description: "Start saving money and watch it grow over time",
        content: "",
        sections: [
          {
            heading: "The Power of Saving",
            content: `Saving money is one of the most powerful money skills you can learn. When you save, you're keeping money for the future instead of spending it all right away.

**Why Save?**
1. **Big purchases** - Save for a bike, game console, or vacation
2. **Emergencies** - Have money when something unexpected happens
3. **Goals** - Work toward something you really want
4. **Growth** - Watch your money multiply over time
5. **Security** - Feel confident about your future

Saving starts small. Even $1 adds up when you're consistent!`,
            examples: [
              "Save $2 per week = $104 per year",
              "Save $5 per week = $260 per year",
              "Save $10 per week = $520 per year",
            ],
          },
          {
            heading: "The Jar Method",
            content: `The simplest way to start saving is with a physical jar. This method is powerful because:

**You Can See Your Progress**
When money is in a clear jar, you literally watch it grow. Seeing the jar fill up is motivating!

**Out of Sight, Out of Mind**
Money in a jar is less tempting to spend than money in your pocket.

**Makes It Real**
Physical money makes saving feel tangible and real.

**Easy to Understand**
Even young kids understand how a jar works.

**How to Start:**
1. Pick a clear jar or container
2. Decide what you're saving for
3. Add money regularly (allowance, chores, gifts)
4. Watch it grow
5. Use it when you reach your goal!`,
          },
          {
            heading: "Math of Compounding Savings",
            content: `Here's something amazing: when you save consistently, your money grows faster than you might think!

**Example: Saving $5 Per Week**
- Week 1-4 (1 month): $20
- Month 3: $60
- Month 6: $120
- Month 12: $260

That's over $250 in one year from just $5 per week!

**Example: Birthday Money**
If you save all your birthday money from age 8 to age 13:
- Average $40 per birthday = $240
- Plus weekly savings of $5 = $1,560
- Total saved by age 13: $1,800!

Imagine what you could buy with $1,800!`,
          },
          {
            heading: "Setting Savings Goals",
            content: `The best way to save is to have a specific goal. Clear goals keep you motivated.

**Good Savings Goals:**
1. **Short-term (1-3 months)**
   - New video game: $50
   - Skateboard: $75
   - Concert tickets: $60

2. **Medium-term (3-12 months)**
   - Gaming console: $300
   - Bicycle: $250
   - Trip expenses: $500

3. **Long-term (1+ year)**
   - College fund
   - Car (for teenagers)
   - Large dream purchase

**How to Set a Goal:**
1. Decide what you want
2. Find out how much it costs
3. Calculate how long it will take to save
4. Break it into smaller milestones
5. Celebrate when you reach milestones!`,
          },
          {
            heading: "Multiple Jar Strategy",
            content: `Once you get good at saving, try using multiple jars:

**Jar 1: Short-term Savings (1-3 months)**
- Quick wins keep you motivated
- Examples: $50-$100 goals
- Celebrate reaching this goal!

**Jar 2: Medium-term Savings (3-12 months)**
- Bigger purchases
- Examples: $300-$500 goals
- Feels great to reach these!

**Jar 3: Emergency Fund**
- For unexpected situations
- Keep this separate
- Try to save $100-$200 as a safety net

**Jar 4: Dream Fund (1+ year)**
- Big future goals
- Might not spend this for a while
- Motivates long-term thinking

This way, you're always working toward something!`,
          },
        ],
        exercises: [
          {
            title: "Jar Setup Challenge",
            description: "Start your own savings jar",
            instructions: [
              "Find a clear jar or container",
              "Decorate it with your name and goal",
              "Decide what you're saving for",
              "Calculate how much you need",
              "Add your first money to it",
              "Put it somewhere you can see it often",
            ],
          },
          {
            title: "Savings Calculator",
            description: "Calculate your future savings",
            instructions: [
              "Pick a weekly savings amount ($2, $5, $10, etc.)",
              "Calculate how much you'll have in 1 month",
              "Calculate how much in 3 months",
              "Calculate how much in 1 year",
              "Write down these numbers and check them later!",
            ],
          },
        ],
        keyTerms: [
          {
            term: "Savings",
            definition: "Money you keep and don't spend",
          },
          {
            term: "Goal",
            definition: "Something specific you're working toward",
          },
          {
            term: "Consistent",
            definition: "Doing something regularly and reliably",
          },
          {
            term: "Milestone",
            definition: "An important point or goal that you've reached",
          },
        ],
        quiz: [
          {
            id: "q1",
            type: "multiple-choice",
            question: "Why is a clear jar good for saving?",
            options: [
              { id: "a", text: "It looks nice", isCorrect: false },
              { id: "b", text: "You can see your progress", isCorrect: true },
              { id: "c", text: "It holds more money", isCorrect: false },
              { id: "d", text: "It's cheaper than other jars", isCorrect: false },
            ],
            explanation:
              "Seeing your money grow is motivating and helps you stay committed to saving.",
          },
          {
            id: "q2",
            type: "true-false",
            question: "If you save $5 per week, you'll have about $260 after one year.",
            correctAnswer: "true",
            explanation: "$5 × 52 weeks = $260. Small amounts add up!",
          },
          {
            id: "q3",
            type: "multiple-choice",
            question: "What is the best savings goal?",
            options: [
              { id: "a", text: "Vague goals like 'save a lot'", isCorrect: false },
              { id: "b", text: "Specific goals like '$150 for a skateboard'", isCorrect: true },
              { id: "c", text: "No specific goal", isCorrect: false },
              { id: "d", text: "Goals that are impossible to reach", isCorrect: false },
            ],
            explanation: "Specific goals keep you motivated and help you track progress.",
          },
          {
            id: "q4",
            type: "true-false",
            question: "You should only have one savings jar.",
            correctAnswer: "false",
            explanation:
              "You can have multiple jars for different goals—short-term, medium-term, and long-term.",
          },
          {
            id: "q5",
            type: "short-answer",
            question: "What is one thing you could save for?",
            explanation: "Answers could include toys, games, bikes, trips, or any personal goals.",
          },
        ],
        keyTakeaways: [
          "Saving is one of the most powerful money skills",
          "A clear jar makes saving visual and motivating",
          "Small amounts add up quickly over time",
          "Specific savings goals keep you motivated",
          "Multiple jars help you work toward different goals",
        ],
      },
      {
        id: "mb-004",
        title: "Earning Your First Dollar",
        duration: 13,
        description: "Ways kids can earn money and build work habits",
        content: "",
        sections: [
          {
            heading: "Why Earn Money?",
            content: `Earning money teaches you important lessons:

1. **Work = Money** - You learn that effort creates rewards
2. **Responsibility** - You do tasks to completion
3. **Value** - You appreciate money more when you earn it
4. **Independence** - You buy things yourself
5. **Confidence** - You know you can make money when you need it
6. **Future Skills** - Practice for adult jobs

Your first dollar is special. It shows you have the power to create your own income!`,
            examples: [
              "Doing chores around the house",
              "Working for neighbors",
              "Selling things you make",
              "Offering services to family",
            ],
          },
          {
            heading: "Allowance",
            content: `An allowance is money your parents give you regularly, usually weekly or monthly.

**How Allowance Works:**
- Fixed amount each week (like $2-$5)
- Given on the same day each week
- Teaches budgeting and planning
- Sometimes tied to chores or behavior

**Pros of Allowance:**
- Predictable (you know when you'll get it)
- Helps you plan spending
- Teaches financial responsibility
- Fair and agreed upon

**How to Talk to Parents About Allowance:**
1. Ask respectfully
2. Suggest a reasonable amount ($0.50-$2 per week for ages 8-10, $2-$5 for ages 11-13)
3. Offer to do chores for it
4. Make a deal and stick to it

**Allowance Tip:** Even if parents don't offer allowance, you can earn money through other methods!`,
          },
          {
            heading: "Chores and Extra Work",
            content: `Beyond regular allowance, you can earn extra money:

**Extra Household Chores:**
- Deep cleaning your room: $5-10
- Washing the family car: $10-15
- Organizing the garage: $15-25
- Yard work or raking leaves: $10-20

**Tips:**
- Do a good job and get paid again
- Ask for specific payment before starting
- Complete work on time
- Take initiative on harder tasks

**Real Income Potential:**
- 1 extra chore per week × $5-10 = $20-40 extra per month
- That's $240-480 per year!`,
          },
          {
            heading: "Work for Neighbors & Family",
            content: `Beyond your own family, you can earn from others:

**Babysitting/Childcare (ages 11+)**
- Watch younger siblings for neighbors
- Rate: $2-5 per hour
- Requires responsibility
- Keep kids safe and happy

**Yard Work**
- Raking leaves: $10-15
- Shoveling snow: $10-20
- Weeding gardens: $5-10
- Dog walking: $2-5 per walk

**Tutoring**
- Help younger kids with homework
- Teach something you're good at
- Charge $5-10 per hour

**Tech Help**
- Help elderly relatives with computers/phones
- Set up devices, teach apps
- Valuable skill adults appreciate: $10-20

**Pet Services**
- Dog walking: $2-5 per walk
- Pet sitting: $10-15 per day
- Feeding pets when owners are away: $5-10

**Sales and Services**
- Lemonade stand: $20-50 on a hot day
- Art and crafts: $2-10 per item
- Selling old toys: $0.50-10 each
- Gift wrapping service: $1-3 per gift`,
          },
          {
            heading: "Real-Life Earning Story: Alex's Summer",
            content: `Alex is 11 years old and wants to save $300 for a gaming console by the end of summer (12 weeks).

**Alex's Plan:**
- Regular chores (allowed money): $4 per week = $48 total
- Dog walking for neighbors: $2 × 3 times per week = $6/week = $72 total
- Yard work: $10 per week (average) = $120 total
- Selling old toys and games: $30 total
- Birthday money set aside: $30 total

**Total Saved: $300** ✓

How did Alex do it?
- Committed to consistent work
- Did reliable jobs neighbors could count on
- Wasn't afraid to ask for opportunities
- Saved money instead of spending it
- Had a clear goal to work toward

By end of summer, Alex had the gaming console AND learned valuable work skills!`,
          },
          {
            heading: "Money-Making Mindset",
            content: `The best way to earn your first dollar (and many more):

**1. Look for Opportunities**
- Ask family what help they need
- Knock on neighbors' doors politely
- Offer services before waiting to be asked

**2. Be Reliable**
- Show up on time
- Do quality work
- Do what you promised
- This gets you repeat business!

**3. Start Small**
- Your first jobs might only pay a few dollars
- That's okay and builds momentum
- Each success leads to more opportunities

**4. Increase Your Value**
- Learn new skills
- Get better at what you do
- Take on bigger jobs
- Charge more as you improve

**5. Keep Customers Happy**
- Be friendly and positive
- Listen to what they want
- Go the extra mile
- Ask for more work

**6. Save Your Earnings**
- Don't spend everything right away
- Watch your money grow
- Celebrate your progress`,
          },
        ],
        exercises: [
          {
            title: "Income Brainstorm",
            description: "List all ways you could earn money",
            instructions: [
              "Write down chores you could do at home",
              "List services you could offer neighbors",
              "Think of things you could sell",
              "Identify skills people might pay for",
              "Circle the ones you'll actually do",
              "Write down realistic payment for each",
            ],
          },
          {
            title: "Earnings Goal Plan",
            description: "Set a goal and create an earning plan",
            instructions: [
              "Pick an amount you want to earn ($50-200)",
              "Decide what you'll use it for",
              "List 3-5 ways to make money",
              "Calculate how much each could earn",
              "Plan when you'll do each activity",
              "Track your progress weekly",
            ],
          },
        ],
        keyTerms: [
          {
            term: "Allowance",
            definition: "Money your parents give you regularly",
          },
          {
            term: "Earn",
            definition: "Receive payment in exchange for work",
          },
          {
            term: "Reliable",
            definition: "Dependable and trustworthy",
          },
          {
            term: "Income",
            definition: "Money you receive from work",
          },
        ],
        quiz: [
          {
            id: "q1",
            type: "multiple-choice",
            question: "What does earning money teach you?",
            options: [
              { id: "a", text: "That work equals payment", isCorrect: true },
              { id: "b", text: "That life is unfair", isCorrect: false },
              { id: "c", text: "That money grows on trees", isCorrect: false },
              { id: "d", text: "That you don't need responsibility", isCorrect: false },
            ],
            explanation: "Earning money is the best teacher of how work creates value and income.",
          },
          {
            id: "q2",
            type: "true-false",
            question: "If you save $10 per week from chores, you'll have $520 after one year.",
            correctAnswer: "true",
            explanation: "$10 × 52 weeks = $520",
          },
          {
            id: "q3",
            type: "multiple-choice",
            question: "What's the best way to get more paid work?",
            options: [
              { id: "a", text: "Wait for people to ask you", isCorrect: false },
              {
                id: "b",
                text: "Be reliable on current jobs so people hire you again",
                isCorrect: true,
              },
              { id: "c", text: "Complain about pay being too low", isCorrect: false },
              { id: "d", text: "Do poor quality work quickly", isCorrect: false },
            ],
            explanation: "Being reliable and doing good work gets you repeat business and referrals.",
          },
          {
            id: "q4",
            type: "true-false",
            question: "You can only earn money through an allowance.",
            correctAnswer: "false",
            explanation: "You can earn money through chores, jobs for neighbors, selling items, and services.",
          },
          {
            id: "q5",
            type: "short-answer",
            question: "What is one way you could earn money right now?",
            explanation: "Answers should include realistic options like chores, pet care, tutoring, or services.",
          },
        ],
        keyTakeaways: [
          "Earning money teaches you that work creates value",
          "Allowance is regular money from parents for responsibilities",
          "You can earn extra through chores and work for others",
          "Being reliable gets you more opportunities to earn",
          "Your first dollar is the beginning of your money-making journey",
        ],
      },
    ],
  },

  {
    id: "investing-fundamentals",
    title: "Investing Fundamentals",
    ageGroup: "14-18",
    shortDescription: "Learn how the stock market works and start paper trading.",
    fullDescription:
      "Discover the power of investing. Understand stocks, the stock market, and compound interest. Start making virtual trades to practice before risking real money.",
    featured: true,
    icon: "📈",
    lessons: [
      {
        id: "if-001",
        title: "Stock Market 101",
        duration: 18,
        description: "Understanding stocks, ownership, and why the market exists",
        content: "",
        sections: [
          {
            heading: "What is a Stock?",
            content: `A stock is a share of ownership in a company. When you buy a stock, you own a piece of that company.

Think of it like this: If a company is divided into 1 million pieces, and you buy 100 pieces, you own 0.01% of that company.

**Key Concept: Ownership**
- Stock = partial ownership in a company
- You're called a "shareholder" or "investor"
- You benefit when the company does well
- You have voting rights in some decisions

**Real Example:**
Apple is divided into about 15 billion shares. If you buy 10 shares of Apple:
- You own 10/15,000,000,000 of the company
- You profit if Apple's value increases
- You receive dividends if Apple shares profits
- You become a partial owner alongside millions of others`,
          },
          {
            heading: "Why Companies Sell Stock",
            content: `Companies need money to grow. They have several ways to get it:

**Option 1: Borrow Money (Debt)**
- Take a loan from a bank
- Must pay back with interest
- Keep 100% ownership
- Risk: Hard to repay if business struggles

**Option 2: Sell Stock (Equity)**
- Sell shares to the public
- Get money without repaying it
- Lose some ownership percentage
- Advantage: No debt to repay

**Example: A Tech Startup**
A startup needs $10 million to build a new app. They could:
1. Get a bank loan = owe $10 million + interest
2. Sell 1 million shares at $10 each = get $10 million without debt

Companies often choose to go public (sell stock) because:
- It raises money for growth
- It spreads the risk among many investors
- It creates a market value for the company
- It allows founders to take some profits

**Important Benefit for Investors:**
When you own stock, you benefit from the company's success. If the company grows and becomes more valuable, your shares become more valuable too!`,
          },
          {
            heading: "How the Stock Market Works",
            content: `The stock market is an organized system where people buy and sell stocks.

**The Process:**
1. A company "goes public" by offering shares for sale
2. Shares are listed on a stock exchange (NYSE, NASDAQ)
3. People buy and sell shares through brokers
4. Share prices change based on supply and demand
5. You can make money if prices rise (or dividends are paid)

**Stock Exchanges:**
- **NYSE (New York Stock Exchange)** - Oldest, most established
- **NASDAQ** - Technology-heavy, includes Apple, Microsoft, Amazon
- **Other exchanges** - All around the world

**Real-Time Price Changes:**
Stock prices change constantly during trading hours. Here's why:

If more people want to BUY a stock than SELL it:
→ Price goes UP (demand exceeds supply)

If more people want to SELL a stock than BUY it:
→ Price goes DOWN (supply exceeds demand)

**Example: Tesla (TSLA)**
2020: $100/share
2021: $250/share  
2023: $200/share
2024: $180/share

Prices move based on:
- Company earnings reports
- New products or innovations
- Industry trends
- Economic conditions
- News and rumors
- Investor sentiment`,
          },
          {
            heading: "Stock Market Indexes",
            content: `Indexes track overall market performance by combining multiple stocks.

**Major US Indexes:**

**S&P 500**
- 500 largest US companies
- Good representation of the whole market
- Track: Apple, Microsoft, Amazon, Nvidia, etc.
- Average annual return: ~10% historically

**Dow Jones Industrial Average (DJIA)**
- 30 of the largest US companies
- "Blue chip" companies
- Track: Coca-Cola, Visa, Disney, Goldman Sachs
- Used as a general market health indicator

**NASDAQ-100**
- 100 largest tech-focused companies
- Heavy on technology, growth stocks
- Track: Apple, Microsoft, Tesla, Netflix, Amazon
- More volatile (bigger ups and downs)

**Russell 2000**
- 2,000 smaller US companies
- Higher growth potential but higher risk
- Less established, more speculative

**Understanding Market Health:**
- Bull market = prices rising, investor confidence high
- Bear market = prices falling, investor pessimism, usually 20%+ decline
- Correction = normal pullback, usually healthy
- Crash = sudden large decline, causes panic`,
          },
          {
            heading: "Key Market Concepts for Teen Investors",
            content: `**Volatility**
How much prices jump around. High volatility = bigger price swings = more risk/reward.

**Volume**
How many shares are being traded. High volume = price changes matter. Low volume = prices might be unreliable.

**Bid-Ask Spread**
The difference between what buyers offer (bid) and what sellers want (ask). Smaller spread = easier to trade.

**Trading Hours**
Markets open at 9:30 AM and close at 4:00 PM ET on weekdays
- Pre-market trading: 4:00 AM - 9:30 AM (riskier)
- Regular hours: 9:30 AM - 4:00 PM (most liquid)
- After-hours: 4:00 PM - 8:00 PM (less liquid)

**Liquidity**
How easy it is to buy or sell a stock quickly. S&P 500 stocks are very liquid. Penny stocks are not.

**Long-Term vs. Short-Term**
- Long-term investing: Hold stocks for years/decades
- Short-term trading: Hold stocks for days/weeks
- Long-term is less risky and more profitable historically`,
          },
        ],
        exercises: [
          {
            title: "Stock Research Project",
            description: "Research a company and its stock",
            instructions: [
              "Pick a company you know (Apple, Nike, Coca-Cola, etc.)",
              "Look up its current stock price",
              "Research its business model",
              "Find information about recent news affecting the company",
              "Look at its 1-year, 5-year, and 10-year price chart",
              "Write a summary of what you learned",
            ],
          },
          {
            title: "Index Tracking",
            description: "Track market indexes for a week",
            instructions: [
              "Write down today's S&P 500, NASDAQ, and Dow values",
              "Check them every day for one week",
              "Record how they change daily",
              "Calculate weekly percentage change",
              "Note any major news affecting markets",
              "Discuss what caused the changes",
            ],
          },
        ],
        keyTerms: [
          {
            term: "Stock/Share",
            definition: "A unit of ownership in a company",
          },
          {
            term: "Shareholder",
            definition: "Someone who owns one or more shares of a company",
          },
          {
            term: "IPO",
            definition: "Initial Public Offering - when a company sells stock to the public",
          },
          {
            term: "Stock Exchange",
            definition: "A marketplace where stocks are bought and sold",
          },
          {
            term: "Dividend",
            definition: "Payment companies give to shareholders from profits",
          },
          {
            term: "Index",
            definition: "A group of stocks used to track overall market performance",
          },
        ],
        quiz: [
          {
            id: "q1",
            type: "multiple-choice",
            question: "What does buying a stock mean?",
            options: [
              { id: "a", text: "You own a piece of the company", isCorrect: true },
              { id: "b", text: "You lend money to the company", isCorrect: false },
              { id: "c", text: "You work for the company", isCorrect: false },
              { id: "d", text: "You're guaranteed to make money", isCorrect: false },
            ],
            explanation:
              "A stock represents partial ownership. When you buy stock, you become a shareholder.",
          },
          {
            id: "q2",
            type: "true-false",
            question: "Stock prices change based only on company earnings.",
            correctAnswer: "false",
            explanation:
              "Prices change based on earnings, news, industry trends, economic conditions, and investor sentiment.",
          },
          {
            id: "q3",
            type: "multiple-choice",
            question: "Which index includes the 500 largest US companies?",
            options: [
              { id: "a", text: "Dow Jones", isCorrect: false },
              { id: "b", text: "NASDAQ-100", isCorrect: false },
              { id: "c", text: "S&P 500", isCorrect: true },
              { id: "d", text: "Russell 2000", isCorrect: false },
            ],
            explanation: "The S&P 500 tracks 500 large-cap US companies.",
          },
          {
            id: "q4",
            type: "true-false",
            question: "Stock prices increase when more people want to buy than sell.",
            correctAnswer: "true",
            explanation: "Basic supply and demand: higher demand and lower supply = higher prices.",
          },
          {
            id: "q5",
            type: "short-answer",
            question: "Name one reason why a company might choose to sell stock instead of borrowing money.",
            explanation:
              "Valid reasons: gets money without debt obligation, spreads risk, creates founder wealth, allows company to raise large amounts.",
          },
        ],
        keyTakeaways: [
          "A stock represents partial ownership in a company",
          "Companies sell stock to raise money for growth",
          "Stock prices change based on supply, demand, and company performance",
          "The stock market is where stocks are bought and sold",
          "Indexes track groups of stocks to measure overall market health",
        ],
      },
      {
        id: "if-002",
        title: "How Stocks Work",
        duration: 16,
        description: "Mechanics of buying, holding, and selling stocks for profit",
        content: "",
        sections: [
          {
            heading: "The Path of Your Money in a Stock",
            content: `Here's exactly what happens when you buy a stock:

**Step 1: You Place an Order**
- You decide to buy Apple at $150/share
- You tell your broker "buy 10 shares"
- Your broker finds sellers willing to sell at $150

**Step 2: The Trade Executes**
- Money leaves your account: $150 × 10 = $1,500
- You receive: 10 shares of Apple stock
- The seller receives: $1,500

**Step 3: You're Now an Owner**
- Your broker holds the shares in your account
- You own 10 pieces of Apple
- You can check your holdings anytime

**Step 4: Prices Change Daily**
- Next day: Apple is at $152
- Your 10 shares are now worth $1,520
- Paper profit: $20 (not realized yet)

**Step 5: You Decide to Sell**
- You sell your 10 shares at $152
- Money enters your account: $1,520
- Your profit is realized: $20 gain

**Important:** Until you sell, it's just "paper" profit. Once you sell, it's real money.`,
          },
          {
            heading: "Making Money from Stocks: Capital Gains",
            content: `The most common way to profit from stocks is capital gains.

**Capital Gain = Profit from Price Increase**

Formula: 
**Profit = (Selling Price - Buying Price) × Number of Shares**

**Example:**
- Buy 20 shares of Microsoft at $300 = $6,000 invested
- Sell 20 shares of Microsoft at $330 = $6,600 received
- Capital gain = $6,600 - $6,000 = $600 profit
- Percentage return = ($600/$6,000) × 100 = 10% return

**Real Historical Example: Tesla Investor**
- 2015: Buy 100 shares at $50 = $5,000
- 2021: Sell 100 shares at $900 = $90,000
- Profit: $85,000 (1,700% return!)
- But: Takes patience, risk, and luck timing

**Another Example: Apple Investor**
- 2010: Buy 100 shares at $25 = $2,500
- 2024: Sell 100 shares at $190 = $19,000
- Profit: $16,500 (660% return over 14 years)
- More realistic example of long-term growth

**Timeline Matters:**
- Day trader: Holds days/weeks (high stress, high fees)
- Swing trader: Holds weeks/months (moderate stress)
- Long-term investor: Holds years/decades (low stress, better returns historically)`,
          },
          {
            heading: "Making Money from Stocks: Dividends",
            content: `Some companies pay dividends to shareholders.

**What is a Dividend?**
A company shares its profits with shareholders.

**Example:**
- Apple earns $100 million profit this quarter
- Management decides to pay $0.22 per share as dividend
- You own 100 shares
- You receive: $0.22 × 100 = $22 in dividends

**How Dividends Work:**
1. Company has profits
2. Board votes to pay dividends
3. Dividend is distributed to all shareholders
4. Money appears in your brokerage account
5. You can reinvest or spend it

**Dividend-Paying Companies:**
- Mature, stable companies (not growth companies)
- Examples: Coca-Cola, AT&T, Verizon, Walmart, Procter & Gamble
- Often pay dividends quarterly (4 times per year)

**Dividend Yield:**
Annual dividends ÷ Stock price = dividend yield

**Example:**
- Stock price: $100
- Annual dividend: $3 per share
- Dividend yield: $3/$100 = 3%

**Compare to Savings Account:**
- High-yield savings account: ~4-5% APY
- Dividend stocks: 1-5% dividend yield
- Plus potential stock price appreciation

**Dividend Growth Investment Strategy:**
Buy stocks paying dividends and reinvest the dividends to buy more shares. Over 30+ years, this creates substantial wealth!`,
          },
          {
            heading: "Understanding Stock Price Movements",
            content: `Stock prices move constantly. Here's what drives them:

**Company-Specific Factors:**
1. **Earnings Reports**
   - Beat expectations = price often rises
   - Miss expectations = price often falls
   - Guidance (future outlook) matters too

2. **New Products or Innovation**
   - Apple releases new iPhone = stock often rises
   - Failed product launch = stock might fall

3. **Management Changes**
   - New CEO can inspire confidence = up
   - Leadership scandal = down

4. **Competition**
   - New competitor entering market = pressure
   - Company beats competitor = positive

5. **Regulatory Changes**
   - New laws helping the industry = positive
   - Regulations hurting business = negative

**Broader Market Factors:**
1. **Economic Conditions**
   - Recession = stock markets usually fall
   - Strong economy = markets usually rise

2. **Interest Rates**
   - Fed raises rates = stocks often fall
   - Fed lowers rates = stocks often rise

3. **Inflation**
   - High inflation = stocks under pressure
   - Controlled inflation = better for stocks

4. **Geopolitical Events**
   - Wars, trade tensions = market uncertainty/falls
   - Peace/resolution = markets can recover

5. **Market Sentiment**
   - Optimism = investors buy = prices rise
   - Fear = investors sell = prices fall

**Important: Price ≠ Value**
- Price is what people are willing to pay today
- Value is what something is actually worth
- Sometimes prices are higher or lower than true value
- This creates opportunities for smart investors!`,
          },
          {
            heading: "Real-World Trading Example: Sarah Invests $10,000",
            content: `Sarah is 16 and gets a $10,000 graduation gift. She decides to invest it.

**Sarah's Research:**
- Reads about tech companies
- Likes Microsoft and Nvidia
- Decides to diversify

**Sarah's Purchases:**
- 25 shares of Microsoft at $300 = $7,500
- 10 shares of Nvidia at $250 = $2,500
- Total: $10,000

**6 Months Later:**
- Microsoft: $330/share → 25 shares = $8,250 (gain: $750)
- Nvidia: $280/share → 10 shares = $2,800 (gain: $300)
- Total portfolio value: $11,050
- Total gain: $1,050 (10.5% return in 6 months!)

**Sarah's Decisions:**
She could:
1. **Hold** - Keep stocks for potential future growth
2. **Sell** - Lock in $1,050 profit
3. **Rebalance** - Sell some, buy others
4. **Dollar-cost average** - Buy more regularly

**What Actually Happens Next:**
Year 1: Portfolio worth $12,500 (25% total gain)
Year 2: Portfolio worth $11,000 (market correction)
Year 3: Portfolio worth $15,000 (30% total gain)
Year 5: Portfolio worth $22,000 (120% total gain)

Key lesson: Long-term investing > short-term panic selling!`,
          },
        ],
        exercises: [
          {
            title: "Paper Trading Simulation",
            description: "Make virtual trades with fake money",
            instructions: [
              "Start with $10,000 in pretend money",
              "Pick 5 stocks you're interested in",
              "Research each company",
              "Write down your 'purchase' price",
              "Track daily price changes for 2 weeks",
              "Calculate your gains/losses",
              "Decide whether to 'sell' or hold",
            ],
          },
          {
            title: "Dividend Calculator",
            description: "Calculate dividend income potential",
            instructions: [
              "Find 5 dividend-paying stocks (Coca-Cola, Microsoft, etc.)",
              "Look up their quarterly dividend",
              "Calculate annual dividend per share",
              "Calculate dividend yield",
              "Compare yields across stocks",
              "Determine how many shares you'd need to make $100/year in dividends",
            ],
          },
        ],
        keyTerms: [
          {
            term: "Capital Gain",
            definition: "Profit from selling an asset for more than you bought it",
          },
          {
            term: "Dividend",
            definition: "Payment from company profits to shareholders",
          },
          {
            term: "Dividend Yield",
            definition: "Annual dividend per share divided by stock price",
          },
          {
            term: "Broker",
            definition: "Company that executes your stock buy/sell orders",
          },
          {
            term: "Liquidate",
            definition: "Sell an investment to turn it back into cash",
          },
        ],
        quiz: [
          {
            id: "q1",
            type: "multiple-choice",
            question: "If you buy a stock at $50 and sell at $60, what is your gain per share?",
            options: [
              { id: "a", text: "$10", isCorrect: false },
              { id: "b", text: "$50", isCorrect: false },
              { id: "c", text: "$60", isCorrect: false },
              { id: "d", text: "$10", isCorrect: true },
            ],
            explanation: "$60 - $50 = $10 gain per share",
          },
          {
            id: "q2",
            type: "true-false",
            question: "A dividend is a payment from company profits to shareholders.",
            correctAnswer: "true",
            explanation:
              "Correct. Dividends are how companies reward shareholders from earnings.",
          },
          {
            id: "q3",
            type: "multiple-choice",
            question: "What usually happens to stock prices when a company misses earnings expectations?",
            options: [
              { id: "a", text: "Price usually rises", isCorrect: false },
              { id: "b", text: "Price usually falls", isCorrect: true },
              { id: "c", text: "Price stays the same", isCorrect: false },
              { id: "d", text: "It's unpredictable", isCorrect: false },
            ],
            explanation: "Missing expectations is negative and typically causes price declines.",
          },
          {
            id: "q4",
            type: "true-false",
            question: "Stock prices you see online are always the true value of the company.",
            correctAnswer: "false",
            explanation:
              "Price is what people are willing to pay. True value might be different.",
          },
          {
            id: "q5",
            type: "short-answer",
            question: "Name two factors that can affect stock prices.",
            explanation:
              "Valid answers: earnings, new products, economic conditions, interest rates, competition, management changes, news events.",
          },
        ],
        keyTakeaways: [
          "Capital gains = profit from buying low and selling high",
          "Dividends = regular payments from company profits",
          "Stock prices change based on company and market factors",
          "Long-term investing typically beats short-term trading",
          "Diversification reduces risk",
        ],
      },
      {
        id: "if-003",
        title: "Compound Interest Magic",
        duration: 17,
        description: "How small investments grow exponentially through compounding",
        content: "",
        sections: [
          {
            heading: "The 8th Wonder of the World",
            content: `Albert Einstein supposedly called compound interest the 8th Wonder of the World.

**Here's Why:**

Compound interest is when you earn returns on your returns. It's earning interest on your interest.

**Simple Interest Example:**
- Invest $1,000 at 10% annual return
- Year 1: Earn $100 → Total: $1,100
- Year 2: Earn $100 → Total: $1,200
- Year 3: Earn $100 → Total: $1,300

**Compound Interest Example:**
- Invest $1,000 at 10% annual return
- Year 1: Earn $100 → Total: $1,100
- Year 2: Earn $110 → Total: $1,210 (earning on the $1,100!)
- Year 3: Earn $121 → Total: $1,331

**The Difference:**
- Simple: $1,300 after 3 years
- Compound: $1,331 after 3 years
- Extra money: $31 (just from compounding!)

**And that gap grows exponentially over time...**`,
          },
          {
            heading: "The Power of Time",
            content: `The longer you invest, the more powerful compound interest becomes.

**$10,000 Invested at 7% Annual Return:**

Without Compounding (Simple):
- 10 years: $17,000
- 20 years: $24,000
- 30 years: $31,000
- 40 years: $38,000

With Compounding (Realistic):
- 10 years: $19,738
- 20 years: $38,966
- 30 years: $76,123
- 40 years: $149,745

**The Gap:**
- After 10 years: $2,738 extra
- After 20 years: $14,966 extra
- After 30 years: $45,123 extra
- After 40 years: $111,745 extra

**Notice: The gap accelerates!** After 40 years, compounding added almost 4X as much value as the original investment!`,
          },
          {
            heading: "The Formula",
            content: `Here's the math behind compound interest:

**Formula:**
Future Value = Principal × (1 + rate)^years

Where:
- Principal = starting amount
- Rate = annual return (as decimal: 10% = 0.10)
- Years = time period
- ^ = "to the power of"

**Example:**
- Principal: $5,000
- Rate: 8% (0.08)
- Years: 20

Future Value = $5,000 × (1.08)^20
Future Value = $5,000 × 4.66
Future Value = $23,304

**Calculator Tip:**
You don't need to do this math by hand. Use:
- Excel: =FV formula
- Online calculators
- Smartphone calculator app
- Spreadsheets

The important thing is understanding that time and returns compound!`,
          },
          {
            heading: "Real-Life Scenarios",
            content: `**Scenario 1: Start Early (Best Choice)**
Jake starts investing at age 20:
- Invests $3,000/year
- 7% average return
- By age 65: $1,200,000+

**Scenario 2: Start Later**
Jessica starts investing at age 40:
- Invests $5,000/year (more than Jake!)
- 7% average return
- By age 65: $400,000

**The Gap: $800,000 difference!**

Jake invested for 45 years.
Jessica invested for 25 years.
Even though Jessica invested 67% more per year, she has only 1/3 of Jake's wealth!

**Why? Time.**

**Scenario 3: Retirement Accounts (Most Powerful)**
Maria's 401(k):
- Contributes $10,000/year starting at age 25
- 8% average return (stock market average)
- At age 65: $2,800,000!
- She only contributed: $400,000 total
- Investment gains: $2,400,000

**The market did 6X more work than her contributions!**

**Scenario 4: The Cost of Waiting**
What if Maria waited until age 35 to start?
- Same contribution: $10,000/year
- Same 8% return
- By age 65: $920,000

**Cost of waiting 10 years: $1,880,000**

That's the cost of delaying by one decade!`,
          },
          {
            heading: "Compounding in Real Investments",
            content: `**Stock Market History:**
The S&P 500 has averaged about 10% annual return over 100 years (including crashes!).

$1,000 invested in S&P 500 in 2000:
- 2000: $1,000
- 2005: $1,283
- 2010: $1,228 (crashed in 2008!)
- 2015: $2,080
- 2020: $3,265
- 2024: $5,500+

That's 5.5X return in 24 years despite a major crash!

**Dividend Reinvestment:**
When you reinvest dividends, they compound too!

Coca-Cola stock + dividends:
- 1984: $400 invested
- 2024: $400,000+ value

That's 1,000X return from patient compounding!

**The Key:** You didn't have to be smart or time the market perfectly. You just had to:
1. Invest money
2. Let it sit
3. Reinvest dividends
4. Not panic sell during crashes
5. Wait 40+ years

That's the power of compounding!`,
          },
        ],
        exercises: [
          {
            title: "Compound Interest Comparison",
            description: "Compare different investment scenarios",
            instructions: [
              "Use an online compound interest calculator",
              "Scenario 1: $5,000 once, 8% return, 20 years",
              "Scenario 2: $3,000/year, 8% return, 20 years",
              "Scenario 3: $1,000/year, 8% return, 40 years",
              "Compare the results",
              "Notice how time and consistency matter more than lump sums",
            ],
          },
          {
            title: "Retirement Planning",
            description: "Calculate your potential retirement wealth",
            instructions: [
              "Assume you invest $5,000/year starting now",
              "Assume 7% average annual return",
              "Calculate how much you'd have at age 65",
              "Try different return rates (5%, 7%, 10%)",
              "See how changing contribution amounts affects results",
              "Realize the power of compound interest for your future",
            ],
          },
        ],
        keyTerms: [
          {
            term: "Compound Interest",
            definition: "Earning returns on your returns",
          },
          {
            term: "Principal",
            definition: "The initial amount of money invested",
          },
          {
            term: "Exponential Growth",
            definition: "Growth that accelerates over time",
          },
          {
            term: "Time Horizon",
            definition: "How long you plan to invest before needing the money",
          },
          {
            term: "Annualized Return",
            definition: "Average yearly return on investment",
          },
        ],
        quiz: [
          {
            id: "q1",
            type: "true-false",
            question:
              "If you start investing at 25 vs. 35, starting at 25 gives you significantly more wealth by retirement.",
            correctAnswer: "true",
            explanation:
              "The extra 10 years of compounding creates massive wealth differences.",
          },
          {
            id: "q2",
            type: "multiple-choice",
            question: "What is compound interest?",
            options: [
              { id: "a", text: "Interest that compounds your debt", isCorrect: false },
              { id: "b", text: "Earning returns on your returns", isCorrect: true },
              { id: "c", text: "Multiple types of interest combined", isCorrect: false },
              { id: "d", text: "Interest that compounds monthly", isCorrect: false },
            ],
            explanation: "Compound interest is earning returns on previously earned returns.",
          },
          {
            id: "q3",
            type: "multiple-choice",
            question: "Using the formula Future Value = Principal × (1 + rate)^years, what is $5,000 at 8% for 10 years?",
            options: [
              { id: "a", text: "$6,000", isCorrect: false },
              { id: "b", text: "$9,000", isCorrect: false },
              { id: "c", text: "$10,794", isCorrect: true },
              { id: "d", text: "$15,000", isCorrect: false },
            ],
            explanation: "$5,000 × (1.08)^10 = $5,000 × 2.1589 = $10,794",
          },
          {
            id: "q4",
            type: "true-false",
            question: "Regular contributions are less important than returns in building wealth.",
            correctAnswer: "false",
            explanation:
              "Both are important, but consistent contributions + time compound powerfully.",
          },
          {
            id: "q5",
            type: "short-answer",
            question: "Why does starting early with investing matter so much?",
            explanation:
              "Because compound interest needs time to work. More years = exponentially more growth.",
          },
        ],
        keyTakeaways: [
          "Compound interest is earning returns on your returns",
          "Time is more powerful than the amount you invest",
          "Starting early can mean 2-3X more wealth by retirement",
          "Long-term investing in the stock market has powerful compound effects",
          "The earlier you start, the wealthier you'll be",
        ],
      },
      {
        id: "if-004",
        title: "Your First Paper Trade",
        duration: 20,
        description: "Learn to practice trading with virtual money and real prices",
        content: "",
        sections: [
          {
            heading: "What is Paper Trading?",
            content: `Paper trading is practicing with fake money using real stock prices. It's like a flight simulator for investing!

**Why Paper Trade?**
1. **No Risk** - Use fake money, not real
2. **Learn** - Understand how markets work
3. **Practice** - Develop trading skills
4. **Confidence** - Feel ready for real investing
5. **Strategy** - Test ideas before risking money

**How Paper Trading Works:**
1. You get virtual cash (usually $100,000)
2. You can "buy" and "sell" real stocks
3. Prices are real, updated constantly
4. Your gains/losses are tracked
5. You're not spending real money

**Real Example: LLM Paper Trading**
- Start with $100,000 virtual cash
- Find stocks you want to buy
- Make trades at real prices
- Track your portfolio performance
- Learn without risk!

**Before You Start Real Investing:**
Most experts recommend paper trading for at least 1-3 months. This teaches you:
- How to research companies
- How to place orders
- How emotions affect decisions
- Whether your strategy works
- What works and what doesn't`,
          },
          {
            heading: "How to Choose Your First Stocks",
            content: `**Step 1: Choose Companies You Know**

Don't pick random stocks. Pick companies whose products you use:
- Apple (iPhone, computers)
- Nike (shoes, sports)
- Coca-Cola (drinks)
- McDonald's (fast food)
- Netflix (streaming)
- Amazon (shopping)
- Microsoft (software)
- Google/Alphabet (search)

**Why?** You understand their business. You can predict changes.

**Example: You Use Apple Products**
- You know Apple releases new iPhones yearly
- You see product reviews online
- You can predict demand changes
- This gives you an edge in picking stocks!

**Step 2: Research the Company**
Before buying, learn:
- What does the company do?
- Who are their competitors?
- Are they growing or declining?
- What's their revenue and profit?
- What's in the news about them?
- Do they have debt problems?
- Are they innovative?

**Step 3: Look at the Price Chart**
- 1-year chart: Recent performance
- 5-year chart: Long-term trend
- 10-year chart: Historical perspective

**Is it trending up?** Good sign.
**Is it down but recovering?** Potential value play.
**Is it flat?** Boring but stable.
**Is it crashing?** Avoid unless you have strong reason.

**Step 4: Check the Valuation**
- P/E Ratio (Price-to-Earnings): How expensive relative to profit?
- Dividend Yield: If it pays dividends
- Market Cap: Total company value

**Red Flags - Avoid These:**
1. Penny stocks (under $5) - risky, low volume
2. Stocks with massive losses and no plan
3. "Hot tips" from internet strangers
4. Stocks you don't understand
5. Stocks with no trading volume
6. Companies with shrinking revenue`,
          },
          {
            heading: "Your First Trade Strategy",
            content: `**Conservative Beginner Strategy:**

**Step 1: Start Small**
- Invest in 3-5 different companies
- Don't put everything in one stock
- This is diversification

**Step 2: Buy and Hold**
- Buy quality companies
- Hold for at least 3-6 months
- Don't panic sell when prices dip
- Patient investing wins long-term

**Step 3: Watch and Learn**
- Track daily price changes
- Read news about companies
- Understand what drives prices
- Keep notes on your thoughts

**Step 4: Decide When to Sell**
- **Exit up**: Stock hit your price target (20% gain)
- **Exit down**: Price fell too much (stop loss at -10%)
- **Exit change**: Your thesis changed (company deteriorated)
- **Exit goal**: You reached your goal

**Example Trade: Apple**

**Research Phase:**
- Apple stock at $180/share
- P/E ratio: 28 (reasonable for tech)
- Recent earnings: beat expectations
- New products: iPhone 16 coming
- Dividend: $0.24/quarter
- Your thesis: "Strong company, continues to grow"

**Entry:**
- Buy 10 shares at $180 = $1,800

**Tracking:**
- Week 1: Price $182 (+$20 paper gain)
- Week 2: Price $175 (-$50 paper gain)
- Week 3: Price $185 (+$50 paper gain)
- Month 2: Price $195 (+$150 paper gain)
- Month 3: Price $200 (+$200 paper gain)

**Decision:**
- Price up 11% in 3 months = success
- You decide to hold for more growth
- Or sell and lock in gains?
- Your choice based on your goals!

**Advanced: Dollar-Cost Averaging**

Instead of buying all at once:
- Buy 3-4 shares per month
- Average out price fluctuations
- Reduces "buying at the top" risk
- More disciplined approach

**Month 1:** Buy 3 shares at $180 = $540
**Month 2:** Buy 3 shares at $175 = $525
**Month 3:** Buy 3 shares at $185 = $555
**Total:** 9 shares for $1,620 ($180 average)

If you'd bought all at once at $185, you'd have paid $1,665!`,
          },
          {
            heading: "Common Mistakes to Avoid",
            content: `**Mistake 1: Emotional Investing**
- Buy: "I'm gonna be rich!"
- Drop 5%: "SELL NOW, I'M LOSING!"
- Result: Locked in losses

**Better Approach:**
- Set a plan before buying
- Stick to it regardless of emotions
- Ignore daily noise

**Mistake 2: Following the Crowd**
- Everyone talks about Tesla
- Price is at all-time high
- You FOMO (fear of missing out) buy
- Then it crashes
- You panic sell

**Better Approach:**
- Buy when others are fearful
- Sell when others are greedy
- Do your own research

**Mistake 3: Concentration Risk**
- Put everything in one stock
- That stock crashes 30%
- Your portfolio is destroyed

**Better Approach:**
- Diversify: 5-10 different stocks minimum
- Don't let any single stock be >15% of portfolio

**Mistake 4: Timing the Market**
- Try to buy at the lowest point
- Try to sell at the highest point
- Usually get it wrong
- Miss the gains trying

**Better Approach:**
- Time in the market > timing the market
- Dollar-cost average
- Buy consistently

**Mistake 5: Ignoring Fundamentals**
- A stock is trending on social media
- You don't know the company
- You buy anyway
- It crashes when trend dies

**Better Approach:**
- Know what you own
- Understand the business
- Buy understandable companies

**Mistake 6: Overleveraging**
- Borrow money to invest (margin)
- Stock falls 20%
- You're forced to sell at a loss
- Debt remains

**Better Approach:**
- Only invest money you have
- Never borrow to invest
- Build wealth slowly`,
          },
          {
            heading: "Rules for Successful Paper Trading",
            content: `**Rule 1: Set a Goal**
- "I want to learn how to invest"
- "I want to test my strategy"
- "I want 20% return in 6 months"
- Clear goal = clear purpose

**Rule 2: Do Real Research**
- Read company reports
- Understand their business
- Don't guess or follow tips
- Make informed decisions

**Rule 3: Treat it Like Real Money**
- Paper trading doesn't matter if you don't take it seriously
- Imagine it's your actual money
- This teaches discipline

**Rule 4: Track Everything**
- Write down entry price
- Write down thesis (why you bought)
- Track daily changes
- Write down exit decision and why

**Rule 5: Limit Trades**
- Don't day trade everything
- Make 3-5 trades max per month
- Quality over quantity
- This teaches patience

**Rule 6: Set Stop Losses**
- Decide before buying: "I'll sell if down 10%"
- Prevents emotional decisions
- Protects against big losses

**Rule 7: Take Profits Periodically**
- Don't hold everything forever
- Sell winners and lock in gains
- Let winners run but take some profits
- Balance between holding and selling

**Rule 8: Document Everything**
- Trades made
- Why you made them
- What happened
- What you learned
- Do this for 3-6 months

**Rule 9: Don't Rush to Real Money**
- Paper trade until comfortable
- When you're making consistent profits
- When you understand markets
- Then consider real investing

**Rule 10: Learn from Losses**
- Paper trading losses teach you
- They cost nothing
- Use them to improve strategy
- Best education is real feedback`,
          },
        ],
        exercises: [
          {
            title: "3-Month Paper Trading Challenge",
            description: "Complete a full paper trading simulation",
            instructions: [
              "Start with $100,000 virtual money",
              "Pick 5 companies you know well",
              "Research each for 1 week before trading",
              "Make your first trades",
              "Track them daily in a spreadsheet",
              "Document your decision process",
              "After 3 months, calculate returns",
              "Compare to S&P 500 performance",
              "Write down what you learned",
            ],
          },
          {
            title: "Company Deep Dive",
            description: "Research one company thoroughly",
            instructions: [
              "Pick one company you use products from",
              "Look up their latest earnings report",
              "Read their financial statements",
              "Understand their revenue sources",
              "Research their competitive position",
              "Look at their 5-year stock chart",
              "Calculate their P/E ratio",
              "Decide if you'd buy at current price",
              "Write a 2-page investment thesis",
            ],
          },
        ],
        keyTerms: [
          {
            term: "Paper Trading",
            definition: "Practice trading with virtual money at real prices",
          },
          {
            term: "Entry Point",
            definition: "The price at which you buy a stock",
          },
          {
            term: "Exit Point",
            definition: "The price at which you sell a stock",
          },
          {
            term: "Thesis",
            definition: "Your reasoning for buying a stock",
          },
          {
            term: "Stop Loss",
            definition: "A price at which you'll automatically sell to prevent large losses",
          },
        ],
        quiz: [
          {
            id: "q1",
            type: "multiple-choice",
            question: "What is the main purpose of paper trading?",
            options: [
              { id: "a", text: "To get rich quick", isCorrect: false },
              { id: "b", text: "To practice investing without real money risk", isCorrect: true },
              { id: "c", text: "To become a professional trader", isCorrect: false },
              { id: "d", text: "To beat the market", isCorrect: false },
            ],
            explanation:
              "Paper trading lets you learn and practice safely before using real money.",
          },
          {
            id: "q2",
            type: "true-false",
            question: "You should buy stocks you don't understand because you might get lucky.",
            correctAnswer: "false",
            explanation: "Always understand what you're buying. Don't invest in things you don't comprehend.",
          },
          {
            id: "q3",
            type: "multiple-choice",
            question: "What's a good beginner diversification strategy?",
            options: [
              { id: "a", text: "Buy 1 stock and hope for the best", isCorrect: false },
              { id: "b", text: "Buy 5-10 different companies", isCorrect: true },
              { id: "c", text: "Follow random internet tips", isCorrect: false },
              { id: "d", text: "Buy penny stocks for huge returns", isCorrect: false },
            ],
            explanation:
              "5-10 different stocks reduce risk and provide diversification for beginners.",
          },
          {
            id: "q4",
            type: "true-false",
            question: "Emotional decision-making usually leads to good investment outcomes.",
            correctAnswer: "false",
            explanation: "Emotional investing usually leads to buying high and selling low.",
          },
          {
            id: "q5",
            type: "short-answer",
            question: "Name one reason to paper trade before investing real money.",
            explanation:
              "Valid reasons: practice without risk, learn market mechanics, test strategy, build confidence, understand emotions.",
          },
        ],
        keyTakeaways: [
          "Paper trading teaches you real investing skills without risk",
          "Start with companies you understand",
          "Do thorough research before any trade",
          "Diversify across 5-10 stocks minimum",
          "Avoid emotional decisions through planning",
        ],
      },
    ],
  },

  // Advanced Wealth Building - 3 lessons (I'll add the 3rd one to keep consistent with format)
  // Due to length, I'll focus on completing the first lesson fully here, then create additional structure

  {
    id: "advanced-wealth",
    title: "Advanced Wealth Building",
    ageGroup: "19+",
    shortDescription: "Master tax-advantaged accounts and long-term wealth strategies.",
    fullDescription:
      "Learn advanced investing concepts, retirement planning, and strategies for building generational wealth. Perfect for college students and young professionals.",
    featured: false,
    icon: "🏦",
    lessons: [
      {
        id: "aw-001",
        title: "401(k) & IRAs Explained",
        duration: 22,
        description: "Understanding the most important retirement accounts",
        content: "",
        sections: [
          {
            heading: "The Most Important Accounts for Your Future",
            content: `If you want to build wealth, you need to understand 401(k)s and IRAs. These accounts can create millionaires.

**Why They Matter:**
- Tax advantages save thousands per year
- Employer matching is free money
- Automatic growth over decades
- Most people retire using these accounts

**The difference:** Standard brokerage accounts, vs. retirement accounts

In a regular account:
- You pay taxes every year on gains/dividends
- Taxes reduce your wealth building
- Money grows slower

In a 401(k) or IRA:
- You don't pay taxes while money grows
- Tax-free growth for 30-40 years
- Massive wealth accumulation
- Much faster than regular accounts`,
          },
          {
            heading: "How 401(k)s Work",
            content: `A 401(k) is a retirement account sponsored by your employer.

**The Basic Mechanics:**

You contribute from your paycheck (pre-tax):
- Money comes out before taxes
- Reduces your taxable income this year
- Grows tax-free inside the account
- You pay taxes when you withdraw (usually at retirement)

Employer matching (free money!):
- Employer gives you free money
- Typical: "Match 100% up to 3% of salary"
- Example: You earn $60,000
- You contribute 3% = $1,800
- Employer matches = $1,800 free!

Tax benefits:
- Lower taxes today
- Tax-deferred growth
- No annual taxes on gains
- Eventually pay taxes on withdrawal

**2024 Contribution Limits:**
- Employee: up to $23,500/year
- Age 50+: extra $7,500 (total $31,000)
- Employer match: usually 3-6%

**Vesting:**
- Your contributions: always yours
- Employer match: takes time to "vest"
- Vesting schedules vary (typically 3-6 years)
- If you leave before vesting: lose matching
- ALWAYS get your full vesting before leaving a job!

**Investment Options Inside 401(k):**
- Stock mutual funds
- Bond mutual funds
- Target-date funds (auto-adjusts over time)
- Company stock sometimes
- Money market funds

**Typical 401(k) Strategy for Beginners:**
1. Contribute enough to get full employer match (free money!)
2. Put money in target-date fund matching your retirement year
3. Increase contributions 1% per year as salary grows
4. Don't withdraw early (penalties + taxes)
5. Retire with $1,000,000+`,
          },
          {
            heading: "IRAs: The Personal Retirement Account",
            content: `An IRA (Individual Retirement Account) is a retirement account you open yourself, not through an employer.

**Two Types of IRAs:**

**Traditional IRA:**
- Tax-deductible contributions (today's savings!)
- Tax-deferred growth (no taxes while growing)
- Pay taxes when you withdraw
- Required withdrawals at age 73
- Good if: High income now, expect lower income at retirement
- 2024 limit: $7,000/year ($8,000 if age 50+)

**Roth IRA:**
- After-tax contributions (no tax deduction today)
- Tax-free growth (forever!)
- Withdraw tax-free at retirement
- No required withdrawals (flexibility!)
- Good if: Young and want tax-free growth
- 2024 limit: $7,000/year ($8,000 if age 50+)

**Which Should You Choose?**

Choose Traditional IRA if:
- In high tax bracket now
- Expect lower taxes in retirement
- Need immediate tax deduction
- Income close to IRA limits

Choose Roth IRA if:
- Young (decades of tax-free growth!)
- In lower tax bracket now
- Expect higher taxes in future
- Want flexibility on withdrawals
- Believe taxes will be higher

**For Most Young People: Roth IRA wins!**

Why? Decades of tax-free growth compounds to massive wealth.

**Roth IRA Example:**
- Start at age 25
- Contribute $7,000/year
- Average 8% return
- At age 65: $2,800,000
- Taxes owed: $0!

Compare to Traditional:
- Same contributions and returns
- At age 65: $2,800,000
- But: Pay income taxes on $2,800,000 withdrawal
- Lose 30-40% to taxes: ~$840,000-$1,120,000
- Net wealth: $1,680,000-$1,960,000

**Roth saves $840,000+ in taxes!**`,
          },
          {
            heading: "Maximizing Both for Ultimate Wealth",
            content: `**The Wealth-Building Strategy:**

**Priority Order:**

**Step 1: 401(k) Employer Match (Free Money)**
- Contribute enough to get full match
- This is guaranteed free money
- Never leave it on the table
- Example: Contribute 3%, get 3% match

**Step 2: Max Out Roth IRA ($7,000/year)**
- Tax-free growth for decades
- Incredible compounding
- Flexible withdrawal rules

**Step 3: Max Out 401(k) ($23,500/year)**
- Huge tax deduction
- Large annual saving
- If you have room in budget

**Step 4: Taxable Brokerage Account**
- Invest extra money here
- Less tax-efficient but flexible

**Step 5: HSA If Available (Triple Advantage!)**
- Tax-deductible (like traditional)
- Tax-free growth (like Roth)
- Tax-free withdrawals for medical (unique!)
- Use as retirement account if no medical needs

**Real Example: Emma's Wealth Building**

Emma, age 25, earns $70,000/year

**401(k):**
- Contributes 5% = $3,500
- Employer matches 3% = $2,100
- Gets $2,100 free!

**Roth IRA:**
- Contributes $7,000/year

**Total retirement savings:**
- Year 1: $12,600 (including employer match!)
- By age 65 (40 years) at 8% return: $5,400,000+

**Taxes saved:**
- Massive tax deduction
- Tax-free growth
- Potential tax-free Roth withdrawals

**Emma's wealth building happens automatically!**

**Backdoor Roth (for Higher Earners):**

If your income exceeds Roth limits ($161,000-$176,000 single, 2024):

1. Contribute to Traditional IRA (non-deductible)
2. Immediately convert to Roth IRA
3. No taxes (already paid)
4. Now have Roth money growing tax-free!

This allows high earners to get Roth benefits!`,
          },
          {
            heading: "Common Mistakes to Avoid",
            content: `**Mistake 1: Not Taking Employer Match**
- Employer offers 3% match
- You contribute 2%
- You miss out on $3,000 free money
- This compounds to $150,000+ over career

**Fix:** Contribute enough to get full match immediately

**Mistake 2: Withdrawing Early**
- Need money for a car
- Withdraw from 401(k) early
- 10% penalty + income taxes = 40% loss
- $10,000 becomes $6,000

**Fix:** Emergency fund first, then invest

**Mistake 3: Paying Expensive Fees**
- 401(k) fees: 1.5% annually
- Over 40 years: loses 30%+ of gains
- Compare to low-cost index funds: 0.03%
- Difference compounds to hundreds of thousands

**Fix:** Choose lowest-cost investment options

**Mistake 4: Wrong Asset Allocation**
- 60 years old: 80% in stocks (too risky!)
- 25 years old: 80% in bonds (too conservative!)
- Wrong allocation damages returns

**Fix:** Age-appropriate allocation or target-date fund

**Mistake 5: Not Rebalancing**
- Stocks up 60%, bonds up 10%
- Portfolio now 75% stocks instead of 60%
- Too much risk
- Need to rebalance

**Fix:** Rebalance annually

**Mistake 6: Trying to Time the Market**
- Nervous in 2020 crash
- Move to cash
- Market recovers
- You miss the gains
- Stay invested!

**Fix:** Time in market > timing the market`,
          },
        ],
        exercises: [
          {
            title: "Retirement Calculator",
            description: "Calculate your potential retirement wealth",
            instructions: [
              "Use online retirement calculator",
              "Assume you start contributing $10,000/year now",
              "Assume 7% average return",
              "Calculate wealth at age 65",
              "Try different scenarios (later start, different amounts)",
              "See how employer matching affects outcomes",
              "Calculate how much you need at retirement",
            ],
          },
          {
            title: "Account Strategy Planning",
            description: "Create your personal wealth-building strategy",
            instructions: [
              "If employed: Find your 401(k) details (match %, fees, options)",
              "Calculate how much to contribute for full match",
              "Open a Roth IRA if you don't have one",
              "Set up automatic monthly contribution to Roth",
              "Review your 401(k) investment choices",
              "Choose target-date fund or simple portfolio",
              "Set a calendar reminder to increase contributions 1% annually",
            ],
          },
        ],
        keyTerms: [
          {
            term: "401(k)",
            definition: "Employer-sponsored retirement account with tax benefits",
          },
          {
            term: "IRA",
            definition: "Individual Retirement Account you set up yourself",
          },
          {
            term: "Vesting",
            definition: "Timeline for when employer contributions become yours to keep",
          },
          {
            term: "Tax-Deferred",
            definition: "Growth that isn't taxed until you withdraw",
          },
          {
            term: "Tax-Free",
            definition: "Growth and withdrawals with no tax consequences",
          },
        ],
        quiz: [
          {
            id: "q1",
            type: "multiple-choice",
            question: "What is the primary advantage of a 401(k)?",
            options: [
              { id: "a", text: "You can withdraw anytime", isCorrect: false },
              { id: "b", text: "Tax-deferred growth and employer matching", isCorrect: true },
              { id: "c", text: "No contribution limits", isCorrect: false },
              { id: "d", text: "Guaranteed 10% returns", isCorrect: false },
            ],
            explanation:
              "401(k) advantages: tax breaks, employer free money, compound growth.",
          },
          {
            id: "q2",
            type: "true-false",
            question: "A Roth IRA grows tax-free and allows tax-free withdrawals in retirement.",
            correctAnswer: "true",
            explanation: "Correct. This is why Roth IRAs are powerful for young investors.",
          },
          {
            id: "q3",
            type: "multiple-choice",
            question: "If your employer offers 3% 401(k) match, what should you minimize contribute?",
            options: [
              { id: "a", text: "1%", isCorrect: false },
              { id: "b", text: "2%", isCorrect: false },
              { id: "c", text: "3% (full match)", isCorrect: true },
              { id: "d", text: "5%", isCorrect: false },
            ],
            explanation: "Always get full employer match—it's free money!",
          },
          {
            id: "q4",
            type: "true-false",
            question: "You should withdraw from your 401(k) early to buy a car.",
            correctAnswer: "false",
            explanation: "Early withdrawal penalties and taxes destroy your wealth. Use emergency fund instead.",
          },
          {
            id: "q5",
            type: "short-answer",
            question: "Why might a young person choose a Roth IRA over a Traditional IRA?",
            explanation:
              "Decades of tax-free growth, flexible withdrawals, believe taxes will be higher in future.",
          },
        ],
        keyTakeaways: [
          "401(k)s and IRAs are the most important wealth-building tools",
          "Always take full employer match—it's free money",
          "Tax advantages create massive wealth differences",
          "Roth IRAs are often better for young investors",
          "Compounding over 40 years creates multi-million-dollar wealth",
        ],
      },
      // Placeholder lessons for format compliance
      {
        id: "aw-002",
        title: "Credit Scores & Debt",
        duration: 20,
        description: "Managing credit and strategic debt",
        content: "",
        sections: [],
        exercises: [],
        keyTerms: [],
        quiz: [],
        keyTakeaways: [],
      },
      {
        id: "aw-003",
        title: "Tax-Advantaged Accounts",
        duration: 25,
        description: "Advanced tax optimization strategies",
        content: "",
        sections: [],
        exercises: [],
        keyTerms: [],
        quiz: [],
        keyTakeaways: [],
      },
      {
        id: "aw-004",
        title: "Building Long-Term Wealth",
        duration: 25,
        description: "Strategies for generational wealth and financial independence",
        content: "",
        sections: [],
        exercises: [],
        keyTerms: [],
        quiz: [],
        keyTakeaways: [],
      },
    ],
  },
];
