import 'server-only';

export type TurnstileResult = 'ok' | 'invalid' | 'unavailable';

export async function verifyContactTurnstile(token: unknown): Promise<TurnstileResult> {
  if (typeof token !== 'string' || token.length === 0 || token.length > 2048 || token.trim() !== token) return 'invalid';
  const development = process.env.NODE_ENV === 'development';
  const secret = development ? '1x0000000000000000000000000000000AA' : process.env.TURNSTILE_SECRET_KEY?.trim();
  if (!secret || (!development && /^[123]x0{10,}/i.test(secret))) return 'unavailable';
  try {
    const response = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ secret, response: token }),
      cache: 'no-store',
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) return 'unavailable';
    const result = await response.json();
    if (result?.success !== true) {
      const codes = Array.isArray(result?.['error-codes']) ? result['error-codes'] : [];
      if (codes.some((code: unknown) => ['internal-error', 'invalid-input-secret', 'missing-input-secret'].includes(String(code)))) return 'unavailable';
      return 'invalid';
    }
    if (!development && (result.action !== 'contact' || !['labelmoto.fr', 'www.labelmoto.fr'].includes(result.hostname))) return 'invalid';
    return 'ok';
  } catch {
    return 'unavailable';
  }
}
