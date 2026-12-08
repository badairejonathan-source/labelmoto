'use server';

/**
 * @fileOverview Server Actions pour l'administration.
 * TOUTE LA LOGIQUE DE RESET PASSWORD A ÉTÉ DÉPLACÉE DANS reset-password-actions.ts.
 */

import { getAdminAuth, getAdminFirestore } from '@/lib/firebase-admin';
import * as admin from 'firebase-admin';
import { revalidatePath } from 'next/cache';

const ADMIN_UIDS = [
  "A36FqeWBHjQBLKQMaMSiFVBzGV22",
  "A366V1X8Hqf1pA63nU3N8B7l8fD3",
  "f7xVfH8R8mS5v8H7N3nU3N8B7l8f"
];

const ADMIN_EMAILS = [
  "badjoe950@hotmail.com"
];

export interface ReconciliationReport {
  success: boolean;
  message: string;
  timestamp: string;
  stats: {
    totalAnalyzed: number;
    created: number;
    ignored: number;
    errors: number;
  };
  details: { uid: string; status: 'created' | 'ignored' | 'error'; name: string; error?: string }[];
}

export async function reconcileLegacyUsersAction(idToken: string): Promise<ReconciliationReport> {
  const startedAt = new Date();
  const report: ReconciliationReport = {
    success: false,
    message: "Initialisation...",
    timestamp: startedAt.toISOString(),
    stats: { totalAnalyzed: 0, created: 0, ignored: 0, errors: 0 },
    details: []
  };

  try {
    // Authenticate before any Firestore access; never trust a caller-supplied UID.
    if (typeof idToken !== 'string' || idToken.length > 16384 || idToken.split('.').length !== 3) {
      return { ...report, message: 'Authentification requise.', success: false };
    }
    const caller = await getAdminAuth().verifyIdToken(idToken, true).catch(() => null);
    if (!caller) return { ...report, message: 'Authentification requise.', success: false };
    const callerUid = caller.uid;
    const db = getAdminFirestore();
    const callerDoc = await db.collection('users').doc(callerUid).get();
    const callerData = callerDoc.data();
    const isMaster = caller.email_verified === true && (
      ADMIN_UIDS.includes(callerUid) || ADMIN_EMAILS.includes(caller.email || '')
    );
    
    if (!isMaster && callerData?.role !== 'admin') {
      return { ...report, message: "Accès refusé.", success: false };
    }

    const [usersSnap, stdSnap, proSnap] = await Promise.all([
      db.collection('users').get(),
      db.collection('standardProfiles').get(),
      db.collection('professionalProfiles').get()
    ]);

    const existingUserIds = new Set(usersSnap.docs.map(d => d.id));
    const allProfiles = [
      ...stdSnap.docs.map(d => ({ snap: d, type: 'user' as const })),
      ...proSnap.docs.map(d => ({ snap: d, type: 'pro' as const }))
    ];

    report.stats.totalAnalyzed = allProfiles.length;

    for (const item of allProfiles) {
      const uid = item.snap.id;
      const data = item.snap.data();
      
      if (existingUserIds.has(uid)) {
        report.stats.ignored++;
        continue;
      }

      const displayName = data.companyName || data.pseudo || data.displayName || (item.type === 'pro' ? 'Professionnel' : 'Motard');

      try {
        const userRef = db.collection('users').doc(uid);
        
        let creationDate: any = admin.firestore.FieldValue.serverTimestamp();
        if (data.createdAt) {
           if (typeof data.createdAt.toDate === 'function') {
             creationDate = data.createdAt.toDate();
           } else if (data.createdAt.seconds) {
             creationDate = new Date(data.createdAt.seconds * 1000);
           }
        }

        await userRef.set({
          uid: uid,
          email: data.email || '',
          displayName: displayName,
          role: item.type,
          status: 'active',
          onboardingComplete: true,
          legacyMigrated: true,
          createdAt: creationDate,
          updatedAt: admin.firestore.FieldValue.serverTimestamp(),
          sourceProvider: 'backend_reconciliation_v5'
        }, { merge: true });

        report.stats.created++;
        report.details.push({ uid, status: 'created', name: displayName });
      } catch (err: any) {
        report.stats.errors++;
        report.details.push({ uid, status: 'error', name: displayName, error: err.message });
      }
    }

    try { revalidatePath('/admin'); } catch (e) {}
    return { ...report, success: true, message: `Réconciliation terminée.` };
  } catch (err: any) {
    return { ...report, success: false, message: "Erreur technique : " + err.message };
  }
}
