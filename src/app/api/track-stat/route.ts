import { NextRequest, NextResponse } from 'next/server';
import * as admin from 'firebase-admin';
import { createHash } from 'node:crypto';
import { isServerAdmin } from '@/lib/server-admin-permissions';

const VALID_COLLECTIONS = new Set([
  'concessions',
  'associations',
  'relais',
  'creators',
]);

const VALID_FIELDS = new Set([
  'stats_tel',
  'stats_web',
  'stats_vues',
  'stats_instagram',
  'stats_facebook',
  'stats_itineraire',
  'stats_email',
]);

// Frein local a chaque instance, avant toute lecture Firestore. Pas un quota distribue.
let windowStart = 0;
let windowCount = 0;
const perTarget = new Map<string, number>();
function allowStat(target: string): boolean {
  const now = Date.now();
  if (now - windowStart >= 60_000) {
    windowStart = now; windowCount = 0; perTarget.clear();
  }
  if (windowCount >= 600) return false;
  windowCount++;
  const count = perTarget.get(target) || 0;
  if (count >= 120) return false;
  perTarget.set(target, count + 1);
  return true;
}

function initAdmin() {
  if (admin.apps.length === 0) {
    admin.initializeApp({
      credential: admin.credential.applicationDefault(),
    });
  }

  return admin.firestore();
}

