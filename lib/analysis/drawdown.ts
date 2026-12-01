import type { Candle } from '../market/types';

export type Drawdown = {
  peakIndex: number;
  troughIndex: number;
  peak: number;
  trough: number;
  /** Fall from peak to trough, as a negative fraction (−0.12 = −12%). */
  depth: number;
  /** Move from the trough to the latest close, as a fraction. */
  recovery: number;
};

/** Largest peak-to-trough fall in the series (closing prices). */
export function maxDrawdown(candles: Candle[]): Drawdown | null {
  if (candles.length < 2) return null;
  let peakIdx = 0;
  let best: Drawdown | null = null;
  for (let i = 1; i < candles.length; i++) {
    if (candles[i].close > candles[peakIdx].close) peakIdx = i;
    const depth = (candles[i].close - candles[peakIdx].close) / candles[peakIdx].close;
    if (!best || depth < best.depth) {
      best = { peakIndex: peakIdx, troughIndex: i, peak: candles[peakIdx].close, trough: candles[i].close, depth, recovery: 0 };
    }
  }
  if (!best || best.depth >= 0) return null;
  best.recovery = candles[candles.length - 1].close / best.trough - 1;
  return best;
}
