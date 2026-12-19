'use client';

import { useCallback, useEffect, useState } from 'react';

type SheetTab = { id: string };

export function useSheetTabNavigation(modelId: string, tabs: SheetTab[]) {
  const available = tabs.map(tab => tab.id).join('|');
  const fallback = tabs[0]?.id || 'reviews';
  const [activeTab, setActiveTab] = useState(fallback);

  useEffect(() => {
    const valid = available.split('|');
    const sync = () => {
      const hash = window.location.hash.slice(1);
      setActiveTab(valid.includes(hash) ? hash : fallback);
    };
    sync();
    window.addEventListener('hashchange', sync);
    window.addEventListener('popstate', sync);
    return () => {
      window.removeEventListener('hashchange', sync);
      window.removeEventListener('popstate', sync);
    };
  }, [modelId, available, fallback]);

  const openTab = useCallback((id: string) => {
    if (!available.split('|').includes(id)) return;
    setActiveTab(id);
    const hash = '#' + id;
    if (window.location.hash !== hash) {
      // Hash only; the real individual route is already active.
      window.history.pushState(null, '', hash);
    }
  }, [available]);

  return { activeTab, openTab };
}

export function scrollSheetTabContent(content: HTMLElement, nav: HTMLElement) {
  const panel = content.closest<HTMLElement>('[data-labelmoto-sheet-scroll]');
  const navHeight = nav.getBoundingClientRect().height;
  if (panel && /auto|scroll/.test(window.getComputedStyle(panel).overflowY)) {
    const top = panel.scrollTop + content.getBoundingClientRect().top
      - panel.getBoundingClientRect().top - navHeight - 12;
    panel.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
  } else {
    const top = window.scrollY + content.getBoundingClientRect().top - navHeight - 12;
    window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
  }
}
