'use client';

import { useEffect, useState } from 'react';
import GuidesDesktopSidebar from '@/components/app/guides-desktop-sidebar';
import { useGuideArticles } from '@/components/app/use-guide-articles';

export default function GuidesLiveSidebar({ currentId, minWidth = 1024 }: { currentId: string; minWidth?: number }) {
    const [enabled, setEnabled] = useState(false);
    useEffect(() => {
        const query = window.matchMedia(`(min-width: ${minWidth}px)`);
        const update = () => setEnabled(query.matches);
        update();
        query.addEventListener('change', update);
        return () => query.removeEventListener('change', update);
    }, [minWidth]);
    const { allArticles, isLoading } = useGuideArticles(enabled);
    return <GuidesDesktopSidebar articles={allArticles} isLoading={!enabled || isLoading} currentId={currentId} />;
}
