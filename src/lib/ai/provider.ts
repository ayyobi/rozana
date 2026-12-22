import { serverEnv as env } from '@/lib/server/env';
/**
 * Abstraction du fournisseur IA (côté serveur uniquement).
 * La clé reste dans les variables d'environnement ; elle n'est jamais envoyée au navigateur.
 * Fournisseurs : `anthropic` (par défaut) ou `openai` (toute API compatible OpenAI via AI_BASE_URL).
 */
export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

export interface ChatResult {
  text: string;
  tokensIn: number;
  tokensOut: number;
}

export interface AiProvider {
  name: string;
  chat(system: string, messages: ChatMessage[], maxTokens: number): Promise<ChatResult>;
}

export class AiNotConfigured extends Error {
  constructor() {
    super('ai_not_configured');
  }
}

export class AiProviderError extends Error {
  constructor(public status: number, message: string) {
    super(message);
  }
}



function providerName(): 'anthropic' | 'openai' {
  if (env('AI_PROVIDER')) return env('AI_PROVIDER') === 'openai' ? 'openai' : 'anthropic';
  // Sans AI_PROVIDER : on déduit le fournisseur de la clé présente.
  return !env('AI_API_KEY') && !env('ANTHROPIC_API_KEY') && env('OPENAI_API_KEY') ? 'openai' : 'anthropic';
}

function apiKey(): string | undefined {
  return env('AI_API_KEY') || (providerName() === 'openai' ? env('OPENAI_API_KEY') : env('ANTHROPIC_API_KEY'));
}

/** Modèle par défaut côté Anthropic : rapide et économique. OpenAI demande AI_MODEL explicitement. */
const DEFAULT_ANTHROPIC_MODEL = 'claude-haiku-5-5';

function modelName(): string | undefined {
  return env('AI_MODEL') || (providerName() === 'anthropic' ? DEFAULT_ANTHROPIC_MODEL : undefined);
}

export function aiConfigured(): boolean {
  return !!apiKey() && !!modelName();
}

/** Ce qui manque dans .env (noms de variables uniquement, jamais de valeur). */
export function aiMissing(): string[] {
  const missing: string[] = [];
  if (!apiKey()) missing.push(providerName() === 'openai' ? 'AI_API_KEY (ou OPENAI_API_KEY)' : 'AI_API_KEY (ou ANTHROPIC_API_KEY)');
  if (!modelName()) missing.push('AI_MODEL');
  return missing;
}

/**
 * Les API exigent une conversation qui commence par l'utilisatrice et alterne les rôles.
 * Une question restée sans réponse (erreur précédente) ou un historique tronqué casserait cette règle.
 */
export function normalizeMessages(messages: ChatMessage[]): ChatMessage[] {
  const out: ChatMessage[] = [];
  for (const m of messages) {
    const content = m.content.trim();
    if (!content) continue;
    const last = out[out.length - 1];
    if (last && last.role === m.role) last.content += `\n\n${content}`;
    else out.push({ role: m.role, content });
  }
  while (out.length && out[0]!.role !== 'user') out.shift();
  return out;
}

/** Classe une erreur du fournisseur en code compréhensible pour l'interface. */
export function classifyProviderError(err: AiProviderError): 'bad_key' | 'bad_model' | 'no_credit' | 'provider_quota' | 'provider_error' {
  const msg = err.message.toLowerCase();
  if (err.status === 401 || err.status === 403) return 'bad_key';
  if (msg.includes('credit balance') || msg.includes('insufficient_quota') || msg.includes('billing')) return 'no_credit';
  if (err.status === 404 || msg.includes('model')) return 'bad_model';
  if (err.status === 429) return 'provider_quota';
  return 'provider_error';
}

const anthropic = (key: string, model: string): AiProvider => ({
  name: 'anthropic',
  async chat(system, messages, maxTokens) {
    const res = await fetch(env('AI_BASE_URL') || 'https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'x-api-key': key, 'anthropic-version': '2023-06-01' },
      body: JSON.stringify({ model, max_tokens: maxTokens, system, messages }),
      signal: AbortSignal.timeout(60_000),
    });
    if (!res.ok) throw new AiProviderError(res.status, (await res.text()).slice(0, 300));
    const j = (await res.json()) as { content: Array<{ type: string; text?: string }>; usage?: { input_tokens: number; output_tokens: number } };
    return { text: j.content.filter((c) => c.type === 'text').map((c) => c.text ?? '').join('\n'), tokensIn: j.usage?.input_tokens ?? 0, tokensOut: j.usage?.output_tokens ?? 0 };
  },
});

const openai = (key: string, model: string): AiProvider => ({
  name: 'openai',
  async chat(system, messages, maxTokens) {
    const res = await fetch(`${env('AI_BASE_URL') || 'https://api.openai.com/v1'}/chat/completions`, {
      method: 'POST',
      headers: { 'content-type': 'application/json', authorization: `Bearer ${key}` },
      body: JSON.stringify({ model, max_tokens: maxTokens, messages: [{ role: 'system', content: system }, ...messages] }),
      signal: AbortSignal.timeout(60_000),
    });
    if (!res.ok) throw new AiProviderError(res.status, (await res.text()).slice(0, 300));
    const j = (await res.json()) as { choices: Array<{ message: { content: string } }>; usage?: { prompt_tokens: number; completion_tokens: number } };
    return { text: j.choices[0]?.message.content ?? '', tokensIn: j.usage?.prompt_tokens ?? 0, tokensOut: j.usage?.completion_tokens ?? 0 };
  },
});

export function getProvider(): AiProvider {
  const key = apiKey();
  const model = modelName();
  if (!key || !model) throw new AiNotConfigured();
  return providerName() === 'openai' ? openai(key, model) : anthropic(key, model);
}

export function maxRequestsPerDay(): number {
  return Math.max(1, Number(env('AI_MAX_REQUESTS_PER_DAY') || 50));
}
