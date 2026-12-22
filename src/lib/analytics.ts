// Une seule initialisation GA4 par document, apres consentement explicite.
export const ANALYTICS_CONSENT_KEY = 'label-moto-analytics-consent-v2';
export const ANALYTICS_CONSENT_DATE_KEY = 'label-moto-analytics-consent-v2-at';
// Même durée pour l’acceptation et le refus : six mois environ (180 jours).
const CONSENT_TTL_MS = 180 * 24 * 60 * 60 * 1000;
export const ANALYTICS_PREFERENCES_EVENT = 'labelmoto:analytics-preferences';
const GA_ID = process.env.NEXT_PUBLIC_GA_ID;
const TEST_ID = process.env.NEXT_PUBLIC_GA_TEST_ID;

type Consent = 'accepted' | 'declined';
type Params = Record<string, string | number | boolean>;
type AnalyticsWindow = Window & {
  dataLayer?: unknown[];
  gtag?: (...args: unknown[]) => void;
  [key: `ga-disable-${string}`]: boolean | undefined;
};

let configuredId: string | null = null;
let enabled = false;
let memoryConsent: Consent | null = null;
let memoryConsentAt = 0;
let memoryOnly = false;

function consentSnapshot(): { value: Consent | null; at: number } {
  if (typeof window === 'undefined') return { value: null, at: 0 };
  if (memoryOnly) return { value: memoryConsent, at: memoryConsentAt };
  try {
    const value = window.localStorage.getItem(ANALYTICS_CONSENT_KEY);
    const at = Number(window.localStorage.getItem(ANALYTICS_CONSENT_DATE_KEY));
    return { value: value === 'accepted' || value === 'declined' ? value : null, at };
  } catch { return { value: memoryConsent, at: memoryConsentAt }; }
}

export function analyticsConsentRemainingMs(): number {
  const { value, at } = consentSnapshot();
  const age = Date.now() - at;
  return value && Number.isFinite(at) && at > 0 && age >= 0 && age < CONSENT_TTL_MS
    ? CONSENT_TTL_MS - age : 0;
}

export function readAnalyticsConsent(): Consent | null {
  return analyticsConsentRemainingMs() > 0 ? consentSnapshot().value : null;
}

export function writeAnalyticsConsent(value: Consent): void {
  memoryConsent = value;
  memoryConsentAt = Date.now();
  memoryOnly = false;
  try {
    window.localStorage.removeItem(ANALYTICS_CONSENT_KEY);
    window.localStorage.setItem(ANALYTICS_CONSENT_DATE_KEY, String(memoryConsentAt));
    window.localStorage.setItem(ANALYTICS_CONSENT_KEY, value);
  } catch { memoryOnly = true; }
}

export function resetAnalyticsConsentCache(): void {
  memoryConsent = null;
  memoryConsentAt = 0;
  memoryOnly = false;
}

function measurementId(): string | undefined {
  if (typeof window === 'undefined') return undefined;
  const host = window.location.hostname;
  const valid = (id?: string): id is string => !!id && /^G-[A-Z0-9]+$/.test(id);
  if (process.env.NODE_ENV === 'production' &&
      (host === 'labelmoto.fr' || host === 'www.labelmoto.fr') && valid(GA_ID)) {
    return GA_ID;
  }
  if ((host === 'localhost' || host === '127.0.0.1' || host === '[::1]') &&
      valid(TEST_ID) && TEST_ID !== GA_ID && !!GA_ID) {
    return TEST_ID;
  }
  return undefined;
}

export function setAnalyticsEnabled(allow: boolean): void {
  if (typeof window === 'undefined') return;
  const id = measurementId();
  const w = window as unknown as AnalyticsWindow;
  enabled = !!id && allow && readAnalyticsConsent() === 'accepted';
  if (!id) return;

  // Le mecanisme officiel Google bloque aussi les evenements automatiques.
  w[`ga-disable-${id}`] = !enabled;
  if (!enabled || configuredId === id) return;

  w.dataLayer = w.dataLayer || [];
  w.gtag = w.gtag || function () { w.dataLayer!.push(arguments); };
  w.gtag('consent', 'default', {
    analytics_storage: 'granted',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
  });
  w.gtag('js', new Date());
  w.gtag('config', id, {
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
  });
  configuredId = id;

  const script = document.createElement('script');
  script.id = 'labelmoto-ga4';
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`;
  document.head.appendChild(script);
}

export function clearAnalyticsCookies(): void {
  if (typeof document === 'undefined') return;
  try {
    for (const entry of document.cookie.split(';')) {
      const name = entry.trim().split('=')[0];
      if (!/^_ga(?:_[A-Za-z0-9]+)?$/.test(name)) continue;
      document.cookie = `${name}=; Max-Age=0; Path=/`;
      if (/^(www\.)?labelmoto\.fr$/.test(window.location.hostname)) {
        document.cookie = `${name}=; Max-Age=0; Path=/; Domain=labelmoto.fr`;
      }
    }
  } catch { /* Le refus reste applique meme si le navigateur bloque les cookies. */ }
}

export function trackEvent(name: string, params?: Params): void {
  if (!enabled || readAnalyticsConsent() !== 'accepted' || typeof window === 'undefined') return;
  const id = measurementId();
  const w = window as unknown as AnalyticsWindow;
  if (!id || w[`ga-disable-${id}`] || typeof w.gtag !== 'function') return;
  w.gtag('event', name, params);
}

// Compatibilite avec d'anciens appels : aucun envoi direct ni identifiant invente.
export function trackBeacon(name: string, params?: Params): void {
  trackEvent(name, params);
}
