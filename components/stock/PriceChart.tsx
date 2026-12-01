'use client';

import {
  CandlestickSeries,
  ColorType,
  createChart,
  CrosshairMode,
  HistogramSeries,
  LineSeries,
  LineStyle,
  type IChartApi,
  type UTCTimestamp,
} from 'lightweight-charts';
import { useEffect, useRef, useState } from 'react';
import type { chartSeries, Level } from '@/lib/analysis/technical';
import type { Candle, Interval } from '@/lib/market/types';
import { cn } from '@/lib/utils';

type SeriesData = ReturnType<typeof chartSeries>;
type Overlay = 'sma20' | 'sma50' | 'sma200' | 'ema20' | 'bb';

const OVERLAYS: { key: Overlay; label: string; color: string }[] = [
  { key: 'sma20', label: 'SMA 20', color: '#f5c451' },
  { key: 'sma50', label: 'SMA 50', color: '#6aa8ff' },
  { key: 'sma200', label: 'SMA 200', color: '#e879f9' },
  { key: 'ema20', label: 'EMA 20', color: '#34d399' },
  { key: 'bb', label: 'Bollinger', color: '#94a3b8' },
];

const INTERVALS: { key: Interval; label: string }[] = [
  { key: '1d', label: 'Daily' },
  { key: '1wk', label: 'Weekly' },
  { key: '1mo', label: 'Monthly' },
];

const toTime = (d: string) => (Date.parse(`${d}T00:00:00Z`) / 1000) as UTCTimestamp;
const line = (pts: { time: string; value: number }[]) => pts.map((p) => ({ time: toTime(p.time), value: p.value }));

/**
 * Interactive TradingView Lightweight Chart: candles + volume, optional
 * overlays, RSI and MACD panes, support/resistance lines, and
 * daily/weekly/monthly timeframes (fetched from /api/chart).
 */
