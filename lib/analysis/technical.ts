/**
 * Technical indicators and a rules-based reading of them. Pure functions,
 * computed from real candles only. Signals describe what the indicators
 * show; they are not trade recommendations.
 */
import type { Candle } from '../market/types';

export type Series = (number | null)[];

// ───────────────────────── indicators ─────────────────────────

export function sma(values: number[], period: number): Series {
  const out: Series = new Array(values.length).fill(null);
  let sum = 0;
  for (let i = 0; i < values.length; i++) {
    sum += values[i];
    if (i >= period) sum -= values[i - period];
    if (i >= period - 1) out[i] = sum / period;
  }
  return out;
}

/** EMA seeded with the SMA of the first `period` values. */
export function ema(values: number[], period: number): Series {
  const out: Series = new Array(values.length).fill(null);
  if (values.length < period) return out;
  const k = 2 / (period + 1);
  let prev = values.slice(0, period).reduce((a, b) => a + b, 0) / period;
  out[period - 1] = prev;
  for (let i = period; i < values.length; i++) {
    prev = values[i] * k + prev * (1 - k);
    out[i] = prev;
  }
  return out;
}

/** Wilder's RSI. */
export function rsi(closes: number[], period = 14): Series {
  const out: Series = new Array(closes.length).fill(null);
  if (closes.length <= period) return out;
  let gain = 0;
  let loss = 0;
  for (let i = 1; i <= period; i++) {
    const d = closes[i] - closes[i - 1];
    if (d >= 0) gain += d;
    else loss -= d;
  }
  gain /= period;
  loss /= period;
  out[period] = loss === 0 ? 100 : 100 - 100 / (1 + gain / loss);
  for (let i = period + 1; i < closes.length; i++) {
    const d = closes[i] - closes[i - 1];
    gain = (gain * (period - 1) + Math.max(d, 0)) / period;
    loss = (loss * (period - 1) + Math.max(-d, 0)) / period;
    out[i] = loss === 0 ? 100 : 100 - 100 / (1 + gain / loss);
  }
  return out;
}

export function macd(closes: number[], fast = 12, slow = 26, signalPeriod = 9) {
  const ef = ema(closes, fast);
  const es = ema(closes, slow);
  const line: Series = closes.map((_, i) => (ef[i] != null && es[i] != null ? ef[i]! - es[i]! : null));
  const start = line.findIndex((v) => v != null);
  const signal: Series = new Array(closes.length).fill(null);
  if (start >= 0) {
    const sig = ema(line.slice(start) as number[], signalPeriod);
    sig.forEach((v, j) => (signal[start + j] = v));
  }
  const histogram: Series = line.map((v, i) => (v != null && signal[i] != null ? v - signal[i]! : null));
  return { line, signal, histogram };
}

export function bollinger(closes: number[], period = 20, mult = 2) {
  const mid = sma(closes, period);
  const upper: Series = new Array(closes.length).fill(null);
  const lower: Series = new Array(closes.length).fill(null);
  for (let i = period - 1; i < closes.length; i++) {
    const m = mid[i]!;
    let v = 0;
    for (let j = i - period + 1; j <= i; j++) v += (closes[j] - m) ** 2;
    const sd = Math.sqrt(v / period);
    upper[i] = m + mult * sd;
    lower[i] = m - mult * sd;
  }
  return { mid, upper, lower };
}

/** Average true range (simple average), used to size S/R zones. */
export function atr(candles: Candle[], period = 14): number | null {
  if (candles.length <= period) return null;
  let sum = 0;
  for (let i = candles.length - period; i < candles.length; i++) {
    const c = candles[i];
    const pc = candles[i - 1].close;
    sum += Math.max(c.high - c.low, Math.abs(c.high - pc), Math.abs(c.low - pc));
  }
  return sum / period;
}

export type Level = { price: number; touches: number; type: 'support' | 'resistance' };

/**
 * Support/resistance from swing highs & lows over the lookback window,
 * clustered into zones roughly one ATR wide. Returns up to `max` levels
 * on each side of the current price, nearest first.
 */
