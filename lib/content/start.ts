/**
 * "Start here" roadmap for people who have a demat account but have
 * never invested.
 */

export type StartContent = {
  title: string;
  intro: string;
  stepsTitle: string;
  steps: { title: string; body: string; link?: { label: string; href: string } }[];
  checklistTitle: string;
  checklistIntro: string;
  checklist: string[];
  checklistDone: string;
  checklistProgress: (done: number, total: number) => string;
  checklistReset: string;
  mistakesTitle: string;
  mistakes: { title: string; body: string }[];
  statNote: string;
  ctaTitle: string;
  ctaBody: string;
  ctaPrimary: { label: string; href: string };
  ctaSecondary: { label: string; href: string };
  disclaimer: string;
};

export const startEn: StartContent = {
  title: 'New to investing? Start here.',
  intro:
    'You opened a demat account, maybe months ago, but haven’t bought anything yet. You’re not alone: most demat accounts in India are inactive. This roadmap takes you from zero to a first investment you actually understand.',
  stepsTitle: 'Your roadmap, one step at a time',
  steps: [
    {
      title: 'Get your foundations in place',
      body: 'Before investing, keep an emergency fund of 3–6 months of expenses in a savings account or liquid fund, pay off expensive debt like credit cards, and have health and term insurance. Investing money you might need next month forces you to sell at the worst time.',
    },
    {
      title: 'Learn how the market works',
      body: 'Understand what a share is, how NSE and BSE work, what an index like the Nifty 50 measures, and how orders are placed. It takes an evening, and it removes most of the fear.',
      link: { label: 'Read: Stock market basics', href: '/learn/stock-market-basics' },
    },
    {
      title: 'Choose a calm approach',
      body: 'Most beginners do best as long-term investors, not traders. Many build a core through regular investing in diversified funds, and learn stock-picking with a small share of their money. Stay away from futures and options until you have years of experience.',
      link: { label: 'Read: Long-term investing', href: '/learn/long-term-investing' },
    },
    {
      title: 'Understand a company before you own it',
      body: 'For any stock you’re considering, answer five questions: What does it sell? Is it growing? Does it make real profit and cash? Is its debt manageable? Is the price reasonable for what you get? Our free analysis answers each in plain language.',
      link: { label: 'Analyse a company', href: '/fundamental-analysis' },
    },
    {
      title: 'Start small and write it down',
      body: 'Make your first purchase small, using a limit order. Write one line on why you bought it and what would make you sell. Review your holdings once or twice a year, not every day.',
      link: { label: 'Read: Risk management', href: '/learn/risk-management' },
    },
    {
      title: 'Keep learning',
      body: 'Read one guide a week, or join a classroom course if you learn better with structure and someone to ask.',
      link: { label: 'See the offline course', href: '/offline-stock-market-classes' },
    },
  ],
  checklistTitle: 'Before you buy your first stock',
  checklistIntro: 'Tick each one honestly. Your answers stay on this device.',
  checklist: [
    'I have an emergency fund outside the stock market',
    'I won’t need this money for at least five years',
    'I can explain in one sentence what this company does',
    'Its revenue and profit have grown over several years',
    'Its debt is manageable and its profits turn into cash',
    'I know why I’m buying and what would make me sell',
    'I’m not acting on a tip from social media, TV or a WhatsApp group',
  ],
  checklistDone: 'You’ve done the homework most people skip. Whatever you decide, it will be your own informed decision.',
  checklistProgress: (d, t) => `${d} of ${t} done`,
  checklistReset: 'Reset',
  mistakesTitle: 'Five mistakes that cost beginners the most',
  mistakes: [
    { title: 'Following tips', body: 'Tip groups and “sure-shot” calls rarely explain the risk, and you can’t judge what you don’t understand.' },
    { title: 'Starting with F&O', body: 'Options and futures are where most beginners lose money fast. Learn to invest first.' },
    { title: 'Putting everything in one stock', body: 'One bad result can wipe out years of savings. Spread your money across companies and sectors.' },
    { title: 'Panic-selling in a dip', body: 'Markets fall regularly. If the business is still healthy, a lower price isn’t a reason to sell.' },
    { title: 'Investing borrowed money', body: 'Loans and margin turn a temporary fall into a permanent loss.' },
  ],
  statNote: 'SEBI found that 87.7% of individual F&O traders made a net loss in FY26.',
  ctaTitle: 'Ready to look at a real company?',
  ctaBody: 'Search any company you’ve heard of and read its health check in plain language. It’s free and needs no sign-up.',
  ctaPrimary: { label: 'Analyse a company', href: '/fundamental-analysis' },
  ctaSecondary: { label: 'Join a classroom course', href: '/offline-stock-market-classes' },
  disclaimer:
    'This roadmap is general education, not personal financial advice. Your situation may differ; consider speaking with a SEBI-registered investment adviser.',
};
