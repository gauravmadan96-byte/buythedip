import { describe, expect, it } from 'vitest';
import { analyseFundamentals } from '@/lib/analysis/fundamental';
import { answerIntent, classify, INTENTS, isAdviceRequest, type Intent } from '@/lib/assistant/intents';
import type { CompanyData } from '@/lib/market/types';

describe('advice guard', () => {
  it.each([
    'Should I buy Reliance now?',
    'is it a good time to buy',
    'what is the target price',
    'give me a tip for tomorrow',
    'will it go up next week?',
    'stop loss for TCS',
    'kya abhi kharidna chahiye',
    'क्या मुझे यह शेयर खरीदना चाहिए?',
    'buy or sell?',
  ])('declines: %s', (q) => expect(isAdviceRequest(q)).toBe(true));

  it.each(['How much debt does it have?', 'Does it hold a lot of cash?', 'What does the company do?', 'Is revenue growing?', 'kitna karz hai'])(
    'allows: %s',
    (q) => expect(isAdviceRequest(q)).toBe(false),
  );
});

describe('intent matching', () => {
  it('maps questions to intents', () => {
    expect(classify('How much debt does it have?')).toBe('debt');
    expect(classify('is the PE too high')).toBe('valuation');
    expect(classify('does it pay a dividend')).toBe('dividend');
    expect(classify('कंपनी का मुनाफ़ा कितना है')).toBe('profit');
    expect(classify('hello')).toBeNull();
  });
});

const company: CompanyData = {
  quote: { symbol: 'TEST.NS', name: 'Test Ltd', exchange: 'NSE', market: 'IN', currency: 'INR', price: 100, change: 1, changePercent: 1, previousClose: 99, dayHigh: 101, dayLow: 98, fiftyTwoWeekHigh: 120, fiftyTwoWeekLow: 80, marketCap: 1e10, volume: 1000, asOf: null, delayMinutes: 15 },
  profile: { sector: 'Technology', industry: 'Software', description: 'Test Ltd builds accounting software for small businesses. It sells subscriptions in India.', website: null, employees: null, country: 'India' },
  stats: { peRatio: 18, pbRatio: 2.5, eps: 20, dividendYield: 0.015, roe: 0.22, debtToEquity: 0.1, profitMargin: 0.21, operatingMargin: 0.25, currentRatio: 2, beta: 0.9 },
  annuals: [2022, 2023, 2024, 2025, 2026].map((y, i) => ({
    fiscalYearEnd: `${y}-03-31`, revenue: 1000 * 1.15 ** i, netIncome: 150 * 1.17 ** i, ebit: 200 * 1.17 ** i, operatingCashFlow: 170 * 1.17 ** i,
    freeCashFlow: 120 * 1.17 ** i, capitalExpenditure: -50, totalDebt: 100, equity: 1000, totalAssets: 1600, currentLiabilities: 400, dividendsPaid: -10, sharesOutstanding: 1000,
  })),
  financialCurrency: 'INR',
  source: 'test',
  fetchedAt: '2026-12-01T00:00:00Z',
};

describe('data answers', () => {
  const report = analyseFundamentals(company);
  it('answers every preset intent with real text and no advice language', () => {
    for (const intent of Object.keys(INTENTS) as Intent[]) {
      const a = answerIntent(intent, company, report);
      expect(a.text.length).toBeGreaterThan(30);
      expect(a.text).not.toMatch(/\b(you should buy|you should sell|buy now|sell now)\b/i);
    }
  });
  it('uses the company description for the business question', () => {
    expect(answerIntent('business', company, report).text).toContain('accounting software');
  });
});
