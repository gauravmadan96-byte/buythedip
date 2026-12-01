import { z } from 'zod';
import { analyseFundamentals } from '@/lib/analysis/fundamental';
import { AI_SYSTEM_PROMPT, aiContext, answerIntent, classify, HELP, INTENTS, isAdviceRequest, REFUSAL, type Answer, type Intent } from '@/lib/assistant/intents';
import { getCompany } from '@/lib/market';
import { isValidSymbol } from '@/lib/market/symbols';
import { clientIp, jsonError, rateLimit } from '@/lib/rate-limit';

export const maxDuration = 30;

const body = z.object({
  symbol: z.string().trim().toUpperCase().refine(isValidSymbol),
  intent: z.enum(Object.keys(INTENTS) as [Intent, ...Intent[]]).optional(),
  question: z.string().trim().min(2).max(300).optional(),
});

/**
 * POST /api/ask { symbol, intent? , question? }
 * Educational Q&A about one stock. Preset intents are answered from data;
 * free text is screened for advice requests, matched to an intent if
 * possible, and otherwise sent to Claude (only if ANTHROPIC_API_KEY is set).
 */
export async function POST(req: Request) {
  const rl = rateLimit(`ask:${clientIp(req)}`, 15, 60_000);
  if (!rl.ok) return jsonError('You’re asking quickly. Please wait a moment and try again.', 429);

  const parsed = body.safeParse(await req.json().catch(() => null));
  if (!parsed.success || (!parsed.data.intent && !parsed.data.question)) return jsonError('Ask a question about this stock.', 400);
  const { symbol, intent, question } = parsed.data;

  if (question && isAdviceRequest(question)) return Response.json({ ok: true, answer: REFUSAL });

  let company;
  try {
    company = await getCompany(symbol);
  } catch {
    return jsonError('Company data is temporarily unavailable. Please try again shortly.', 503);
  }
  if (!company) return jsonError('Stock not found.', 404);
  const report = analyseFundamentals(company);

  const chosen = intent ?? (question ? classify(question) : null);
  if (chosen) return Response.json({ ok: true, answer: answerIntent(chosen, company, report) });

  const ai = await askClaude(question!, aiContext(company, report));
  return Response.json({ ok: true, answer: ai ?? HELP });
}

async function askClaude(question: string, context: object): Promise<Answer | null> {
  const key = process.env.ANTHROPIC_API_KEY;
  if (!key) return null;
  try {
    const res = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'x-api-key': key, 'anthropic-version': '2023-06-01' },
      body: JSON.stringify({
        model: process.env.ASSISTANT_MODEL || 'claude-haiku-5-5',
        max_tokens: 400,
        system: AI_SYSTEM_PROMPT,
        messages: [{ role: 'user', content: `Context (JSON):\n${JSON.stringify(context)}\n\nQuestion: ${question}` }],
      }),
      signal: AbortSignal.timeout(20_000),
    });
    if (!res.ok) {
      console.error('[ask] Claude API error', res.status, await res.text().catch(() => ''));
      return null;
    }
    const data = (await res.json()) as { content?: { type: string; text?: string }[] };
    const text = data.content?.filter((c) => c.type === 'text').map((c) => c.text).join('\n').trim();
    if (!text) return null;
    // Belt and braces: never pass through anything that reads like a recommendation.
    if (/\b(you should|i recommend|i'd recommend|good time to|strong buy|consider buying|consider selling)\b/i.test(text)) return REFUSAL;
    return { kind: 'ai', text };
  } catch (e) {
    console.error('[ask] Claude request failed', e instanceof Error ? e.message : e);
    return null;
  }
}
