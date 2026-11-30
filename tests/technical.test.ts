import { describe, expect, it } from 'vitest';
import { analyseTechnicals, bollinger, ema, macd, rsi, sma, supportResistance } from '@/lib/analysis/technical';
import type { Candle } from '@/lib/market/types';

const candlesFrom = (closes: number[]): Candle[] =>
  closes.map((c, i) => ({
    time: new Date(Date.UTC(2025, 0, 1 + i)).toISOString().slice(0, 10),
    open: c - 0.5,
    high: c + 1,
    low: c - 1,
    close: c,
    volume: 1000 + (i % 5) * 100,
  }));

describe('moving averages', () => {
  it('sma matches manual average', () => {
    expect(sma([1, 2, 3, 4, 5], 3)).toEqual([null, null, 2, 3, 4]);
  });
  it('ema seeds with sma and weights recent prices', () => {
    const e = ema([1, 2, 3, 4, 5], 3);
    expect(e[2]).toBe(2);
    expect(e[3]).toBeCloseTo(3); // 4*0.5 + 2*0.5
    expect(e[4]).toBeCloseTo(4);
  });
});

describe('rsi', () => {
  it('is 100 for a straight rise and 0 for a straight fall', () => {
    const up = Array.from({ length: 30 }, (_, i) => 100 + i);
    const down = Array.from({ length: 30 }, (_, i) => 100 - i);
    expect(rsi(up).at(-1)).toBe(100);
    expect(rsi(down).at(-1)).toBeCloseTo(0);
  });
  it('stays within 0–100', () => {
    const noisy = Array.from({ length: 200 }, (_, i) => 100 + Math.sin(i / 3) * 10 + i * 0.1);
    for (const v of rsi(noisy)) {
      if (v == null) continue;
      expect(v).toBeGreaterThanOrEqual(0);
      expect(v).toBeLessThanOrEqual(100);
    }
  });
});

describe('macd & bollinger', () => {
  it('macd is positive in a steady uptrend', () => {
    const up = Array.from({ length: 80 }, (_, i) => 100 * 1.01 ** i);
    const m = macd(up);
    expect(m.line.at(-1)!).toBeGreaterThan(0);
    expect(m.signal.at(-1)).not.toBeNull();
  });
  it('bollinger bands collapse to the mean for a flat series', () => {
    const flat = Array(30).fill(50);
    const b = bollinger(flat);
    expect(b.upper.at(-1)).toBe(50);
    expect(b.lower.at(-1)).toBe(50);
  });
});

describe('support & resistance', () => {
  it('finds a repeated floor below price and a ceiling above', () => {
    // oscillate between ~90 and ~110 several times, end at 100
    const closes: number[] = [];
    for (let k = 0; k < 6; k++) for (let i = 0; i < 20; i++) closes.push(100 + 10 * Math.sin((i / 20) * Math.PI * 2));
    closes.push(100);
    const levels = supportResistance(candlesFrom(closes));
    const s = levels.find((l) => l.type === 'support');
    const r = levels.find((l) => l.type === 'resistance');
    expect(s && s.price).toBeLessThan(95);
    expect(r && r.price).toBeGreaterThan(105);
  });
});

describe('analyseTechnicals', () => {
  it('returns null with too little data', () => {
    expect(analyseTechnicals(candlesFrom([1, 2, 3]))).toBeNull();
  });
  it('labels a steady rise as an uptrend with bullish bias', () => {
    const up = Array.from({ length: 260 }, (_, i) => 100 + i + Math.sin(i) * 2);
    const rep = analyseTechnicals(candlesFrom(up))!;
    expect(rep.trend.label).toMatch(/uptrend/);
    expect(rep.indicators.sma200).not.toBeNull();
    expect(rep.summary.length).toBeGreaterThan(20);
  });
  it('labels a steady fall as a downtrend', () => {
    const down = Array.from({ length: 260 }, (_, i) => 400 - i + Math.sin(i) * 2);
    expect(analyseTechnicals(candlesFrom(down))!.trend.label).toMatch(/downtrend/);
  });
});
