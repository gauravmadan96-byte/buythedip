'use client';

import { useId, useState } from 'react';
import { cn } from '@/lib/utils';

const inr = (n: number, d = 0) => '₹' + n.toLocaleString('en-IN', { maximumFractionDigits: d, minimumFractionDigits: d });

/**
 * Position-size calculator: how many shares to buy so that hitting your
 * stop-loss costs no more than a fixed % of capital. The core of the
 * risk-management module, usable by anyone.
 */
export function PositionSizeCalculator() {
  const id = useId();
  const [v, setV] = useState({ capital: '100000', risk: '1', entry: '500', stop: '485', target: '530', side: 'long' as 'long' | 'short' });
  const set = (k: keyof typeof v) => (e: React.ChangeEvent<HTMLInputElement>) => setV((s) => ({ ...s, [k]: e.target.value }));

  const capital = parseFloat(v.capital);
  const riskPct = parseFloat(v.risk);
  const entry = parseFloat(v.entry);
  const stop = parseFloat(v.stop);
  const target = parseFloat(v.target);
  const long = v.side === 'long';

  let error = '';
  if (!(capital > 0)) error = 'Enter your trading capital.';
  else if (!(riskPct > 0) || riskPct > 100) error = 'Risk per trade should be between 0.1% and 100%.';
  else if (!(entry > 0) || !(stop > 0)) error = 'Enter an entry price and a stop-loss price.';
  else if (long ? stop >= entry : stop <= entry) error = long ? 'For a buy trade, the stop-loss must be below the entry price.' : 'For a short trade, the stop-loss must be above the entry price.';

  const maxLoss = (capital * riskPct) / 100;
  const perShare = Math.abs(entry - stop);
  const qty = error ? 0 : Math.floor(maxLoss / perShare);
  const value = qty * entry;
  const deployed = (value / capital) * 100;
  const hasTarget = !error && target > 0 && (long ? target > entry : target < entry);
  const reward = hasTarget ? Math.abs(target - entry) : 0;
  const rr = hasTarget ? reward / perShare : 0;

  const field = 'mt-1.5 block w-full rounded-lg border border-navy-700 bg-navy-950 px-3.5 py-2.5 text-white tabular-nums focus:border-sea focus:outline-none focus:ring-2 focus:ring-sea/50';
  const label = 'block text-sm font-medium text-ink-muted';

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_1.1fr]">
      <form className="card space-y-4 p-6" onSubmit={(e) => e.preventDefault()} aria-describedby={`${id}-note`}>
        <fieldset>
          <legend className={label}>Trade direction</legend>
          <div className="mt-1.5 grid grid-cols-2 gap-1 rounded-lg border border-navy-700 bg-navy-950 p-1">
            {(['long', 'short'] as const).map((s) => (
              <label key={s} className={cn('cursor-pointer rounded-md py-2 text-center text-sm font-semibold', v.side === s ? (s === 'long' ? 'bg-sea text-navy-950' : 'bg-down text-white') : 'text-ink-muted hover:text-white')}>
                <input type="radio" name="side" value={s} checked={v.side === s} onChange={() => setV((x) => ({ ...x, side: s }))} className="sr-only" />
                {s === 'long' ? 'Buy (long)' : 'Sell (short)'}
              </label>
            ))}
          </div>
        </fieldset>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor={`${id}-capital`} className={label}>Trading capital (₹)</label>
            <input id={`${id}-capital`} inputMode="decimal" value={v.capital} onChange={set('capital')} className={field} />
          </div>
          <div>
            <label htmlFor={`${id}-risk`} className={label}>Risk per trade (%)</label>
            <input id={`${id}-risk`} inputMode="decimal" value={v.risk} onChange={set('risk')} className={field} />
          </div>
          <div>
            <label htmlFor={`${id}-entry`} className={label}>Entry price (₹)</label>
            <input id={`${id}-entry`} inputMode="decimal" value={v.entry} onChange={set('entry')} className={field} />
          </div>
          <div>
            <label htmlFor={`${id}-stop`} className={label}>Stop-loss price (₹)</label>
            <input id={`${id}-stop`} inputMode="decimal" value={v.stop} onChange={set('stop')} className={field} />
          </div>
          <div className="sm:col-span-2">
            <label htmlFor={`${id}-target`} className={label}>
              Target price (₹) <span className="text-ink-subtle">(optional)</span>
            </label>
            <input id={`${id}-target`} inputMode="decimal" value={v.target} onChange={set('target')} className={field} />
          </div>
        </div>
        <p id={`${id}-note`} className="text-xs leading-relaxed text-ink-subtle">
          Many disciplined traders risk 0.5–2% of capital per trade. Brokerage, taxes and slippage are not included.
        </p>
      </form>

      <div className="card p-6" aria-live="polite">
        {error ? (
          <p className="text-ink-muted">{error}</p>
        ) : (
          <>
            <p className="text-sm text-ink-muted">Quantity to {long ? 'buy' : 'sell'}</p>
            <p className="mt-1 font-display text-5xl font-bold tabular-nums text-white">
              {qty.toLocaleString('en-IN')} <span className="text-2xl font-semibold text-ink-muted">shares</span>
            </p>
            {qty === 0 && <p className="mt-2 text-sm text-gold-light">Your stop-loss is too far for this risk amount. Widen your risk % or tighten the stop.</p>}
            <dl className="mt-6 divide-y divide-navy-700 text-sm">
              {[
                ['Maximum loss if stop-loss hits', inr(qty * perShare), 'text-[#ff5a5d]'],
                ['Your risk budget', `${inr(maxLoss)} (${riskPct}% of capital)`, 'text-white'],
                ['Risk per share', inr(perShare, 2), 'text-white'],
                ['Position value', `${inr(value)} (${deployed.toFixed(1)}% of capital)`, deployed > 100 ? 'text-gold-light' : 'text-white'],
                ...(hasTarget ? [['Potential reward at target', inr(qty * reward), 'text-sea-light'], ['Risk : reward', `1 : ${rr.toFixed(2)}`, rr >= 2 ? 'text-sea-light' : rr >= 1 ? 'text-white' : 'text-gold-light']] : []),
              ].map(([k, val, cls]) => (
                <div key={k} className="flex items-baseline justify-between gap-4 py-3">
                  <dt className="text-ink-muted">{k}</dt>
                  <dd className={cn('text-right font-semibold tabular-nums', cls)}>{val}</dd>
                </div>
              ))}
            </dl>
            {deployed > 100 && <p className="mt-3 text-xs text-gold-light">This position is larger than your capital and would need leverage. Leverage magnifies losses too.</p>}
            {hasTarget && rr < 1 && <p className="mt-3 text-xs text-gold-light">Your potential loss is bigger than your potential gain on this trade.</p>}
          </>
        )}
      </div>
    </div>
  );
}