export function supportResistance(candles: Candle[], lookback = 150, swing = 3, max = 2): Level[] {
  const recent = candles.slice(-lookback);
  if (recent.length < swing * 2 + 5) return [];
  const last = recent[recent.length - 1].close;
  const zone = Math.max(atr(candles) ?? 0, last * 0.01);

  const pivots: number[] = [];
  for (let i = swing; i < recent.length - swing; i++) {
    const win = recent.slice(i - swing, i + swing + 1);
    if (recent[i].high === Math.max(...win.map((c) => c.high))) pivots.push(recent[i].high);
    if (recent[i].low === Math.min(...win.map((c) => c.low))) pivots.push(recent[i].low);
  }

  // cluster
  pivots.sort((a, b) => a - b);
  const clusters: { sum: number; n: number }[] = [];
  for (const p of pivots) {
    const c = clusters[clusters.length - 1];
    if (c && Math.abs(p - c.sum / c.n) <= zone) {
      c.sum += p;
      c.n++;
    } else clusters.push({ sum: p, n: 1 });
  }
  const levels = clusters.map((c) => ({ price: c.sum / c.n, touches: c.n }));

  const supports = levels
    .filter((l) => l.price < last - zone * 0.25)
    .sort((a, b) => b.price - a.price || b.touches - a.touches)
    .filter((l, _i, arr) => l.touches >= 2 || arr.length <= max)
    .slice(0, max)
    .map((l) => ({ ...l, type: 'support' as const }));
  const resistances = levels
    .filter((l) => l.price > last + zone * 0.25)
    .sort((a, b) => a.price - b.price || b.touches - a.touches)
    .filter((l, _i, arr) => l.touches >= 2 || arr.length <= max)
    .slice(0, max)
    .map((l) => ({ ...l, type: 'resistance' as const }));
  return [...supports, ...resistances];
}

// ───────────────────────── analysis ─────────────────────────

export type TrendLabel = 'Strong uptrend' | 'Uptrend' | 'Sideways' | 'Downtrend' | 'Strong downtrend';
export type Bias = 'Bullish' | 'Neutral' | 'Bearish';

export type Signal = { indicator: string; reading: string; bias: Bias };

export type TechnicalReport = {
  lastClose: number;
  lastTime: string;
  changePct: number | null; // vs previous candle, percent
  indicators: {
    rsi: number | null;
    macd: number | null;
    macdSignal: number | null;
    macdHistogram: number | null;
    sma20: number | null;
    sma50: number | null;
    sma200: number | null;
    ema20: number | null;
    bbUpper: number | null;
    bbLower: number | null;
    bbWidthPct: number | null;
    volume: number;
    avgVolume20: number | null;
    volumeRatio: number | null;
  };
  levels: Level[];
  trend: { label: TrendLabel; detail: string };
  signals: Signal[];
  bias: Bias;
  summary: string;
  candleCount: number;
};

const at = (s: Series, i: number) => (i >= 0 && i < s.length ? s[i] : null);

