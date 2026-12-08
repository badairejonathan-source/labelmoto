"use client";

import { useEffect, useRef, useState } from 'react';
import Script from 'next/script';

type TurnstileApi = {
  render: (container: HTMLElement, options: {
    sitekey: string;
    action: string;
    appearance: 'interaction-only';
    callback: (token: string) => void;
    'expired-callback': () => void;
    'error-callback': () => void;
    'timeout-callback': () => void;
  }) => string;
  remove: (id: string) => void;
};

export function ContactTurnstile({ onToken }: { onToken: (token: string) => void }) {
  const sitekey = process.env.NODE_ENV === 'development' ? '1x00000000000000000000AA' : process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY?.trim();
  const configured = !!sitekey && (process.env.NODE_ENV === 'development' || !/^[123]x0{10,}/i.test(sitekey));
  const container = useRef<HTMLDivElement>(null);
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    if (!loaded || !configured || !sitekey || !container.current) return;
    const api = (window as Window & { turnstile?: TurnstileApi }).turnstile;
    if (!api) { setFailed(true); return; }
    let active = true;
    let id: string | undefined;
    onToken('');
    setFailed(false);
    try {
      id = api.render(container.current, {
        sitekey, action: 'contact', appearance: 'interaction-only',
        callback: token => { if (active) { setFailed(false); onToken(token); } },
        'expired-callback': () => { if (active) onToken(''); },
        'error-callback': () => { if (active) { onToken(''); setFailed(true); } },
        'timeout-callback': () => { if (active) { onToken(''); setFailed(true); } },
      });
    } catch { setFailed(true); }
    return () => { active = false; if (id !== undefined) { try { api.remove(id); } catch { /* widget already removed */ } } };
  }, [loaded, configured, sitekey, onToken, attempt]);
  if (!configured) return <p role="alert" className="text-sm text-muted-foreground">La vérification de sécurité est momentanément indisponible. Vous pouvez nous contacter par e-mail.</p>;
  return (
    <div className="space-y-2">
      <Script id="labelmoto-turnstile" src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit" strategy="afterInteractive" onReady={() => setLoaded(true)} onError={() => { onToken(''); setFailed(true); }} />
      <div ref={container} />
      {!loaded && !failed && <p role="status" className="text-xs text-muted-foreground">Vérification de sécurité en cours…</p>}
      {failed && <div role="alert" className="text-sm text-muted-foreground">La vérification a échoué. <button type="button" className="underline" onClick={() => { if (!loaded) { window.location.reload(); return; } onToken(''); setAttempt(value => value + 1); }}>Réessayer</button></div>}
    </div>
  );
}
