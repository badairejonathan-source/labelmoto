'use client';

import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { ShieldCheck, X } from 'lucide-react';
import { useProfessionalStatsIdentity } from '@/lib/pro-stats-tracking';
import {
  ANALYTICS_CONSENT_KEY,
  ANALYTICS_CONSENT_DATE_KEY,
  analyticsConsentRemainingMs,
  ANALYTICS_PREFERENCES_EVENT,
  clearAnalyticsCookies,
  readAnalyticsConsent,
  resetAnalyticsConsentCache,
  setAnalyticsEnabled,
  writeAnalyticsConsent,
} from '@/lib/analytics';

export default function CookieConsent() {
  const { isAdmin, isUserLoading } = useProfessionalStatsIdentity();
  const [showBanner, setShowBanner] = useState(false);
  const [consent, setConsent] = useState<'accepted' | 'declined' | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let expiryTimer: ReturnType<typeof setTimeout> | undefined;
    let bannerTimer: ReturnType<typeof setTimeout> | undefined;
    let previous = readAnalyticsConsent();
    const sync = () => {
      if (expiryTimer !== undefined) clearTimeout(expiryTimer);
      const next = readAnalyticsConsent();
      if (next !== 'accepted') {
        setAnalyticsEnabled(false);
        clearAnalyticsCookies();
      }
      setConsent(next);
      if (next === null && previous !== null) setShowBanner(true);
      previous = next;
      const remaining = analyticsConsentRemainingMs();
      if (remaining > 0) expiryTimer = setTimeout(sync, Math.min(remaining + 10, 2147483647));
    };
    setReady(true);
    sync();
    if (previous === null) bannerTimer = setTimeout(() => {
      if (readAnalyticsConsent() === null) setShowBanner(true);
    }, 1500);
    const openPreferences = () => setShowBanner(true);
    const onStorage = (event: StorageEvent) => {
      if (event.key !== ANALYTICS_CONSENT_KEY && event.key !== ANALYTICS_CONSENT_DATE_KEY && event.key !== null) return;
      resetAnalyticsConsentCache();
      sync();
      setShowBanner(readAnalyticsConsent() === null);
    };
    window.addEventListener(ANALYTICS_PREFERENCES_EVENT, openPreferences);
    window.addEventListener('storage', onStorage);
    window.addEventListener('focus', sync);
    document.addEventListener('visibilitychange', sync);
    window.addEventListener('labelmoto:analytics-choice-changed', sync);
    return () => {
      if (expiryTimer !== undefined) clearTimeout(expiryTimer);
      if (bannerTimer !== undefined) clearTimeout(bannerTimer);
      window.removeEventListener(ANALYTICS_PREFERENCES_EVENT, openPreferences);
      window.removeEventListener('storage', onStorage);
      window.removeEventListener('focus', sync);
      document.removeEventListener('visibilitychange', sync);
      window.removeEventListener('labelmoto:analytics-choice-changed', sync);
    };
  }, []);

  useEffect(() => {
    setAnalyticsEnabled(ready && consent === 'accepted' && !isUserLoading && !isAdmin);
    return () => setAnalyticsEnabled(false);
  }, [ready, consent, isUserLoading, isAdmin]);

  const choose = (value: 'accepted' | 'declined') => {
    writeAnalyticsConsent(value);
    if (value === 'declined') {
      setAnalyticsEnabled(false);
      clearAnalyticsCookies();
    }
    setConsent(value);
    window.dispatchEvent(new Event('labelmoto:analytics-choice-changed'));
    setShowBanner(false);
  };

  if (!showBanner) return null;

  const close = () => {
    if (consent === null) choose('declined');
    else setShowBanner(false);
  };

  return (
    <div role="dialog" aria-labelledby="lm-analytics-consent-title" className="fixed bottom-4 left-4 right-4 z-[2000] md:left-auto md:max-w-sm animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="bg-background border-2 border-brand rounded-2xl shadow-2xl p-5 relative max-h-[calc(100dvh-2rem)] overflow-y-auto group">
        <div className="absolute top-0 right-0 p-2">
          <button type="button" onClick={close} className="text-muted-foreground hover:text-foreground p-1" aria-label={consent === null ? 'Fermer sans accepter les cookies analytiques' : 'Fermer sans modifier mes préférences'}>
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="flex items-start gap-4 pr-4">
          <div className="bg-brand/10 p-3 rounded-full shrink-0">
            <ShieldCheck className="h-6 w-6 text-brand" aria-hidden="true" />
          </div>
          <div className="space-y-1">
            <h3 id="lm-analytics-consent-title" className="text-sm font-black uppercase tracking-tight italic">Mesure d’audience</h3>
            <p className="text-[12px] font-bold text-muted-foreground leading-snug">
              Avec votre accord, Google Analytics mesure les pages consultées et les clics pour améliorer Label Moto. Vous pouvez refuser sans limiter votre navigation. La géolocalisation est indépendante. Votre choix est conservé 180 jours et peut être modifié à tout moment via « Gérer mes cookies ».
            </p>
            <a href="/privacy" className="text-[12px] font-semibold text-brand underline">Confidentialité et cookies</a>
          </div>
        </div>
        <div className="flex flex-col gap-2 mt-4">
          <Button variant="outline" onClick={() => choose('accepted')} className="border-brand text-brand font-black uppercase text-[11px] tracking-widest min-h-10">
            Accepter les cookies analytiques
          </Button>
          <Button variant="outline" onClick={() => choose('declined')} className="border-brand text-brand font-black uppercase text-[11px] tracking-widest min-h-10">
            Refuser les cookies analytiques
          </Button>
        </div>
      </div>
    </div>
  );
}