export function analyseTechnicals(candles: Candle[], periodName = 'day'): TechnicalReport | null {
  if (candles.length < 30) return null;
  const closes = candles.map((c) => c.close);
  const vols = candles.map((c) => c.volume);
  const n = candles.length - 1;
  const last = candles[n];

  const s20 = sma(closes, 20);
  const s50 = sma(closes, 50);
  const s200 = sma(closes, 200);
  const e20 = ema(closes, 20);
  const r = rsi(closes);
  const m = macd(closes);
  const bb = bollinger(closes);
  const v20 = sma(vols, 20);

  const ind = {
    rsi: at(r, n),
    macd: at(m.line, n),
    macdSignal: at(m.signal, n),
    macdHistogram: at(m.histogram, n),
    sma20: at(s20, n),
    sma50: at(s50, n),
    sma200: at(s200, n),
    ema20: at(e20, n),
    bbUpper: at(bb.upper, n),
    bbLower: at(bb.lower, n),
    bbWidthPct: at(bb.upper, n) != null && at(bb.mid, n) ? ((at(bb.upper, n)! - at(bb.lower, n)!) / at(bb.mid, n)!) * 100 : null,
    volume: last.volume,
    avgVolume20: at(v20, n - 1), // average of the 20 periods before today
    volumeRatio: at(v20, n - 1) ? last.volume / at(v20, n - 1)! : null,
  };

  // ── trend ──
  const p = last.close;
  const slope50 = at(s50, n) != null && at(s50, n - 10) != null ? (at(s50, n)! - at(s50, n - 10)!) / at(s50, n - 10)! : null;
  let trendScore = 0;
  if (ind.sma50 != null) trendScore += p > ind.sma50 ? 1 : -1;
  if (ind.sma200 != null) trendScore += p > ind.sma200 ? 1 : -1;
  if (ind.sma50 != null && ind.sma200 != null) trendScore += ind.sma50 > ind.sma200 ? 1 : -1;
  if (slope50 != null) trendScore += slope50 > 0.01 ? 1 : slope50 < -0.01 ? -1 : 0;
  const trendLabel: TrendLabel =
    trendScore >= 3 ? 'Strong uptrend' : trendScore >= 1 ? 'Uptrend' : trendScore <= -3 ? 'Strong downtrend' : trendScore <= -1 ? 'Downtrend' : 'Sideways';
  const trendDetail = [
    ind.sma50 != null && `Price is ${p > ind.sma50 ? 'above' : 'below'} the 50-${periodName} average`,
    ind.sma200 != null && `${p > ind.sma200 ? 'above' : 'below'} the 200-${periodName} average`,
    slope50 != null && `and the 50-${periodName} average is ${slope50 > 0.01 ? 'rising' : slope50 < -0.01 ? 'falling' : 'flat'}`,
  ]
    .filter(Boolean)
    .join(', ')
    .replace(/, and/, ' and');

  // ── signals ──
  const signals: Signal[] = [];
  if (ind.rsi != null) {
    const v = ind.rsi.toFixed(0);
    signals.push(
      ind.rsi >= 70
        ? { indicator: 'RSI (14)', reading: `${v}: overbought zone; the recent rise may be stretched.`, bias: 'Bearish' }
        : ind.rsi <= 30
          ? { indicator: 'RSI (14)', reading: `${v}: oversold zone; the recent fall may be stretched.`, bias: 'Bullish' }
          : ind.rsi >= 55
            ? { indicator: 'RSI (14)', reading: `${v}: positive momentum without being overbought.`, bias: 'Bullish' }
            : ind.rsi <= 45
              ? { indicator: 'RSI (14)', reading: `${v}: momentum is soft.`, bias: 'Bearish' }
              : { indicator: 'RSI (14)', reading: `${v}: neutral momentum.`, bias: 'Neutral' },
    );
  }
  if (ind.macd != null && ind.macdSignal != null) {
    const prevH = at(m.histogram, n - 1);
    const crossed = prevH != null && ind.macdHistogram != null && Math.sign(prevH) !== Math.sign(ind.macdHistogram);
    const above = ind.macd > ind.macdSignal;
    signals.push({
      indicator: 'MACD',
      reading: `${crossed ? 'Just crossed' : 'Is'} ${above ? 'above' : 'below'} its signal line: momentum is ${above ? 'improving' : 'weakening'}.`,
      bias: above ? 'Bullish' : 'Bearish',
    });
  }
  if (ind.sma200 != null) {
    signals.push({
      indicator: 'SMA 200',
      reading: `Price is ${p > ind.sma200 ? 'above' : 'below'} the 200-${periodName} average (long-term ${p > ind.sma200 ? 'uptrend' : 'downtrend'}).`,
      bias: p > ind.sma200 ? 'Bullish' : 'Bearish',
    });
  }
  if (ind.sma50 != null && ind.sma200 != null) {
    // golden / death cross in the last 20 periods
    let cross: 'golden' | 'death' | null = null;
    for (let i = Math.max(1, n - 20); i <= n; i++) {
      const a = at(s50, i), b = at(s200, i), pa = at(s50, i - 1), pb = at(s200, i - 1);
      if (a == null || b == null || pa == null || pb == null) continue;
      if (pa <= pb && a > b) cross = 'golden';
      if (pa >= pb && a < b) cross = 'death';
    }
    if (cross)
      signals.push({
        indicator: 'SMA 50 / 200',
        reading:
          cross === 'golden'
            ? 'Recent “golden cross”: the 50 average moved above the 200, often read as a bullish shift.'
            : 'Recent “death cross”: the 50 average moved below the 200, often read as a bearish shift.',
        bias: cross === 'golden' ? 'Bullish' : 'Bearish',
      });
  }
  if (ind.bbUpper != null && ind.bbLower != null) {
    signals.push(
      p >= ind.bbUpper
        ? { indicator: 'Bollinger Bands', reading: 'Price is at or above the upper band, stretched to the upside.', bias: 'Bearish' }
        : p <= ind.bbLower
          ? { indicator: 'Bollinger Bands', reading: 'Price is at or below the lower band, stretched to the downside.', bias: 'Bullish' }
          : { indicator: 'Bollinger Bands', reading: `Price is inside the bands (band width ${ind.bbWidthPct?.toFixed(1)}% of price).`, bias: 'Neutral' },
    );
  }
  if (ind.volumeRatio != null) {
    const up = last.close >= last.open;
    signals.push(
      ind.volumeRatio >= 1.5
        ? {
            indicator: 'Volume',
            reading: `${ind.volumeRatio.toFixed(1)}× the 20-${periodName} average on a ${up ? 'rising' : 'falling'} candle, so the move has strong participation.`,
            bias: up ? 'Bullish' : 'Bearish',
          }
        : { indicator: 'Volume', reading: `${ind.volumeRatio.toFixed(1)}× the 20-${periodName} average: normal participation.`, bias: 'Neutral' },
    );
  }

  const levels = supportResistance(candles);

  const bull = signals.filter((s) => s.bias === 'Bullish').length + (trendLabel.includes('up') ? 1 : 0);
  const bear = signals.filter((s) => s.bias === 'Bearish').length + (trendLabel.includes('down') ? 1 : 0);
  const bias: Bias = bull - bear >= 2 ? 'Bullish' : bear - bull >= 2 ? 'Bearish' : 'Neutral';

  const sup = levels.find((l) => l.type === 'support');
  const res = levels.find((l) => l.type === 'resistance');
  const summary = [
    `The stock is ${trendLabel === 'Sideways' ? 'moving sideways' : `in a${trendLabel.startsWith('U') ? 'n' : ''} ${trendLabel.toLowerCase()}`}: ${trendDetail.charAt(0).toLowerCase()}${trendDetail.slice(1)}.`,
    `Of the indicators we track, ${bull} lean bullish and ${bear} lean bearish, giving an overall ${bias.toLowerCase()} technical picture.`,
    sup || res
      ? `Nearest ${sup ? `support is around ${sup.price.toFixed(2)}` : ''}${sup && res ? ' and ' : ''}${res ? `resistance around ${res.price.toFixed(2)}` : ''}.`
      : '',
  ]
    .filter(Boolean)
    .join(' ');

  const prev = candles[n - 1];
  return {
    lastClose: last.close,
    lastTime: last.time,
    changePct: prev ? ((last.close - prev.close) / prev.close) * 100 : null,
    indicators: ind,
    levels,
    trend: { label: trendLabel, detail: trendDetail },
    signals,
    bias,
    summary,
    candleCount: candles.length,
  };
}

/** Indicator series for the chart, aligned to candle times. */
export function chartSeries(candles: Candle[]) {
  const closes = candles.map((c) => c.close);
  const t = candles.map((c) => c.time);
  const pack = (s: Series) => s.flatMap((v, i) => (v == null ? [] : [{ time: t[i], value: +v.toFixed(4) }]));
  const m = macd(closes);
  const bb = bollinger(closes);
  return {
    sma20: pack(sma(closes, 20)),
    sma50: pack(sma(closes, 50)),
    sma200: pack(sma(closes, 200)),
    ema20: pack(ema(closes, 20)),
    bbUpper: pack(bb.upper),
    bbLower: pack(bb.lower),
    rsi: pack(rsi(closes)),
    macd: pack(m.line),
    macdSignal: pack(m.signal),
    macdHistogram: pack(m.histogram),
  };
}
