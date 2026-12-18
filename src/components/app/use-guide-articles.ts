'use client';

import { useMemo } from 'react';
import { SCOOTERS_2027_PUBLICATION } from '@/lib/scooters-2027-publication';
import { collection } from 'firebase/firestore';
import { useFirestore, useCollection, useMemoFirebase } from '@/firebase/client';

// Same collection and preview policy for /info and dedicated article pages.
export function useGuideArticles(enabled = true) {
    const firestore = useFirestore();
    const articlesRef = useMemoFirebase(() => enabled && firestore ? collection(firestore, 'articles') : null, [enabled, firestore]);
    const { data: firestoreArticles, isLoading } = useCollection(articlesRef);
    const allArticles = useMemo(() => {
        if (!enabled) return [];
        if (!SCOOTERS_2027_PUBLICATION && process.env.NODE_ENV !== 'development') return firestoreArticles;
        const preview = {
            id: 'meilleur-scooter-125-comparatif',
            title: 'Meilleur scooter 125 en 2027 : comparatif de 27 modèles',
            display_title: process.env.NODE_ENV === 'development'
                ? 'Meilleur scooter 125 en 2027 : comparatif de 27 modèles (aperçu local)'
                : 'Meilleur scooter 125 en 2027 : comparatif de 27 modèles',
            description: 'Compare 27 scooters 125 selon leur prix, leur entretien sur 30 000 km, leur équipement et les retours de propriétaires.',
            author: "L'équipe Label Moto",
            updatedAt: '2026-12-04T00:00:00Z',
        };
        return [preview, ...(firestoreArticles || []).filter(a => a.id !== preview.id && (!SCOOTERS_2027_PUBLICATION || a.id !== 'meilleur-scooter-125-2026-comparatif-complet'))];
    }, [enabled, firestoreArticles]);
    return { allArticles, isLoading };
}