export function PriceChart({
  symbol,
  initial,
}: {
  symbol: string;
  initial: { candles: Candle[]; series: SeriesData; levels: Level[] };
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const chartRef = useRef<IChartApi | null>(null);
  const [interval, setIntervalKey] = useState<Interval>('1d');
  const [fetched, setFetched] = useState<Partial<Record<Interval, typeof initial>>>({});
  const [overlays, setOverlays] = useState<Record<Overlay, boolean>>({ sma20: true, sma50: true, sma200: true, ema20: false, bb: false });
  const [errors, setErrors] = useState<Partial<Record<Interval, string>>>({});
  const data = interval === '1d' ? initial : fetched[interval];
  const error = errors[interval] ?? '';
  const loading = !data && !error;

  // Fetch weekly / monthly data on demand (once per timeframe)
  useEffect(() => {
    if (interval === '1d' || fetched[interval] || errors[interval]) return;
    let cancelled = false;
    fetch(`/api/chart/${encodeURIComponent(symbol)}?interval=${interval}`)
      .then(async (r) => {
        const j = await r.json();
        if (!r.ok) throw new Error(j.error || 'Could not load chart data.');
        if (!cancelled) setFetched((f) => ({ ...f, [interval]: { candles: j.candles, series: j.series, levels: j.report?.levels ?? [] } }));
      })
      .catch((e: Error) => !cancelled && setErrors((er) => ({ ...er, [interval]: e.message })));
    return () => {
      cancelled = true;
    };
  }, [interval, symbol, fetched, errors]);

  // (Re)build the chart whenever data or overlays change
  useEffect(() => {
    const el = containerRef.current;
    if (!el || !data || data.candles.length === 0) return;

    const chart = createChart(el, {
      autoSize: true,
      layout: {
        background: { type: ColorType.Solid, color: '#08183a' },
        textColor: '#a9b4c8',
        fontFamily: 'Inter, system-ui, sans-serif',
        panes: { separatorColor: '#1a3a70', separatorHoverColor: '#1f4580' },
      },
      grid: { vertLines: { color: 'rgba(26,58,112,0.35)' }, horzLines: { color: 'rgba(26,58,112,0.35)' } },
      crosshair: { mode: CrosshairMode.Normal },
      rightPriceScale: { borderColor: '#1a3a70' },
      timeScale: { borderColor: '#1a3a70', timeVisible: false },
    });
    chartRef.current = chart;

    // Pane 0: price
    const candles = chart.addSeries(CandlestickSeries, {
      upColor: '#34c38f',
      downColor: '#ef5d68',
      borderVisible: false,
      wickUpColor: '#34c38f',
      wickDownColor: '#ef5d68',
    });
    candles.setData(data.candles.map((c) => ({ time: toTime(c.time), open: c.open, high: c.high, low: c.low, close: c.close })));

    const volume = chart.addSeries(HistogramSeries, { priceFormat: { type: 'volume' }, priceScaleId: 'vol', lastValueVisible: false, priceLineVisible: false });
    volume.priceScale().applyOptions({ scaleMargins: { top: 0.82, bottom: 0 } });
    volume.setData(
      data.candles.map((c) => ({ time: toTime(c.time), value: c.volume, color: c.close >= c.open ? 'rgba(52,195,143,0.35)' : 'rgba(239,93,104,0.35)' })),
    );

    const addLine = (pts: { time: string; value: number }[], color: string, width: 1 | 2 = 2, pane = 0, style = LineStyle.Solid) => {
      const s = chart.addSeries(LineSeries, { color, lineWidth: width, lineStyle: style, priceLineVisible: false, lastValueVisible: false, crosshairMarkerVisible: false }, pane);
      s.setData(line(pts));
      return s;
    };
    for (const o of OVERLAYS) {
      if (!overlays[o.key]) continue;
      if (o.key === 'bb') {
        addLine(data.series.bbUpper, o.color, 1, 0, LineStyle.Dashed);
        addLine(data.series.bbLower, o.color, 1, 0, LineStyle.Dashed);
      } else addLine(data.series[o.key], o.color);
    }

    // Support / resistance
    for (const l of data.levels) {
      candles.createPriceLine({
        price: l.price,
        color: l.type === 'support' ? '#34c38f' : '#ef5d68',
        lineWidth: 1,
        lineStyle: LineStyle.Dotted,
        axisLabelVisible: true,
        title: l.type === 'support' ? 'Support' : 'Resistance',
      });
    }

    // Pane 1: RSI
    const rsiSeries = addLine(data.series.rsi, '#b48cff', 2, 1);
    rsiSeries.createPriceLine({ price: 70, color: '#7d8aa3', lineWidth: 1, lineStyle: LineStyle.Dashed, axisLabelVisible: false, title: '70' });
    rsiSeries.createPriceLine({ price: 30, color: '#7d8aa3', lineWidth: 1, lineStyle: LineStyle.Dashed, axisLabelVisible: false, title: '30' });

    // Pane 2: MACD
    const hist = chart.addSeries(HistogramSeries, { priceLineVisible: false, lastValueVisible: false }, 2);
    hist.setData(data.series.macdHistogram.map((p) => ({ time: toTime(p.time), value: p.value, color: p.value >= 0 ? 'rgba(52,195,143,0.6)' : 'rgba(239,93,104,0.6)' })));
    addLine(data.series.macd, '#6aa8ff', 2, 2);
    addLine(data.series.macdSignal, '#f5c451', 1, 2);

    const panes = chart.panes();
    panes[0]?.setStretchFactor(3);
    panes[1]?.setStretchFactor(1);
    panes[2]?.setStretchFactor(1);

    // Show the most recent ~9 months / 3 years / 10 years by default
    const visible = interval === '1d' ? 190 : interval === '1wk' ? 160 : 120;
    const n = data.candles.length;
    chart.timeScale().setVisibleLogicalRange({ from: Math.max(0, n - visible), to: n + 2 });

    return () => {
      chart.remove();
      chartRef.current = null;
    };
  }, [data, overlays, interval]);

  return (
    <div className="card overflow-hidden p-0">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-navy-700/70 p-3 sm:p-4">
        <div className="inline-flex rounded-lg border border-navy-700 bg-navy-950 p-1" role="radiogroup" aria-label="Timeframe">
          {INTERVALS.map((i) => (
            <button
              key={i.key}
              type="button"
              role="radio"
              aria-checked={interval === i.key}
              onClick={() => setIntervalKey(i.key)}
              className={cn('rounded-md px-3 py-1 text-sm font-medium', interval === i.key ? 'bg-sea text-navy-950' : 'text-ink-muted hover:text-white')}
            >
              {i.label}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap gap-1.5" aria-label="Indicators on chart">
          {OVERLAYS.map((o) => (
            <button
              key={o.key}
              type="button"
              aria-pressed={overlays[o.key]}
              onClick={() => setOverlays((s) => ({ ...s, [o.key]: !s[o.key] }))}
              className={cn(
                'flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs font-medium',
                overlays[o.key] ? 'border-navy-700 bg-navy-800 text-white' : 'border-transparent text-ink-subtle hover:text-white',
              )}
            >
              <span className="h-0.5 w-3 rounded" style={{ background: o.color }} />
              {o.label}
            </button>
          ))}
        </div>
      </div>
      <div className="relative">
        <div ref={containerRef} className="h-[520px] w-full sm:h-[600px]" role="img" aria-label={`Candlestick chart for ${symbol} with volume, RSI and MACD`} />
        {(loading || error) && (
          <div className="absolute inset-0 flex items-center justify-center bg-navy-900/80 text-sm text-ink-muted">
            {loading ? 'Loading chart…' : error}
          </div>
        )}
      </div>
      <p className="border-t border-navy-700/70 px-4 py-2 text-[11px] text-ink-subtle">
        Panes: price with volume · RSI (14) · MACD (12, 26, 9). Dotted lines mark support and resistance. Drag to scroll, pinch or wheel to zoom.
      </p>
    </div>
  );
}