function getParisDateKey(): string {
  const parts = new Intl.DateTimeFormat('fr-FR', {
    timeZone: 'Europe/Paris',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(new Date());

  const year =
    parts.find(part => part.type === 'year')?.value;

  const month =
    parts.find(part => part.type === 'month')?.value;

  const day =
    parts.find(part => part.type === 'day')?.value;

  if (!year || !month || !day) {
    return new Date().toISOString().slice(0, 10);
  }

  return `${year}-${month}-${day}`;
}

export async function POST(req: NextRequest) {
  // Une preview locale ne doit jamais incrementer la base de production.
  // Les tests d'ecriture passent exclusivement par l'emulateur Firestore.
  if (process.env.NODE_ENV !== 'production' && !process.env.FIRESTORE_EMULATOR_HOST) {
    return NextResponse.json({ ok: false, error: 'local_tracking_requires_emulator' }, { status: 503 });
  }
  if (req.headers.get('sec-fetch-site') === 'cross-site') {
    return NextResponse.json({ ok: false, error: 'cross_site' }, { status: 403 });
  }
  const contentLength = Number(req.headers.get('content-length') || 0);
  if (contentLength > 4096) return NextResponse.json({ ok: false, error: 'payload_too_large' }, { status: 413 });
  try {
    // Evite les corps volumineux et les JSON invalides sans lecture Firestore.
    const raw = await req.text();
    if (raw.length > 4096) {
      return NextResponse.json({ ok: false, error: 'payload_too_large' }, { status: 413 });
    }
    let body: Record<string, unknown>;
    try {
      body = JSON.parse(raw);
      if (!body || typeof body !== 'object' || Array.isArray(body)) throw Error('bad_body');
    } catch {
      return NextResponse.json({ ok: false, error: 'invalid_json' }, { status: 400 });
    }

    const collectionName =
      typeof body.collection === 'string'
        ? body.collection
        : '';

    const id =
      typeof body.id === 'string'
        ? body.id
        : '';

    const field =
      typeof body.field === 'string'
        ? body.field
        : '';
    const title =
      typeof body.title === 'string'
        ? body.title.trim().slice(0, 180)
        : '';

    const departement =
      typeof body.departement === 'string' ||
      typeof body.departement === 'number'
        ? String(body.departement).trim().slice(0, 8)
        : '';

    if (
      !collectionName ||
      !id ||
      !field ||
      !VALID_COLLECTIONS.has(collectionName) ||
      !VALID_FIELDS.has(field) ||
      id.length > 200 ||
      id.includes('/') ||
      id === '.' || id === '..'
    ) {
      return NextResponse.json(
        { ok: false },
        { status: 400 }
      );
    }

    // Le jeton est utilise uniquement pour dedoublonner les vues et leurs retries.
    const eventId = typeof body.eventId === 'string' ? body.eventId : '';
    if ((field === 'stats_vues' || eventId) && !/^[a-zA-Z0-9_-]{12,100}$/.test(eventId)) {
      return NextResponse.json({ ok: false, error: 'invalid_event_id' }, { status: 400 });
    }

    if (!allowStat(`${collectionName}/${id}/${field}`)) {
      return NextResponse.json({ ok: false, error: 'rate_limited' }, { status: 429, headers: { 'Retry-After': '60' } });
    }
    const db = initAdmin();
    const authorization = req.headers.get('authorization');
    if (authorization) {
      if (!authorization.startsWith('Bearer ')) return NextResponse.json({ ok: false }, { status: 401 });
      let caller: admin.auth.DecodedIdToken;
      try { caller = await admin.auth().verifyIdToken(authorization.slice(7)); }
      catch { return NextResponse.json({ ok: false, error: 'invalid_token' }, { status: 401 }); }
      const email = caller.email?.trim().toLowerCase();
      if (email === 'badjoe950@hotmail.com' || email === 'badaire.jonathan@gmail.com' || await isServerAdmin(db, caller)) {
        return NextResponse.json({ ok: false, error: 'admin_tracking_excluded' }, { status: 403 });
      }
    }

    const professionalRef =
      db.collection(collectionName).doc(id);

    /*
     * Vérifier explicitement la cible avant le batch.
     *
     * Sans cela, batch.update() ferait échouer toutes
     * les statistiques avec une erreur Firestore générique
     * si collection/id ne correspond pas à une fiche réelle.
     */
    const professionalSnapshot =
      await professionalRef.get();

    if (!professionalSnapshot.exists) {
      console.warn(
        '[TRACK-STAT] Professionnel introuvable',
        {
          collection:
            collectionName,

          id,

          field,
        }
      );

      return NextResponse.json(
        {
          ok:
            false,

          error:
            'professional_not_found',
        },
        {
          status:
            404,
        }
      );
    }

    const professionalData =
      professionalSnapshot.data() ||
      {};

    const resolvedTitle =
      (
        String(
          professionalData.title ||
          professionalData.displayName ||
          ''
        ) ||
        title
      )
        .trim()
        .slice(
          0,
          180
        );

    const resolvedDepartement =
      (
        String(
          professionalData.departement ||
          ''
        ) ||
        departement
      )
        .trim()
        .slice(
          0,
          8
        );

    const dayKey =
      getParisDateKey();

    const dailyRef =
      db.collection('stats_daily').doc(dayKey);
    const monthKey =
      dayKey.slice(0, 7);

    const monthlyProRef =
      db
        .collection('pro_stats_monthly')
        .doc(monthKey)
        .collection('pros')
        .doc(`${collectionName}__${id}`);
    const monthlyReportRef =
      db
        .collection('monthly_reports')
        .doc(monthKey);

    const increment =
      admin.firestore.FieldValue.increment(1);

    const batch =
      db.batch();

    batch.update(
      professionalRef,
      {
        [field]: increment,
      }
    );

    batch.set(
      dailyRef,
      {
        date: dayKey,
        [field]: increment,
        updatedAt:
          admin.firestore.FieldValue.serverTimestamp(),
      },
      {
        merge: true,
      }
    );

    batch.set(
      monthlyProRef,
      {
        collection: collectionName,
        proId: id,
        ...(resolvedTitle
          ? {
              title:
                resolvedTitle,
            }
          : {}),
        ...(resolvedDepartement
          ? {
              departement:
                resolvedDepartement,
            }
          : {}),
        [field]: increment,
        updatedAt:
          admin.firestore.FieldValue.serverTimestamp(),
      },
      {
        merge: true,
      }
    );
    batch.set(
      monthlyReportRef,
      {
        month: monthKey,
        [field]: increment,
        updatedAt:
          admin.firestore.FieldValue.serverTimestamp(),
      },
      {
        merge: true,
      }
    );
    if (field === 'stats_vues' && eventId) {
      // Reutilise les operations preparees, mais les execute avec une
      // verification atomique de l'identifiant de vue.
      const receiptId = createHash('sha256')
        .update(`${collectionName}/${id}/${field}/${eventId}`)
        .digest('hex');
      const receiptRef = db.collection('stats_view_receipts').doc(receiptId);
      const duplicate = await db.runTransaction(async tx => {
        const previous = await tx.get(receiptRef);
        if (previous.exists) return true;
        tx.update(professionalRef, { [field]: increment });
        tx.set(dailyRef, {
          date: dayKey, [field]: increment,
          updatedAt: admin.firestore.FieldValue.serverTimestamp(),
        }, { merge: true });
        tx.set(monthlyProRef, {
          collection: collectionName, proId: id,
          ...(resolvedTitle ? { title: resolvedTitle } : {}),
          ...(resolvedDepartement ? { departement: resolvedDepartement } : {}),
          [field]: increment,
          updatedAt: admin.firestore.FieldValue.serverTimestamp(),
        }, { merge: true });
        tx.set(monthlyReportRef, {
          month: monthKey, [field]: increment,
          updatedAt: admin.firestore.FieldValue.serverTimestamp(),
        }, { merge: true });
        tx.create(receiptRef, {
          collection: collectionName, proId: id,
          createdAt: admin.firestore.FieldValue.serverTimestamp(),
          // Champ prevu pour une politique TTL Firestore a configurer avant production.
          expireAt: admin.firestore.Timestamp.fromMillis(Date.now() + 35 * 86400000),
        });
        return false;
      });
      return NextResponse.json({ ok: true, duplicate });
    }

    await batch.commit();
    return NextResponse.json({ ok: true, duplicate: false });
  } catch (error) {
    console.error(
      '[TRACK-STAT]',
      error
    );

    return NextResponse.json(
      { ok: false },
      { status: 500 }
    );
  }
}