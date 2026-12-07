'use client';

import { useEffect, type AnchorHTMLAttributes, type PropsWithChildren } from 'react';
import Link from 'next/link';
import { trackProfessionalAction, trackProfessionalView, useProfessionalStatsIdentity, type ProfessionalStatsField } from '@/lib/pro-stats-tracking';

type CreatorIdentity = { creatorId: string; title: string };
export function CreatorViewTracker({ creatorId, title }: CreatorIdentity) {
  const { user, isUserLoading, isAdmin } = useProfessionalStatsIdentity();
  useEffect(() => {
    if (isUserLoading || isAdmin || !creatorId) return;
    const record = () => { void trackProfessionalView({ collection: 'creators', id: creatorId, title }, user); };
    record();
    window.addEventListener('online', record);
    return () => window.removeEventListener('online', record);
  }, [creatorId, title, isAdmin, isUserLoading, user]);
  return null;
}

type Props = PropsWithChildren<CreatorIdentity & {
  field: Exclude<ProfessionalStatsField, 'stats_vues'>;
} & AnchorHTMLAttributes<HTMLAnchorElement>>;
export function CreatorTrackedLink({ creatorId, title, field, children, onClick, ...props }: Props) {
  const { user, isUserLoading, isAdmin } = useProfessionalStatsIdentity();
  return <a {...props} onClick={event => {
    onClick?.(event);
    if (!event.defaultPrevented && !isUserLoading && !isAdmin && creatorId) {
      void trackProfessionalAction({ collection: 'creators', id: creatorId, title }, field, user);
    }
  }}>{children}</a>;
}

export function CreatorStatsAdminLink({ creatorId }: { creatorId: string }) {
  const { isAdmin, isUserLoading } = useProfessionalStatsIdentity();
  if (isUserLoading || !isAdmin || !creatorId) return null;
  return <Link href={`/admin?statsCollection=creators&statsId=${encodeURIComponent(creatorId)}`}
    className="mt-3 inline-block text-sm font-bold text-brand hover:underline">Voir les statistiques de ce pro</Link>;
}
