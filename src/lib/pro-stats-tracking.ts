'use client';

import { useFirebase } from '@/firebase/client';
import type { User } from 'firebase/auth';
import { trackEvent } from '@/lib/analytics';

// Les roles du provider sont la reference; anciens comptes exclus aussi.
export function useProfessionalStatsIdentity() {
  const { user, profile, isUserLoading } = useFirebase();
  const email = user?.email?.trim().toLowerCase();
  const isAdmin = profile?.role === 'admin' || email === 'badjoe950@hotmail.com' || email === 'badaire.jonathan@gmail.com';
  return { user, isAdmin, isUserLoading };
}

/** Evenements Firestore professionnels. Une vue = une session navigateur et une fiche. */
export type ProfessionalStatsCollection =
  | 'concessions' | 'associations' | 'relais' | 'creators';
export type ProfessionalStatsField =
  | 'stats_vues' | 'stats_tel' | 'stats_web'
  | 'stats_itineraire' | 'stats_instagram' | 'stats_facebook' | 'stats_email';

export interface ProfessionalStatTarget {
  collection: ProfessionalStatsCollection;
  id: string;
  title?: string;
  departement?: string;
}

const requestsInFlight = new Map<string, Promise<boolean>>();
const completedViews = new Set<string>();

async function sendStat(
  target: ProfessionalStatTarget,
  field: ProfessionalStatsField,
  eventId?: string,
  user?: User | null
): Promise<boolean> {
  if (!target.id || !target.collection) return false;
  try {
    const token = user ? await user.getIdToken() : undefined;
    const response = await fetch('/api/track-stat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}) },
      body: JSON.stringify({ ...target, field, ...(eventId ? { eventId } : {}) }),
      keepalive: true,
    });
    if (!response.ok) {
      console.warn('[PRO-STATS] evenement refuse', response.status, target.collection, target.id, field);
      return false;
    }
    return true;
  } catch (error) {
    console.warn('[PRO-STATS] envoi indisponible', target.collection, target.id, field, error);
    return false;
  }
}

/** Un clic est compte a chaque action explicite. Pas de double envoi GA4 ici. */
export function trackProfessionalAction(
  target: ProfessionalStatTarget,
  field: Exclude<ProfessionalStatsField, 'stats_vues'>,
  user?: User | null
): Promise<boolean> {
  return sendStat(target, field, undefined, user).then(ok => {
    if (ok && field === 'stats_email' && process.env.NODE_ENV === 'production') {
      trackEvent('clic_email', { pro: target.title || target.id, slug: target.id, collection: target.collection });
    }
    return ok;
  });
}

/**
 * Vue de fiche ou de panneau detaille : au plus une fois par session.
 * La session n'est marquee qu'apres reponse HTTP positive. Un meme eventId
 * est conserve pour rendre une nouvelle tentative idempotente cote serveur.
 */
export function trackProfessionalView(target: ProfessionalStatTarget, user?: User | null): Promise<boolean> {
  if (typeof window === 'undefined' || !target.id) return Promise.resolve(false);
  const key = `labelmoto:profile-view:${target.collection}:${target.id}`;
  if (completedViews.has(key)) return Promise.resolve(false);
  try {
    if (sessionStorage.getItem(key) === '1') {
      completedViews.add(key);
      return Promise.resolve(false);
    }
  } catch { /* navigation privee ou stockage desactive */ }
  const pending = requestsInFlight.get(key);
  if (pending) return pending;

  const promise = (async () => {
    const idKey = `${key}:eventId`;
    let eventId: string | null = null;
    try { eventId = sessionStorage.getItem(idKey); } catch { /* ignore */ }
    if (!eventId) {
      eventId = typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
        ? crypto.randomUUID()
        : `${Date.now()}_${Math.random().toString(36).slice(2)}_${Math.random().toString(36).slice(2)}`;
      try { sessionStorage.setItem(idKey, eventId); } catch { /* ignore */ }
    }
    const ok = await sendStat(target, 'stats_vues', eventId, user);
    if (ok) {
      completedViews.add(key);
      try {
        sessionStorage.setItem(key, '1');
        sessionStorage.removeItem(idKey);
      } catch { /* ignore */ }
    }
    return ok;
  })().finally(() => { requestsInFlight.delete(key); });
  requestsInFlight.set(key, promise);
  return promise;
}
