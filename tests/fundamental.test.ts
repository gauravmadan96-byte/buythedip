import { describe, expect, it } from 'vitest';
import { analyseFundamentals, cagr, yoy } from '@/lib/analysis/fundamental';
import type { AnnualFinancials, CompanyData } from '@/lib/market/types';

const year = (y: number, rev: number, ni: number, extra: Partial<AnnualFinancials> = {}): AnnualFinancials => ({
  fiscalYearEnd: `${y}-03-31`,
  revenue: rev,
  netIncome: ni,
  ebit: ni * 1.4,
  operatingCashFlow: ni * 1.1,
  freeCashFlow: ni * 0.8,
  capitalExpenditure: -ni * 0.3,
  totalDebt: 100,
  equity: 1000,
  totalAssets: 1600,
  currentLiabilities: 400,
  dividendsPaid: -10,
  sharesOutstanding: 1000,
  ...extra,
});

const company = (over: Partial<CompanyData> = {}): CompanyData => ({
  quote: {
    symbol: 'TEST.NS', name: 'Test Ltd', exchange: 'NSE', market: 'IN', currency: 'INR', price: 100, change: 1, changePercent: 1,
    previousClose: 99, dayHigh: 101, dayLow: 98, fiftyTwoWeekHigh: 120, fiftyTwoWeekLow: 80, marketCap: 1e10, volume: 1000,
    asOf: '2026-11-30T10:00:00Z', delayMinutes: 15,
  },
  profile: { sector: 'Technology', industry: 'Software', description: null, website: null, employees: null, country: 'India' },
  stats: { peRatio: 18, pbRatio: 2.5, eps: 20, dividendYield: 0.015, roe: 0.22, debtToEquity: 0.1, profitMargin: 0.21, operatingMargin: 0.25, currentRatio: 2, beta: 0.9 },
  annuals: [year(2022, 1000, 150), year(2023, 1150, 180), year(2024, 1320, 210), year(2025, 1520, 250), year(2026, 1750, 290)],
  financialCurrency: 'INR',
  source: 'test',
  fetchedAt: '2026-12-01T00:00:00Z',
  ...over,
});

describe('growth helpers', () => {
  it('yoy and cagr', () => {
    expect(yoy(110, 100)).toBeCloseTo(0.1);
    expect(yoy(100, 0)).toBeNull();
    expect(cagr(100, 121, 2)).toBeCloseTo(0.1);
    expect(cagr(-5, 100, 3)).toBeNull();
  });
});

describe('analyseFundamentals', () => {
  it('scores a healthy, growing, fairly valued company highly', () => {
    const r = analyseFundamentals(company());
    expect(r.score).toBeGreaterThanOrEqual(80);
    expect(r.health.label).toBe('Strong');
    expect(r.dataComplete).toBe(true);
    expect(r.strengths.length).toBeGreaterThan(0);
    expect(r.metrics.roce.value).toBeCloseTo((290 * 1.4) / 1200);
  });

  it('flags a loss-making, highly indebted company', () => {
    const annuals = [year(2024, 1000, 50, { totalDebt: 1500 }), year(2025, 900, 10, { totalDebt: 2200 }), year(2026, 800, -40, { totalDebt: 2600, freeCashFlow: -100, operatingCashFlow: -20 })];
    const r = analyseFundamentals(company({ annuals, stats: { ...company().stats, peRatio: null, eps: -2, roe: -0.04, debtToEquity: 2.6, profitMargin: -0.05 } }));
    expect(r.score!).toBeLessThan(30);
    expect(r.risks.join(' ')).toMatch(/loss-making/);
    expect(r.risks.join(' ')).toMatch(/leverage/);
    expect(r.metrics.profitGrowth.rating).toBe('weak');
  });

  it('does not apply debt ratios to banks', () => {
    const r = analyseFundamentals(company({ profile: { ...company().profile, sector: 'Financial Services', industry: 'Banks—Regional' } }));
    expect(r.isFinancialSector).toBe(true);
    expect(r.metrics.debtToEquity.value).toBeNull();
    expect(r.metrics.roce.value).toBeNull();
  });

  it('withholds the score when data is insufficient', () => {
    const r = analyseFundamentals(company({ annuals: [], stats: { peRatio: null, pbRatio: null, eps: null, dividendYield: null, roe: null, debtToEquity: null, profitMargin: null, operatingMargin: null, currentRatio: null, beta: null } }));
    expect(r.score).toBeNull();
    expect(r.dataComplete).toBe(false);
    expect(r.missing.length).toBeGreaterThan(0);
  });
});
