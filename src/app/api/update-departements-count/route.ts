import { NextRequest, NextResponse } from 'next/server';
import * as admin from 'firebase-admin';
import { resolveProfessionalGeography } from '@/lib/professional-geography';


function initializeFirebaseAdmin() {
  if (admin.apps.length === 0) {
    try {
      admin.initializeApp({
        credential: admin.credential.applicationDefault(),
      });
    } catch (error) {
      console.error("❌ Erreur initialisation Firebase Admin:", error);
      return null;
    }
  }
  return admin.firestore();
}

export async function GET(request: NextRequest) {
  const cronSecret = process.env.CRON_SECRET;
  const authHeader = request.headers.get('x-cron-secret');

  if (!cronSecret || authHeader !== cronSecret) {
    console.error("🚫 Accès non autorisé.");
    return new NextResponse(JSON.stringify({ error: 'Unauthorized' }), {
      status: 401,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const db = initializeFirebaseAdmin();
  if (!db) {
    return new NextResponse(JSON.stringify({ error: 'Firestore initialization failed' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }

  const collectionsToProcess = ['concessions', 'associations', 'relais'];
  const departementsAggregation: {
    [key: string]: {
      total: number;
      concessions: number;
      associations: number;
      relais: number;
    }
  } = {};

  let unresolved = 0;
  let retainedLegacy = 0;
  const validDepartment = /^(?:0[1-9]|1[0-9]|2[1-9]|[3-8][0-9]|9[0-5]|2A|2B|97[12346])$/;
  try {

    for (const collectionName of collectionsToProcess) {
      const snapshot = await db.collection(collectionName).get();

      for (const doc of snapshot.docs) {
        const data = doc.data();
        let departmentCode: string | null = null;
        try {
          const geo = await resolveProfessionalGeography({address: data.address, city: data.city || data.ville, postalCode: data.postalCode, country: data.country, departement: data.departement === '00' ? undefined : data.departement});
          if (geo.country === 'FR') departmentCode = geo.departement;
        } catch {
          unresolved++;
          const stored = String(data.departement || '').toUpperCase();
          const country = String(data.country || '').trim().toUpperCase();
          // Existing valid departments remain counted until their address is reviewed.
          // Explicitly foreign records are never counted in France.
          if ((!country || country === 'FR' || country === 'FRANCE') && validDepartment.test(stored)) {
            departmentCode = stored;
            retainedLegacy++;
          }
        }

        if (departmentCode) {
          if (!departementsAggregation[departmentCode]) {
            departementsAggregation[departmentCode] = {
              total: 0,
              concessions: 0,
              associations: 0,
              relais: 0
            };
          }
          departementsAggregation[departmentCode].total++;
          if (collectionName === 'concessions') {
            departementsAggregation[departmentCode].concessions++;
          } else if (collectionName === 'associations') {
            departementsAggregation[departmentCode].associations++;
          } else if (collectionName === 'relais') {
            departementsAggregation[departmentCode].relais++;
          }
        }
      }
    }

    const cacheDocRef = db.collection('cache').doc('departements_count');
    await cacheDocRef.set({
      counts: departementsAggregation,
      timestamp: admin.firestore.FieldValue.serverTimestamp(),
    });
    return NextResponse.json(
      { message: 'Departements count updated successfully.', unresolved, retainedLegacy },
      { status: 200 }
    );

  } catch (error: any) {
    console.error("❌ Erreur:", error);
    return NextResponse.json(
      { error: 'Failed to update', details: error.message },
      { status: 500 }
    );
  }
}