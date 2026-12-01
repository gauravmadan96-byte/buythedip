'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { INTENTS, type Answer, type Intent } from '@/lib/assistant/intents';
import { cn } from '@/lib/utils';

type Turn = { id: number; q: string; a?: Answer; error?: string };

/**
 * "Ask about this stock": preset questions plus free text. Answers explain
 * the company's numbers; it never gives buy/sell/hold advice or predictions.
 */
export function StockAssistant({ symbol, companyName }: { symbol: string; companyName: string }) {
  const [turns, setTurns] = useState<Turn[]>([]);
  const [input, setInput] = useState('');
  const [busy, setBusy] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);
  const idRef = useRef(0);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: 'smooth' });
  }, [turns]);

  async function ask(payload: { intent?: Intent; question?: string }, label: string) {
    if (busy) return;
    const id = ++idRef.current;
    setTurns((t) => [...t, { id, q: label }]);
    setBusy(true);
    try {
      const res = await fetch('/api/ask', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ symbol, ...payload }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) throw new Error(data.error || 'Something went wrong. Please try again.');
      setTurns((t) => t.map((x) => (x.id === id ? { ...x, a: data.answer } : x)));
    } catch (e) {
      setTurns((t) => t.map((x) => (x.id === id ? { ...x, error: (e as Error).message } : x)));
    } finally {
      setBusy(false);
    }
  }

  const asked = new Set(turns.map((t) => t.q));

  return (
    <div className="rounded-3xl border border-navy-700/70 bg-navy-850">
      <div className="border-b border-navy-700/70 p-6 sm:p-8">
        <h2 id="ask-heading" className="text-2xl font-semibold text-white">
          Ask about {companyName}
        </h2>
        <p className="mt-2 max-w-2xl text-ink-muted">
          Get plain-language answers built from this company’s reported numbers. It explains; it won’t tell you what to buy or sell.
        </p>
        <div className="mt-5 flex flex-wrap gap-2">
          {(Object.entries(INTENTS) as [Intent, string][]).map(([intent, label]) => (
            <button
              key={intent}
              type="button"
              disabled={busy || asked.has(label)}
              onClick={() => ask({ intent }, label)}
              className="rounded-full border border-navy-700 bg-navy-950/60 px-3.5 py-1.5 text-sm text-ink-muted transition-colors hover:border-sea/50 hover:text-white disabled:opacity-40"
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {turns.length > 0 && (
        <div ref={listRef} data-lenis-prevent className="max-h-[28rem] space-y-6 overflow-y-auto p-6 sm:p-8" aria-live="polite">
          {turns.map((t) => (
            <div key={t.id} className="space-y-3">
              <p className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-md bg-sea/20 px-4 py-2.5 text-white">{t.q}</p>
              {t.a ? (
                <div
                  className={cn(
                    'max-w-[92%] animate-pop-in rounded-2xl rounded-bl-md border px-4 py-3 leading-relaxed motion-reduce:animate-none',
                    t.a.kind === 'refusal' ? 'border-dip/30 bg-dip/10 text-ink-muted' : 'border-navy-700/70 bg-navy-950/60 text-ink-muted',
                  )}
                >
                  <p className="whitespace-pre-line">{t.a.text}</p>
                  {t.a.learn && (
                    <Link href={t.a.learn.href} className="mt-2 inline-block text-sm font-medium text-sea-light underline-offset-4 hover:underline">
                      {t.a.learn.label}
                    </Link>
                  )}
                  {t.a.kind === 'ai' && <p className="mt-2 text-[11px] text-ink-subtle">AI-generated from this report’s data. Check important figures in the annual report.</p>}
                </div>
              ) : t.error ? (
                <p className="max-w-[92%] rounded-2xl border border-red-400/30 bg-red-500/10 px-4 py-3 text-sm text-red-200">{t.error}</p>
              ) : (
                <div className="flex w-16 gap-1.5 rounded-2xl bg-navy-950/60 px-4 py-4" aria-label="Thinking">
                  {[0, 1, 2].map((i) => (
                    <span key={i} className="h-1.5 w-1.5 animate-bounce rounded-full bg-ink-subtle" style={{ animationDelay: `${i * 120}ms` }} />
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      <form
        onSubmit={(e) => {
          e.preventDefault();
          const q = input.trim();
          if (q.length < 2) return;
          setInput('');
          ask({ question: q }, q);
        }}
        className="flex gap-2 border-t border-navy-700/70 p-4 sm:p-5"
      >
        <label htmlFor="ask-input" className="sr-only">
          Your question
        </label>
        <input
          id="ask-input"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          maxLength={300}
          placeholder="Ask in your own words, e.g. “How much debt does it have?”"
          className="h-11 flex-1 rounded-full border border-navy-700 bg-navy-950 px-4 text-white placeholder:text-ink-subtle focus:border-sea focus:outline-none"
        />
        <button type="submit" disabled={busy || input.trim().length < 2} className="h-11 rounded-full bg-sea px-5 text-sm font-semibold text-navy-950 hover:bg-sea-dark disabled:opacity-50">
          Ask
        </button>
      </form>
    </div>
  );
}
