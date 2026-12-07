import { NextRequest, NextResponse } from 'next/server';
import * as admin from 'firebase-admin';
import { withSharedIndexLock } from '@/lib/pro-index-coordination-v23';
import { createHash } from 'node:crypto';
import {
  getAdminAuth,
  getAdminFirestore,
} from '@/lib/firebase-admin';

const ADMIN_UIDS = [
  "A36FqeWBHjQBLKQMaMSiFVBzGV22",
  "A366V1X8Hqf1pA63nU3N8B7l8fD3",
  "f7xVfH8R8mS5v8H7N3nU3N8B7l8f"
];

const ADMIN_EMAILS = [
  "badjoe950@hotmail.com"
];


function numberOrNull(value: unknown): number | null {
  if (value === null || value === undefined || value === '') return null;
  const n = Number(value);
  return Number.isFinite(n) ? n : null;
}

export async function POST(request: NextRequest) {
  try {
    /*
     * IMPORTANT :
     * aucune lecture massive Firestore ne doit avoir lieu
     * avant la validation de l'identité et des droits admin.
     */
    const authorization =
      request.headers.get('authorization');

    if (
      !authorization ||
      !authorization.startsWith('Bearer ')
    ) {
      return NextResponse.json(
        {
          ok: false,
          error: 'Authentification requise.',
        },
        {
          status: 401,
        }
      );
    }

    const idToken =
      authorization.slice('Bearer '.length).trim();

    if (!idToken) {
      return NextResponse.json(
        {
          ok: false,
          error: 'Token Firebase manquant.',
        },
        {
          status: 401,
        }
      );
    }

    let decodedToken;

    try {
      decodedToken =
        await getAdminAuth().verifyIdToken(idToken);
    } catch (error) {
      console.warn(
        '[REBUILD CACHE] Token Firebase invalide.'
      );

      return NextResponse.json(
        {
          ok: false,
          error: 'Session invalide ou expirée.',
        },
        {
          status: 401,
        }
      );
    }

    const db = getAdminFirestore();

    const tokenEmail = decodedToken.email || '';

    /*
     * Même logique que le provider :
     * - Master Admin reconnu par UID/email + email vérifié
     * - sinon rôle admin réellement stocké dans users/{uid}
     */
    const isMasterAdmin =
      decodedToken.email_verified === true &&
      (
        ADMIN_UIDS.includes(decodedToken.uid) ||
        (
          tokenEmail &&
          ADMIN_EMAILS.includes(tokenEmail)
        )
      );

    if (!isMasterAdmin) {
      const callerDoc = await db
        .collection('users')
        .doc(decodedToken.uid)
        .get();

      const callerData = callerDoc.data();

      if (
        !callerDoc.exists ||
        callerData?.role !== 'admin'
      ) {
        console.warn(
          '[REBUILD CACHE] Accès refusé :',
          decodedToken.uid
        );

        return NextResponse.json(
          {
            ok: false,
            error:
              'Droits administrateur requis.',
          },
          {
            status: 403,
          }
        );
      }
    }

    console.log(
      '[REBUILD CACHE] Autorisé :',
      decodedToken.uid
    );

    // Aucun balayage de fiches tant que le verrou partagé n'est pas acquis.
    // Refus par défaut, tant que le protocole V23.2 n'est pas explicitement autorisé.
    if (process.env.LABELMOTO_INDEX_WRITES_V23 !== 'ENABLED') {
      return NextResponse.json({ ok: false, error: 'Reconstruction index indisponible : verrou V23.2 non activé' }, { status: 503 });
    }
    return await withSharedIndexLock(db, 'rebuild', async lock => {
    const cols = [
      { id: 'concessions', section: 'shopping', cat: 'concession' },
      { id: 'associations', section: 'association', cat: 'association' },
      { id: 'relais', section: 'relais', cat: 'relais' },
      { id: 'creators', section: 'creator', cat: 'concession' },
    ] as const;

    const points: any[] = [];
    const seoPros: any[] = [];

    const seenMapIds = new Set<string>();

    for (const col of cols) {
      const snap = await db.collection(col.id).get();

      snap.docs.forEach(d => {
        const data = d.data();
        const brands = Array.isArray(data.brands)
          ? data.brands
          : [];

        const lat = numberOrNull(
          data.latitude ?? data.position?.[0]
        );

        const lng = numberOrNull(
          data.longitude ?? data.position?.[1]
        );

        const updatedSource =
          data.updatedAt ||
          data.publishedAt ||
          data.timestamp;

        seoPros.push({
          id: d.id,
          collection: col.id,
          title: data.title || d.id,
          slug: data.slug || d.id,
          address: data.address || '',
          category: data.category || col.cat,
          phoneNumber: data.phoneNumber || undefined,
          website: data.website || undefined,
          rating: numberOrNull(data.rating),
          reviewCount: numberOrNull(data.reviewCount),
          brands,
          departement: data.departement || '',
          country: data.country || '',
          appSection: data.appSection || col.section,
          latitude: lat,
          longitude: lng,
          isMultibrand:
            data.isMultibrand === true || brands.length >= 2,
          updatedAt:
            updatedSource?.toDate
              ? updatedSource.toDate().toISOString()
              : null,
        });

        // L'index carte ne contient que les fiches géolocalisables.
        if (lat === null || lng === null) return;
        const identity = `${col.id}/${d.id}`;
        if (seenMapIds.has(identity)) return;

        seenMapIds.add(identity);

        const obj: any = {
          id: d.id,
          collection: col.id,
          lat: parseFloat(lat.toFixed(5)),
          lng: parseFloat(lng.toFixed(5)),
          t: data.title || d.id,
          s: data.slug || d.id,
          a: data.appSection || col.section,
          c: (data.category || col.cat || '').slice(0, 40),
        };

        if (data.rating) obj.r = data.rating;

        if (data.imageUrl || data.imgUrl) {
          obj.i = data.imageUrl || data.imgUrl;
        }

        if (data.address) {
          obj.addr = data.address
            .replace(/\r\n/g, ' ')
            .replace(/\n/g, ' ')
            .slice(0, 60);
        }

        if (brands.length) obj.b = brands;
        if (data.departement) obj.d = data.departement;
        if (data.country) obj.country = data.country;
        if (data.locationMode === 'city' || data.locationMode === 'physical') {
          obj.lm = data.locationMode;
        }

        points.push(obj);
      });
    }

    // Barrière RGPD : une fiche dont un retrait public a été sauvegardé ne
    // doit jamais réapparaître dans les index, même si son document source a
    // été recréé par erreur. Lecture bornée, sous le verrou et avant écriture.
    const withdrawalBackups = await db
      .collection('admin_public_withdrawal_backups')
      .select('target')
      .limit(101)
      .get();
    if (withdrawalBackups.size > 100) {
      throw new Error('REBUILD_WITHDRAWAL_LEDGER_TOO_LARGE_REVIEW_REQUIRED');
    }
    const retired = new Set<string>();
    for (const backup of withdrawalBackups.docs) {
      const target = backup.get('target');
      if (!target || typeof target.collection !== 'string' || typeof target.id !== 'string') {
        throw new Error('REBUILD_WITHDRAWAL_LEDGER_INVALID_REVIEW_REQUIRED');
      }
      retired.add(`${target.collection}/${target.id}`);
    }
    const resurrected = seoPros.filter(pro => retired.has(`${pro.collection}/${pro.id}`));
    if (resurrected.length > 0) {
      throw new Error(`REBUILD_WITHDRAWN_PROFESSIONAL_IN_SOURCE: ${resurrected.length} fiche(s) ; aucune écriture`);
    }

    // Invariant : une fiche géolocalisable du SEO doit avoir exactement un point.
    const indexed = new Set(points.map(point => `${point.collection}/${point.id}`));
    if (indexed.size !== points.length || seoPros.some(pro =>
      pro.latitude !== null && pro.longitude !== null &&
      !indexed.has(`${pro.collection}/${pro.id}`)
    )) {
      throw new Error('REBUILD_INDEX_IDENTITY_INCONSISTENT_REVIEW_REQUIRED');
    }

    const bucket = admin
      .storage()
      .bucket(
        'studio-4801889514-40ebd.firebasestorage.app'
      );

    const pointsFile = bucket.file('public/points.json');
    const seoFile = bucket.file('public/seo-pros.json');

    // Les deux objets sont écrits successivement : aucune transaction Storage commune.
    // En cas d'échec après le premier, le verrou est maintenu en review_required.
    const objects = [
      { file: pointsFile, data: JSON.stringify(points), cacheControl: 'public, max-age=60' },
      { file: seoFile, data: JSON.stringify(seoPros), cacheControl: 'public, max-age=30, must-revalidate' },
    ];
    const preconditions = [];
    for (const obj of objects) {
      let generation = 0;
      try {
        const [m] = await obj.file.getMetadata();
        const n = Number(m.generation);
        if (!Number.isSafeInteger(n) || n <= 0) throw new Error('Génération index invalide');
        generation = n;
      } catch (e: any) {
        if (e?.code !== 404) throw e;
      }
      preconditions.push(generation);
    }
    await lock.markWriteStarted();
    for (let i = 0; i < objects.length; i++) {
      await lock.assertHeld();
      const obj = objects[i];
      await obj.file.save(obj.data, {
        contentType: 'application/json', resumable: false,
        metadata: { cacheControl: obj.cacheControl },
        preconditionOpts: { ifGenerationMatch: preconditions[i] },
      });
      await obj.file.makePublic();
    }
    // Vérification du contenu effectivement visible avant la libération du verrou.
    for (const obj of objects) {
      const [raw] = await obj.file.download();
      const expected = createHash('sha256').update(obj.data).digest('hex');
      const actual = createHash('sha256').update(raw).digest('hex');
      if (actual !== expected) throw new Error('Index modifié pendant reconstruction : examen manuel');
    }

    const pointsUrl =
      'https://storage.googleapis.com/studio-4801889514-40ebd.firebasestorage.app/public/points.json';

    const seoUrl =
      'https://storage.googleapis.com/studio-4801889514-40ebd.firebasestorage.app/public/seo-pros.json';

    await db.collection('cache').doc('map_points').set({
      updatedAt:
        admin.firestore.FieldValue.serverTimestamp(),
      count: points.length,
      seoCount: seoPros.length,
      url: pointsUrl,
      seoUrl,
    });

    await lock.assertHeld();
    lock.markVerified();
    return NextResponse.json({
      ok: true,
      count: points.length,
      seoCount: seoPros.length,
      url: pointsUrl,
      seoUrl,
    });
    }); // Fin section critique : lecture source et écritures coordonnées.
  } catch (e: any) {
    return NextResponse.json(
      {
        ok: false,
        error: e.message,
      },
      {
        status: 500,
      }
    );
  }
}
