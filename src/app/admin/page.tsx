'use client';

import { resolveProfessionalGeography } from '@/lib/professional-geography';
import AdminSupportUnreadBadge from '@/components/app/admin-support-unread-badge';
import AdminV2Navigation from '@/components/app/admin-v2-navigation';
import AdminIndexDifferences from '@/components/app/admin-index-differences';
import AdminCommercial from '@/components/app/admin-commercial';
import AdminCommunication from '@/components/app/admin-communication';
import AdminReports from '@/components/app/admin-reports';
import MotaroConnectedMarketing from '@/components/app/motaro-connected-marketing';

import {
  PROFESSIONAL_CATEGORIES,
  getPrimaryProfessionalCategory,
  getProfessionalCategoryBySlug,
} from '@/app/lib/professional-categories';

import { useState, useEffect } from 'react';
import { useFirebase, useMemoFirebase, useCollection } from '@/firebase/client';
import { 
  collection, query, getDocs, getDocsFromServer, doc, orderBy, where,
  limit 
} from 'firebase/firestore';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { 
  Loader2, CheckCircle, ArrowLeft, 
  Store, Search, ChevronRight, X, ExternalLink, Pencil,
  Trash2, Zap, Globe, Phone, MapPin, Instagram, Mail, Eye, Info, Save, History,
  Database, AlertTriangle, FileSearch, ClipboardCheck, Terminal, Copy
} from 'lucide-react';
import {
  LayoutDashboard as AdminDashboardIcon,
  ClipboardList as AdminRequestsIcon,
  Store as AdminProfessionalsIcon,
  BarChart3 as AdminStatsIcon,
  Target as AdminProspectIcon,
  Settings as AdminToolsIcon,
} from 'lucide-react';
import Link from 'next/link';
import LabelMotoLogo from '@/components/app/logo';
import { formatDistanceToNow } from 'date-fns';
import { fr } from 'date-fns/locale';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useRouter } from 'next/navigation';
import dynamic from 'next/dynamic';
import { setDocumentNonBlocking, deleteDocumentNonBlocking, updateDocumentNonBlocking, addDocumentNonBlocking } from '@/firebase/client';
import { addDoc, updateDoc, getDoc, getCountFromServer, getAggregateFromServer, sum, writeBatch, runTransaction, deleteField } from 'firebase/firestore';
import { cn, generateDealershipSlug } from '@/lib/utils';
import { extractValidCoordinates, encodeGeohash } from '@/lib/geohash';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { errorEmitter } from '@/firebase/client';
import { FirestorePermissionError } from '@/firebase/client';
import { loadPublicSeoPros } from '@/lib/public-seo-pros';
import { syncPublicIndexAfterPublish } from '@/lib/pro-admin-index-sync-client';

function AdminModuleLoader() {
  return (
    <div className="flex min-h-[220px] items-center justify-center text-xs font-black uppercase tracking-widest text-muted-foreground">
      Chargement du module...
    </div>
  );
}

const AdminProspection = dynamic(
  () => import('@/components/app/admin-prospection'),
  { ssr: false, loading: AdminModuleLoader }
);

const AdminStats = dynamic(
  () => import('@/components/app/admin-marketing-shell'),
  { ssr: false, loading: AdminModuleLoader }
);

const AdminUsers = dynamic(
  () => import('@/components/app/admin-users'),
  { ssr: false, loading: AdminModuleLoader }
);

const AdminImageRequests = dynamic(
  () => import('@/components/app/admin-image-requests'),
  { ssr: false, loading: AdminModuleLoader }
);

const AdminContactMessages = dynamic(
  () => import('@/components/app/admin-contact-messages'),
  { ssr: false, loading: AdminModuleLoader }
);

const ListingsManager = dynamic(
  () => import('@/components/app/listings-manager'),
  { ssr: false, loading: AdminModuleLoader }
);

const AddListing = dynamic(
  () => import('@/components/app/add-listing'),
  { ssr: false, loading: AdminModuleLoader }
);

const AdminListingArchive = dynamic(
  () => import('@/components/app/admin-listing-archive'),
  { ssr: false, loading: AdminModuleLoader }
);
const AdminMergeHistory = dynamic(
  () => import('@/components/app/admin-merge-history'),
  {ssr:false,loading:AdminModuleLoader}
);
const ModificationRequests = dynamic(
  () => import('@/components/app/modification-requests'),
  { ssr: false, loading: AdminModuleLoader }
);

function resolveProfessionalCategoryValue(
  source: any
): string {
  const raw =
    String(
      source?.creatorType ||
      source?.categoryRequested ||
      source?.category ||
      source?.activite ||
      ''
    ).trim();

  const exact =
    PROFESSIONAL_CATEGORIES.find(
      category =>
        category.mapSearch === raw ||
        category.singular === raw ||
        category.label === raw ||
        category.slug === raw
    );

  if (exact) {
    return exact.mapSearch;
  }

  const slug =
    getPrimaryProfessionalCategory({
      title:
        source?.displayName ||
        source?.businessName ||
        source?.title,

      category:
        raw,

      appSection:
        source?.appSection ||
        source?.appSectionRequested,

      collection:
        source?.collectionName,

      creatorType:
        source?.creatorType,

      activite:
        source?.activite,

      specialties:
        source?.specialties,
    });

  if (!slug) {
    return '';
  }

  return (
    getProfessionalCategoryBySlug(
      slug
    )?.mapSearch ||
    ''
  );
}

interface Submission {
  id: string;
  businessName: string;
  categoryRequested: string;
  appSectionRequested: 'shopping' | 'service' | 'both' | 'association' | 'relais';
  addressRaw: string;
  phone: string;
  email: string;
  website?: string;
  description?: string;
  facebook?: string;
  instagram?: string;
  imageUrl?: string;
  googleMapsUrl?: string;
  horaires?: Record<string, string>;
  status: 'pending' | 'in_review' | 'approved' | 'rejected' | 'published';
  createdAt?: any;
  slugCandidate?: string;
  notesAdmin?: string;
  publishedCollection?: string;
  publishedDocId?: string;
  publishedAt?: any;
  publishTargetId?: string;
  [key: string]: any;
}

interface MigrationStats {
  totalAuthEstimate: number;
  usersCount: number;
  stdCount: number;
  proCount: number;
  toMigrate: any[];
}

type MergeField = 'title' | 'description' | 'website' | 'email' | 'phoneNumber' | 'instagramUrl' | 'facebookUrl' | 'googleMapsUrl';
type MergeChoice = 'existing' | 'submission' | 'both';
const MERGE_FIELDS: {key: MergeField; label: string}[] = [
  {key:'title',label:'Nom public'},
  {key:'description',label:'Présentation'},
  {key:'website',label:'Site web'},
  {key:'email',label:'E-mail'},
  {key:'phoneNumber',label:'Téléphone'},
  {key:'instagramUrl',label:'Instagram'},
  {key:'facebookUrl',label:'Facebook'},
  {key:'googleMapsUrl',label:'Google Maps'},
];

function mergeValue(record: Record<string, any>, field: MergeField, isSubmission: boolean): string {
  const names: Record<MergeField, string[]> = {
    title: isSubmission ? ['title','displayName','businessName'] : ['title','displayName','businessName'],
    description: ['info','description'],
    website: ['website'],
    email: ['email'],
    phoneNumber: isSubmission ? ['phoneNumber','phone'] : ['phoneNumber','phone'],
    instagramUrl: ['instagramUrl','instagram'],
    facebookUrl: ['facebookUrl','facebook'],
    googleMapsUrl: ['googleMapsUrl','placeUrl'],
  };
  for (const name of names[field]) {
    const value = record[name];
    if (typeof value === 'string' && value.trim()) return value.trim();
  }
  return '';
}

function buildAdminDraftSnapshot(submission: Submission) {
  // Keep audit snapshots flat: the original submittedData stays immutable on the
  // submission document, while adminDraft contains only the working version.
  const {
    id: _id,
    submittedData: _submittedData,
    adminDraft: _previousAdminDraft,
    publishedData: _publishedData,
    ...draft
  } = submission;

  // Firestore refuse les valeurs undefined dans un objet imbriqué passé à
  // update(). Les champs facultatifs retirés lors d'une fusion doivent être
  // omis du snapshot plutôt que sauvegardés avec undefined.
  return Object.fromEntries(
    Object.entries(draft).filter(([, value]) => value !== undefined)
  );
}

function openSubmissionDraft(submission: Submission): Submission {
  const submitted = submission.submittedData && typeof submission.submittedData === 'object'
    ? submission.submittedData as Record<string, any> : {};
  const saved = submission.adminDraft && typeof submission.adminDraft === 'object'
    ? submission.adminDraft as Record<string, any> : {};
  const draft = { ...submission, ...saved };
  // Les anciennes demandes peuvent conserver la présentation dans submittedData,
  // alors que les champs du formulaire admin sont à plat.
  const description = String(
    saved.info || saved.description || draft.info || draft.description ||
    submitted.info || submitted.description || ''
  );
  return {
    ...draft,
    id: submission.id,
    status: submission.status,
    info: description,
    description,
    googleMapsUrl: String(
      saved.googleMapsUrl || draft.googleMapsUrl || submitted.googleMapsUrl || ''
    ),
  };
}

const ADMIN_REALTIME_LIMIT = 100;
const ADMIN_PRO_COLLECTIONS = [
  'concessions',
  'associations',
  'relais',
  'creators',
] as const;

function normalizeDuplicateText(value: unknown): string {
  return String(value || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
    .replace(/\s+/g, ' ');
}

function normalizeDuplicatePhone(value: unknown): string {
  const digits = String(value || '').replace(/\D+/g, '');
  if (digits.startsWith('33') && digits.length === 11) return `0${digits.slice(2)}`;
  return digits;
}

function normalizeProfessionalWebsite(value: unknown): string {
  const raw = String(value || '').trim();
  if (!raw) return '';
  try {
    const url = new URL(/^https?:\/\//i.test(raw) ? raw : `https://${raw}`);
    const host = url.hostname.toLowerCase().replace(/^www\./, '').replace(/\.$/, '');
    // Un profil sur une plateforme partagée n'identifie pas un établissement.
    if (!host.includes('.') || [
      'instagram.com', 'facebook.com', 'linktr.ee', 'google.com',
      'maps.google.com', 'youtube.com', 'tiktok.com',
    ].includes(host)) return '';
    return host;
  } catch {
    return '';
  }
}

function duplicateTokens(value: unknown): string[] {
  return normalizeDuplicateText(value)
    .split(' ')
    .filter(token => token.length >= 2 && token !== 'france');
}

const ADDRESS_NOISE_TOKENS = new Set([
  'rue', 'avenue', 'av', 'boulevard', 'bd', 'route', 'chemin', 'impasse',
  'place', 'allee', 'quai', 'cours', 'passage', 'lotissement', 'lot',
  'de', 'du', 'des', 'la', 'le', 'les', 'sur', 'sous', 'aux', 'au', 'en',
]);

function addressDuplicateTokens(value: unknown): string[] {
  return duplicateTokens(value).filter(
    token => !ADDRESS_NOISE_TOKENS.has(token) && !/^\d+$/.test(token)
  );
}

function levenshteinDistance(left: string, right: string): number {
  if (left === right) return 0;
  if (!left) return right.length;
  if (!right) return left.length;

  const previous = Array.from({ length: right.length + 1 }, (_, index) => index);
  const current = new Array<number>(right.length + 1);

  for (let i = 1; i <= left.length; i += 1) {
    current[0] = i;
    for (let j = 1; j <= right.length; j += 1) {
      const substitutionCost = left[i - 1] === right[j - 1] ? 0 : 1;
      current[j] = Math.min(
        current[j - 1] + 1,
        previous[j] + 1,
        previous[j - 1] + substitutionCost
      );
    }
    for (let j = 0; j <= right.length; j += 1) previous[j] = current[j];
  }

  return previous[right.length];
}

function fuzzyTokenArraySimilarity(a: string[], b: string[]): number {
  if (a.length === 0 || b.length === 0) return 0;

  const used = new Set<number>();
  let matches = 0;

  for (const token of a) {
    let bestIndex = -1;
    let bestDistance = Number.POSITIVE_INFINITY;

    for (let index = 0; index < b.length; index += 1) {
      if (used.has(index)) continue;
      const candidate = b[index];

      if (candidate === token) {
        bestIndex = index;
        bestDistance = 0;
        break;
      }

      const longest = Math.max(token.length, candidate.length);
      if (longest < 4) continue;

      const distance = levenshteinDistance(token, candidate);
      const allowedDistance = longest >= 8 ? 2 : 1;
      if (distance <= allowedDistance && distance < bestDistance) {
        bestIndex = index;
        bestDistance = distance;
      }
    }

    if (bestIndex >= 0) {
      used.add(bestIndex);
      matches += 1;
    }
  }

  return matches / Math.max(a.length, b.length);
}

function fuzzyTokenSimilarity(left: unknown, right: unknown): number {
  return fuzzyTokenArraySimilarity(duplicateTokens(left), duplicateTokens(right));
}

function fuzzyAddressSimilarity(left: unknown, right: unknown): number {
  return fuzzyTokenArraySimilarity(addressDuplicateTokens(left), addressDuplicateTokens(right));
}

function extractPostalCode(value: unknown): string {
  return String(value || '').match(/\b\d{5}\b/)?.[0] || '';
}

function extractStreetNumber(value: unknown): string {
  const normalized = normalizeDuplicateText(value);
  const postal = extractPostalCode(value);
  return normalized
    .split(' ')
    .find(token => /^\d{1,4}$/.test(token) && token !== postal) || '';
}

function scoreDuplicateCandidate(submission: Submission, candidate: any) {
  let score = 0;
  const reasons: string[] = [];

  const submissionOwner = String(submission.requestedByUid || '').trim();
  const candidateOwner = String(candidate.ownerUid || '').trim();
  const sameOwner = !!submissionOwner && !!candidateOwner && submissionOwner === candidateOwner;
  if (sameOwner) {
    score += 10;
    reasons.push('Même compte pro');
  }

  const submissionPhone = normalizeDuplicatePhone(submission.phone);
  const candidatePhone = normalizeDuplicatePhone(candidate.phoneNumber || candidate.phone);
  const samePhone = submissionPhone.length >= 8 && candidatePhone.length >= 8 && submissionPhone === candidatePhone;
  if (samePhone) {
    score += 100;
    reasons.push('Même téléphone');
  }

  const submissionWebsite = normalizeProfessionalWebsite(submission.website);
  const candidateWebsite = normalizeProfessionalWebsite(candidate.website || candidate.websiteUrl);
  const sameWebsite = !!submissionWebsite && !!candidateWebsite && submissionWebsite === candidateWebsite;
  if (sameWebsite) {
    score += 95;
    reasons.push('Même site web');
  }

  const submissionEmail = String(submission.email || '').trim().toLowerCase();
  const candidateEmail = String(candidate.email || '').trim().toLowerCase();
  const sameEmail = !!submissionEmail && !!candidateEmail && submissionEmail === candidateEmail;
  if (sameEmail) {
    score += 15;
    reasons.push('Même e-mail');
  }

  const submissionAddressRaw = submission.addressRaw || '';
  const candidateAddressRaw = candidate.address || candidate.addressRaw || candidate.addr || '';
  const submissionAddress = normalizeDuplicateText(submissionAddressRaw);
  const candidateAddress = normalizeDuplicateText(candidateAddressRaw);
  const addressSimilarity = fuzzyAddressSimilarity(submissionAddress, candidateAddress);

  const submissionPostal = extractPostalCode(submissionAddressRaw);
  const candidatePostal = extractPostalCode(candidateAddressRaw);
  const samePostal = !!submissionPostal && !!candidatePostal && submissionPostal === candidatePostal;

  const submissionStreetNumber = extractStreetNumber(submissionAddressRaw);
  const candidateStreetNumber = extractStreetNumber(candidateAddressRaw);
  const sameStreetNumber = !!submissionStreetNumber && !!candidateStreetNumber && submissionStreetNumber === candidateStreetNumber;

  const exactAddress = !!submissionAddress && !!candidateAddress && submissionAddress === candidateAddress;
  const stronglyMatchingAddress = exactAddress || (
    samePostal &&
    sameStreetNumber &&
    addressSimilarity >= 0.68
  ) || (
    samePostal &&
    addressSimilarity >= 0.84
  );
  const closeAddress = !stronglyMatchingAddress && addressSimilarity >= 0.72 && (samePostal || sameStreetNumber);

  if (stronglyMatchingAddress) {
    score += exactAddress ? 105 : 90;
    reasons.push('Même adresse');
  } else if (closeAddress) {
    score += 55;
    reasons.push('Adresse proche');
  }

  if (samePostal) score += 5;

  const submissionName = normalizeDuplicateText(submission.businessName || submission.displayName);
  const candidateName = normalizeDuplicateText(candidate.title || candidate.businessName || candidate.displayName);
  // L'index de secours de la carte ne contient pas toujours website.
  // Un domaine professionnel évoquant exactement le nom commercial existant
  // reste un indice à soumettre à un humain, jamais une preuve automatique.
  const websiteBrand = normalizeDuplicateText(submissionWebsite.split('.')[0] || '');
  const brandFromWebsite = !sameWebsite && websiteBrand.length >= 8 &&
    candidateName.length >= 8 && websiteBrand === candidateName;
  if (brandFromWebsite) {
    score += 55;
    reasons.push('Nom de fiche correspondant au domaine web — à vérifier');
  }
  const nameSimilarity = fuzzyTokenSimilarity(submissionName, candidateName);
  const sameName = !!submissionName && !!candidateName && submissionName === candidateName;
  const closeName = !sameName && nameSimilarity >= 0.74;

  if (sameName) {
    score += 70;
    reasons.push('Même nom');
  } else if (closeName) {
    score += 45;
    reasons.push('Nom proche');
  }

  // E-mail et compte propriétaire sont utiles pour enrichir le diagnostic,
  // mais ne suffisent jamais seuls à qualifier deux établissements de doublons.
  const strongDuplicateSignal = samePhone || sameWebsite || stronglyMatchingAddress;
  const localNameSignal = (sameName || closeName) && (samePostal || closeAddress || addressSimilarity >= 0.58);
  const multiBusinessSignal = closeAddress && (sameName || closeName || samePhone);
  // Un nom strictement identique doit toujours être signalé pour vérification
  // humaine, même si l'adresse a changé ou manque dans l'index.
  const eligible = strongDuplicateSignal || localNameSignal || multiBusinessSignal || sameName || brandFromWebsite;

  const confidence = strongDuplicateSignal || (sameName && stronglyMatchingAddress)
    ? 'very_likely'
    : (sameName && !localNameSignal && !multiBusinessSignal) || brandFromWebsite ? 'possible' : 'likely';

  return {
    score,
    reasons,
    eligible,
    confidence,
  };
}

export default function AdminPage() {
  const { firestore, user, profile, isUserLoading } = useFirebase();
  const { toast } = useToast();
  const router = useRouter();

  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [editDraft, setEditDraft] = useState<Submission | null>(null);
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const [isPublishing, setIsPublishing] = useState(false);
  const [duplicates, setDuplicates] = useState<any[]>([]);
  const [mergePreview, setMergePreview] = useState<{candidate:any; existing:Record<string,any>} | null>(null);
  const [mergeDestination, setMergeDestination] = useState<'existing'|'new'>('existing');
  const [removeOldAfterMerge, setRemoveOldAfterMerge] = useState(false);
  const [mergeChoices, setMergeChoices] = useState<Record<MergeField, MergeChoice>>({
    title:'existing',description:'existing',website:'existing',email:'existing',
    phoneNumber:'existing',instagramUrl:'existing',facebookUrl:'existing',googleMapsUrl:'existing',
  });
  const [mergeBusy, setMergeBusy] = useState(false);

  const [isAuditing, setIsAuditing] = useState(false);
  const [migrationStats, setMigrationStats] = useState<MigrationStats | null>(null);

  const isAdmin = profile?.role === 'admin';

  const [activeTab, setActiveTab] = useState('dashboard');
  const [listingEditTarget, setListingEditTarget] = useState<{ collection: string; id: string } | null>(null);

  useEffect(() => {
    if (!isAdmin || typeof window === 'undefined') {
      return;
    }

    const params =
      new URLSearchParams(window.location.search);

    if (params.get('statsId') && ['concessions','associations','relais','creators'].includes(params.get('statsCollection') || '')) {
      setActiveTab('stats');
      return;
    }

    const editCollection =
      (params.get('editCollection') || '').trim();

    const editId =
      (params.get('editId') || '').trim();

    if (!editCollection || !editId) {
      return;
    }

    const allowedCollections =
      new Set([
        'concessions',
        'associations',
        'relais',
        'creators',
      ]);

    if (!allowedCollections.has(editCollection)) {
      return;
    }

    setListingEditTarget(current => {
      if (
        current?.collection === editCollection &&
        current?.id === editId
      ) {
        return current;
      }

      return {
        collection: editCollection,
        id: editId,
      };
    });
  }, [isAdmin]);

  const [dashboardCounts, setDashboardCounts] = useState<{
    submissions: number;
    comments: number;
    modifs: number;
    fiches: number;
    tel: number;
    web: number;
    instagram: number;
    facebook: number;
    email: number;
    itineraire: number;
    vues: number;
    interactions: number;
    mapGap: number;
  } | null>(null);

  const submissionsQuery = useMemoFirebase(() => {
    if (!firestore || !isAdmin || (activeTab !== 'submissions' && activeTab !== 'history')) return null;

    const submissionsRef = collection(firestore, 'listing_submissions');
    const statuses = activeTab === 'submissions'
      ? ['pending', 'in_review', 'approved']
      : ['published', 'rejected'];

    return query(
      submissionsRef,
      where('status', 'in', statuses),
      limit(ADMIN_REALTIME_LIMIT)
    );
  }, [firestore, isAdmin, activeTab]);

  const { data: submissions, isLoading: isLoadingSubmissions } = useCollection<Submission>(submissionsQuery);
  const [serverSubmissions, setServerSubmissions] = useState<Submission[]>([]);

  useEffect(() => {
    if (!firestore || !isAdmin || (activeTab !== 'submissions' && activeTab !== 'history')) {
      setServerSubmissions([]);
      return;
    }

    let cancelled = false;
    const statuses = activeTab === 'submissions'
      ? ['pending', 'in_review', 'approved']
      : ['published', 'rejected'];

    // Lecture explicite depuis le serveur en plus du listener temps reel.
    // Cela evite qu'une demande creee via Firebase Admin SDK reste invisible
    // a cause d'un cache local Firestore ancien dans le navigateur admin.
    getDocsFromServer(
      query(
        collection(firestore, 'listing_submissions'),
        where('status', 'in', statuses),
        limit(ADMIN_REALTIME_LIMIT)
      )
    )
      .then((snapshot) => {
        if (cancelled) return;
        setServerSubmissions(
          snapshot.docs.map((snapshotDoc) => ({
            ...(snapshotDoc.data() as Submission),
            id: snapshotDoc.id,
          }))
        );
      })
      .catch((error) => {
        if (!cancelled) {
          console.warn('[ADMIN] Lecture serveur des demandes impossible:', error);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [firestore, isAdmin, activeTab]);

  const commentsQuery = useMemoFirebase(() => {
    if (!firestore || !isAdmin || activeTab !== 'comments') return null;
    return query(collection(firestore, 'pending_comments'), orderBy('date', 'desc'), limit(ADMIN_REALTIME_LIMIT));
  }, [firestore, isAdmin, activeTab]);

  const { data: pendingComments } = useCollection(commentsQuery);

  const moderateComment = async (c: any, approve: boolean) => {
    if (!firestore || !isAdmin || !user?.uid) return;
    const actorUid = user.uid;
    try {
      const pendingRef = doc(firestore, 'pending_comments', c.id);
      const result = await runTransaction(firestore, async (tx) => {
        const snapshot = await tx.get(pendingRef);
        if (!snapshot.exists()) return null;
        const review = snapshot.data();
        const targetCollection = review.targetType === 'motorcycle_sheet' ? 'motorcycle_sheets' : 'concessions';
        if (approve) {
          const parentCollections = targetCollection === 'motorcycle_sheets'
            ? ['motorcycle_sheets'] : ['concessions', 'associations', 'relais'];
          const parents = await Promise.all(parentCollections.map(async (name) => ({
            name,
            exists: (await tx.get(doc(firestore, name, review.dealershipId))).exists(),
          })));
          const matches = parents.filter(parent => parent.exists);
          if (matches.length !== 1) throw new Error('Fiche introuvable ou identifiant ambigu');
          tx.set(doc(collection(firestore, targetCollection, review.dealershipId, 'comments')), {
            userId: review.userId,
            userName: review.userName,
            rating: review.rating,
            content: review.content,
            date: review.date,
          });
        }
        tx.set(doc(collection(firestore, 'listing_history')), {
          listingKey: `${targetCollection}/${review.dealershipId}`,
          targetCollection,
          targetId: review.dealershipId,
          eventType: approve ? 'review_published' : 'review_rejected',
          summary: `Avis ${approve ? 'publié' : 'refusé'} : ${review.rating}/5 par ${review.userName}`,
          reviewId: c.id,
          rating: review.rating,
          actorType: 'admin',
          actorUid,
          createdAt: new Date(),
        });
        tx.delete(pendingRef);
        return { userName: review.userName };
      });
      if (!result) {
        toast({ title: 'Avis déjà traité', description: 'Cet avis ne figure plus dans la file de modération.' });
        return;
      }
      toast({
        title: approve ? 'Avis publié' : 'Avis rejeté',
        description: approve ? `L'avis de ${result.userName} est maintenant visible.` : `L'avis de ${result.userName} a été supprimé.`,
      });
    } catch (e) {
      toast({ variant: 'destructive', title: 'Erreur', description: "Impossible de traiter l'avis. Vérifiez la file de modération avant de réessayer." });
    }
  };

  const handleApproveComment = (c: any) => moderateComment(c, true);
  const handleRejectComment = (c: any) => moderateComment(c, false);

  const modifsQuery = useMemoFirebase(() => {
    if (!firestore || !isAdmin || activeTab !== 'modifs') return null;
    return query(collection(firestore, 'modification_requests'), where('status', '==', 'pending'), limit(ADMIN_REALTIME_LIMIT));
  }, [firestore, isAdmin, activeTab]);
  const { data: pendingModifs } = useCollection(modifsQuery);
  useEffect(() => {
    if (!firestore || !isAdmin || activeTab !== 'dashboard') return;

    let cancelled = false;

    const loadDashboardCounts = async () => {
      setDashboardCounts(null);

      try {
        const [
          submissionsCount,
          commentsCount,
          modifsCount,
          proAggregates,
          mapCacheSnapshot,
        ] = await Promise.all([
          getCountFromServer(
            query(
              collection(firestore, 'listing_submissions'),
              where('status', 'in', ['pending', 'in_review', 'approved'])
            )
          ),

          getCountFromServer(
            collection(firestore, 'pending_comments')
          ),

          getCountFromServer(
            query(
              collection(firestore, 'modification_requests'),
              where('status', '==', 'pending')
            )
          ),

          Promise.all(
            ADMIN_PRO_COLLECTIONS.map(async collectionName => {
              const collectionRef =
                collection(firestore, collectionName);

              const [
                countSnapshot,
                telSnapshot,
                webSnapshot,
                instagramSnapshot,
                facebookSnapshot,
                emailSnapshot,
                itineraireSnapshot,
                vuesSnapshot,
              ] = await Promise.all([
                getCountFromServer(collectionRef),

                getAggregateFromServer(
                  collectionRef,
                  {
                    tel: sum('stats_tel'),
                  }
                ),

                getAggregateFromServer(
                  collectionRef,
                  {
                    web: sum('stats_web'),
                  }
                ),

                getAggregateFromServer(
                  collectionRef,
                  {
                    instagram: sum('stats_instagram'),
                  }
                ),

                getAggregateFromServer(collectionRef, { facebook: sum('stats_facebook') }),
                getAggregateFromServer(collectionRef, { email: sum('stats_email') }),
                getAggregateFromServer(
                  collectionRef,
                  {
                    itineraire: sum('stats_itineraire'),
                  }
                ),

                getAggregateFromServer(
                  collectionRef,
                  {
                    vues: sum('stats_vues'),
                  }
                ),
              ]);

              return {
                fiches: countSnapshot.data().count,

                stats: {
                  tel: telSnapshot.data().tel,
                  web: webSnapshot.data().web,
                  instagram:
                    instagramSnapshot.data().instagram,
                  facebook: facebookSnapshot.data().facebook,
                  email: emailSnapshot.data().email,
                  itineraire:
                    itineraireSnapshot.data().itineraire,
                  vues: vuesSnapshot.data().vues,
                },
              };
            })
          ),

          getDoc(
            doc(firestore, 'cache', 'map_points')
          ),
        ]);

        if (cancelled) return;

        const proTotals = {
          fiches: 0,
          tel: 0,
          web: 0,
          instagram: 0,
          facebook: 0,
          email: 0,
          itineraire: 0,
          vues: 0,
        };

        for (const aggregate of proAggregates) {
          const data = aggregate.stats;

          proTotals.fiches += Number(aggregate.fiches || 0);
          proTotals.tel += Number(data.tel || 0);
          proTotals.web += Number(data.web || 0);
          proTotals.instagram += Number(data.instagram || 0);
          proTotals.facebook += Number(data.facebook || 0);
          proTotals.email += Number(data.email || 0);
          proTotals.itineraire += Number(data.itineraire || 0);
          proTotals.vues += Number(data.vues || 0);
        }

        const interactions =
          proTotals.tel +
          proTotals.web +
          proTotals.instagram +
          proTotals.facebook +
          proTotals.email +
          proTotals.itineraire;

        const mapPointsCount =
          mapCacheSnapshot.exists()
            ? Number(mapCacheSnapshot.data()?.count || 0)
            : 0;

        const mapGap =
          Math.max(
            0,
            proTotals.fiches - mapPointsCount
          );

        setDashboardCounts({
          submissions: submissionsCount.data().count,
          comments: commentsCount.data().count,
          modifs: modifsCount.data().count,
          fiches: proTotals.fiches,
          tel: proTotals.tel,
          web: proTotals.web,
          instagram: proTotals.instagram,
          facebook: proTotals.facebook,
          email: proTotals.email,
          itineraire: proTotals.itineraire,
          vues: proTotals.vues,
          interactions,
          mapGap,
        });
      } catch (error) {
        console.error(
          'Erreur compteurs dashboard admin:',
          error
        );

        if (!cancelled) {
          setDashboardCounts(null);
        }
      }
    };

    void loadDashboardCounts();

    return () => {
      cancelled = true;
    };
  }, [firestore, isAdmin, activeTab]);

  useEffect(() => {
    if (!isUserLoading) {
      if (!user) {
        router.push('/login?callbackUrl=/admin');
      } else if (profile && profile.role !== 'admin') {
        toast({ variant: "destructive", title: "Accès refusé", description: "Vous n'avez pas les droits administrateur." });
        router.push('/');
      }
    }
  }, [user, profile, isUserLoading, router, toast]);

  const runAudit = async () => {
    if (!firestore) return;
    setIsAuditing(true);
    
    try {
      const [usersSnap, stdSnap, proSnap] = await Promise.all([
        getDocs(collection(firestore, 'users')),
        getDocs(collection(firestore, 'standardProfiles')),
        getDocs(collection(firestore, 'professionalProfiles'))
      ]);

      const usersIds = new Set(usersSnap.docs.map(d => d.id));
      const toMigrate: any[] = [];

      stdSnap.forEach(docSnap => {
        if (!usersIds.has(docSnap.id)) {
          toMigrate.push({ uid: docSnap.id, source: 'standard', name: docSnap.data().pseudo || 'Motard' });
          usersIds.add(docSnap.id);
        }
      });

      proSnap.forEach(docSnap => {
        if (!usersIds.has(docSnap.id)) {
          toMigrate.push({ uid: docSnap.id, source: 'professional', name: docSnap.data().companyName || 'Pro' });
          usersIds.add(docSnap.id);
        }
      });

      setMigrationStats({
        totalAuthEstimate: usersSnap.size + toMigrate.length,
        usersCount: usersSnap.size,
        stdCount: stdSnap.size,
        proCount: proSnap.size,
        toMigrate,
      });

    } catch (e: any) {
        if (e.code === 'permission-denied') {
          errorEmitter.emit('permission-error', new FirestorePermissionError({
            path: 'users_audit',
            operation: 'list'
          }));
        }
    } finally {
      setIsAuditing(false);
    }
  };

  const findDuplicates = async (submission: Submission) => {
    if (!firestore) return;

    setDuplicates([]);

    const collections = ['concessions', 'associations', 'relais', 'creators'];
    const matchMap = new Map<string, any>();

    const mergeCandidate = (candidate: any, forcedReasons: string[] = []) => {
      const colName = String(candidate.col || candidate.collection || candidate.sourceCollection || '');
      const id = String(candidate.id || '');
      if (!colName || !id) return;

      const scored = scoreDuplicateCandidate(submission, candidate);
      if (!scored.eligible) return;

      const reasons = Array.from(new Set([...(candidate.matchReasons || []), ...forcedReasons, ...scored.reasons]));
      const score = Math.max(Number(candidate.matchScore || 0), scored.score);
      const key = `${colName}/${id}`;
      const previous = matchMap.get(key);

      matchMap.set(key, {
        ...(previous || {}),
        ...candidate,
        id,
        col: colName,
        matchScore: Math.max(Number(previous?.matchScore || 0), score),
        matchConfidence:
          previous?.matchConfidence === 'very_likely' || scored.confidence === 'very_likely'
            ? 'very_likely'
            : previous?.matchConfidence === 'likely' || scored.confidence === 'likely'
              ? 'likely'
              : 'possible',
        matchReasons: Array.from(new Set([...(previous?.matchReasons || []), ...reasons])),
      });
    };

    const directCriteria: Array<{ field: string; value: string; reason: string }> = [];

    if (submission.phone?.trim()) {
      directCriteria.push({ field: 'phoneNumber', value: submission.phone.trim(), reason: 'Même téléphone' });
    }

    if (submission.email?.trim()) {
      directCriteria.push({ field: 'email', value: submission.email.trim().toLowerCase(), reason: 'Même e-mail' });
    }

    if (submission.addressRaw?.trim()) {
      directCriteria.push({ field: 'address', value: submission.addressRaw.trim(), reason: 'Même adresse' });
    }

    if (submission.requestedByUid?.trim()) {
      directCriteria.push({ field: 'ownerUid', value: submission.requestedByUid.trim(), reason: 'Même compte pro' });
    }

    // 1) Critères forts sur les documents Firestore réels.
    for (const colName of collections) {
      for (const criterion of directCriteria) {
        try {
          const snap = await getDocs(
            query(
              collection(firestore, colName),
              where(criterion.field, '==', criterion.value),
              limit(10)
            )
          );

          snap.forEach((candidateDoc: any) => {
            mergeCandidate(
              { id: candidateDoc.id, ...candidateDoc.data(), col: colName },
              [criterion.reason]
            );
          });
        } catch (err: any) {
          if (err.code === 'permission-denied') {
            console.warn(`Détection doublon non autorisée sur ${colName}.${criterion.field}`);
          } else {
            console.warn(`Détection doublon incomplète sur ${colName}.${criterion.field} :`, err);
          }
        }
      }
    }

    // 2) Index public : permet de détecter les variantes de casse, ponctuation
    // et noms différents lorsque l'adresse correspond réellement.
    try {
      const publicPros = await loadPublicSeoPros();
      publicPros.forEach(pro => {
        mergeCandidate({
          ...pro,
          col: pro.collection,
        });
      });
    } catch (err) {
      console.warn('Index public indisponible pour la détection de doublons :', err);
    }

    // 3) Index live : couvre immédiatement les fiches publiées récemment,
    // avant la prochaine régénération de seo-pros.json.
    try {
      const liveSnap = await getDocs(
        query(
          collection(firestore, 'cache'),
          where('kind', '==', 'map_point_live')
        )
      );

      liveSnap.forEach((liveDoc: any) => {
        const data = liveDoc.data();
        mergeCandidate({
          id: String(data.id || ''),
          col: String(data.sourceCollection || ''),
          title: String(data.t || ''),
          address: String(data.addr || ''),
          category: String(data.c || ''),
        });
      });
    } catch (err) {
      console.warn('Index live indisponible pour la détection de doublons :', err);
    }

    const sorted = Array.from(matchMap.values())
      .sort((a, b) => Number(b.matchScore || 0) - Number(a.matchScore || 0))
      .slice(0, 12);

    setDuplicates(sorted);
  };

  const handleOpenDetail = (sub: Submission) => {
    const draft = openSubmissionDraft(sub);
    setSelectedId(sub.id);
    setEditDraft(draft);
    setIsDetailOpen(true);
    findDuplicates(draft);
  };

  const handleUpdateStatus = (newStatus: Submission['status']) => {
    if (!firestore || !selectedId) return;
    updateDocumentNonBlocking(doc(firestore, 'listing_submissions', selectedId), { 
        status: newStatus, 
        updatedAt: new Date(),
        reviewedBy: user?.uid,
        reviewedAt: new Date()
    });
    setEditDraft(prev => prev ? { ...prev, status: newStatus } : null);
    toast({ title: `Statut mis à jour : ${newStatus}` });
  };

  const handleSaveDraft = () => {
    if (!firestore || !editDraft) return;

    const adminDraft = buildAdminDraftSnapshot(editDraft);
    updateDocumentNonBlocking(doc(firestore, 'listing_submissions', editDraft.id), {
        ...adminDraft,
        publishTargetId: editDraft.publishTargetId || deleteField(),
        publishTargetCollection: editDraft.publishTargetCollection || deleteField(),
        adminDraft,
        updatedAt: new Date()
    });
    toast({ title: "Modifications enregistrées" });
  };

  const handlePublish = async () => {
    if (!firestore || !editDraft) return;

    setIsPublishing(true);

    try {
      const data = editDraft;

      if (data.publishTargetId) {
        throw new Error('Mise à jour d’une fiche existante : utilise la fenêtre de comparaison et sélectionne les champs à transférer.');
      }
      if (data.mergeRemoveSource === true) {
        if (!data.mergeSourceCollection || !data.mergeSourceId)
          throw new Error('Ancienne fiche non identifiée. Reprends la comparaison.');
        if (!window.confirm(`Après publication, supprimer définitivement « ${data.mergeSourceTitle || data.mergeSourceId} » (${data.mergeSourceCollection}/${data.mergeSourceId}) ?\n\nLa suppression sera tracée dans les archives. Elle ne pourra pas être annulée.`))
          return;
      }

      // Pour une fiche sans accueil du public, publier la ville uniquement.
      const cityOnly = data.type !== 'creator' && data.locationMode === 'city';
      if (cityOnly && !String(data.city || '').trim()) {
        throw new Error('Publication impossible : ville de rattachement absente.');
      }

      const geocodeAddress =
        data.type === 'creator'
          ? (
              data.hasPublicLocation
                ? (
                    data.publicAddress ||
                    data.address ||
                    data.city ||
                    data.ville ||
                    ''
                  )
                : (
                    data.city ||
                    data.ville ||
                    data.address ||
                    ''
                  )
            )
          : (
              cityOnly
                ? String(data.city || '').trim() + ', France'
                : (data.addressRaw || '')
            );

      const resolvedGeography = await resolveProfessionalGeography({
        address: geocodeAddress,
        city: data.city || data.ville,
        postalCode: data.postalCode,
        country: data.country,
        departement: data.type === 'creator' ? data.departement : undefined,
      });

      /*
       * =====================================================
       * 1. COORDONNEES OBLIGATOIRES
       * =====================================================
       */

      // Ne jamais reutiliser des coordonnees privees pour le mode ville.
      let coords = cityOnly ? null : extractValidCoordinates(data);

      if (!coords) {
        try {
          const geoRes =
            await fetch(
              '/api/geocode',
              {
                method:
                  'POST',

                headers: {
                  'Content-Type':
                    'application/json',
                },

                body:
                  JSON.stringify({
                    address:
                      geocodeAddress,

                    placeUrl:
                      cityOnly ? '' : data.placeUrl,

                    googleMapsUrl:
                      cityOnly ? '' : data.googleMapsUrl,
                  }),
              }
            );

          const geoData =
            await geoRes.json();

          if (
            geoRes.ok &&
            geoData.success &&
            Number.isFinite(
              Number(
                geoData.lat
              )
            ) &&
            Number.isFinite(
              Number(
                geoData.lng
              )
            )
          ) {
            coords = {
              lat:
                Number(
                  geoData.lat
                ),

              lng:
                Number(
                  geoData.lng
                ),
            };
          }
        }
        catch (error) {
          console.warn(
            'Géocodage échoué:',
            error
          );
        }
      }

      if (
        !coords ||
        !Number.isFinite(
          Number(
            coords.lat
          )
        ) ||
        !Number.isFinite(
          Number(
            coords.lng
          )
        )
      ) {
        throw new Error(
          "Publication impossible : aucune coordonnée GPS valide n'a pu être déterminée. Vérifie l'adresse ou ajoute une URL Google Maps valide."
        );
      }

      const resolvedCoords = {
        lat:
          Number(
            coords.lat
          ),

        lng:
          Number(
            coords.lng
          ),
      };

      /*
       * =====================================================
       * 2. CIBLE DE PUBLICATION
       * =====================================================
       */

      const generatedSlug =
        generateDealershipSlug({
          title:
            data.businessName,

          address:
            data.addressRaw,
        });

      const targetDocId =
        data.publishTargetId ||
        generatedSlug;

      const isUpdate =
        Boolean(
          data.publishTargetId
        );

      let targetCol =
        data.publishTargetCollection ||
        (data.appSectionRequested ===
        'association'
          ? 'associations'
          : data.appSectionRequested ===
            'relais'
            ? 'relais'
            : 'concessions');

      if (data.publishTargetId && data.type === 'creator' && targetCol !== 'creators') {
        throw new Error('Fusion entre collections : utilise la comparaison des fiches. Publication directe refusée.');
      }

      let publishedDocId =
        targetDocId;

      let publishedData:
        any;

      /*
       * =====================================================
       * 3. DONNEES PUBLIQUES
       * =====================================================
       */

      if (
        data.type ===
        'creator'
      ) {
        targetCol =
          'creators';

        const creatorSlug =
          (
            data.slugCandidate ||
            data.displayName ||
            'creator'
          )
            .toLowerCase()
            .replace(
              /\s+/g,
              '-'
            );

        const creatorDocId =
          data.publishTargetId ||
          creatorSlug;

        publishedDocId =
          creatorDocId;

        const creatorType =
          data.creatorType ||
          data.activite ||
          data.category ||
          'Créateur moto';

        const creatorCity =
          data.city ||
          data.ville ||
          '';

        const creatorSpecialties =
          Array.isArray(
            data.specialties
          )
            ? data.specialties
                .map(
                  (value: any) =>
                    String(
                      value
                    ).trim()
                )
                .filter(Boolean)
            : String(
                data.specialite ||
                  ''
              )
                .split(',')
                .map(
                  (value: string) =>
                    value.trim()
                )
                .filter(Boolean);

        const creatorInstagram =
          data.instagramUrl ||
          data.instagram ||
          '';

        const creatorInfo =
          data.info ||
          data.description ||
          '';

        const creatorPhoto =
          data.photoUrl ||
          data.imgUrl ||
          '';

        const creatorPublicAddress =
          data.hasPublicLocation
            ? (
                data.publicAddress ||
                data.address ||
                ''
              )
            : '';

        const creatorAddress =
          creatorPublicAddress ||
          creatorCity;

        publishedData = {
          title:
            data.title ||
            data.displayName ||
            data.businessName,

          displayName:
            data.displayName ||
            data.title ||
            data.businessName,

          creatorType,

          activite:
            creatorType,

          category:
            creatorType,

          specialties:
            creatorSpecialties,

          specialite:
            creatorSpecialties
              .join(', '),

          city:
            creatorCity,

          ville:
            creatorCity,

          publicLocationLabel:
            data.publicLocationLabel ||
            creatorCity,


          serviceArea:
            data.serviceArea ||
            '',

          hasPublicLocation:
            Boolean(
              data.hasPublicLocation
            ),

          publicAddress:
            creatorPublicAddress,

          address:
            creatorAddress,

          instagram:
            creatorInstagram,

          instagramUrl:
            creatorInstagram,

          website:
            data.website ||
            '',

          facebookUrl:
            data.facebookUrl ||
            data.facebook ||
            '',

          googleMapsUrl:
            data.hasPublicLocation ? (data.googleMapsUrl || '') : '',

          phoneNumber:
            data.phoneNumber ||
            data.phone ||
            '',

          email:
            data.email ||
            '',

          info:
            creatorInfo,

          description:
            creatorInfo,

          photoUrl:
            creatorPhoto,

          imgUrl:
            creatorPhoto,

          latitude:
            resolvedCoords.lat,

          longitude:
            resolvedCoords.lng,

          geohash:
            encodeGeohash(
              resolvedCoords.lat,
              resolvedCoords.lng,
              9
            ),

          appSection:
            'creator',

          slug:
            creatorSlug,

          isClaimed:
            Boolean(data.requestedByUid),

          ownerUid:
            data.requestedByUid || null,

          claimStatus:
            data.requestedByUid ? 'approved' : 'unclaimed',

          claimedAt:
            data.requestedByUid ? new Date() : null,

          claimedByEmail:
            data.requestedByEmail || data.email || '',

          publishedAt:
            new Date(),

          submissionId:
            data.id,
        };
      }
      else {
        publishedData = {
          title:
            data.businessName,

          category:
            data.categoryRequested,

          appSection:
            data.appSectionRequested ===
            'both'
              ? 'shopping'
              : data.appSectionRequested,

          address:
            cityOnly ? String(data.city || '').trim() : data.addressRaw,

          // PHASE2B1_LOCATION_METADATA : nouveaux professionnels seulement.
          // Aucun champ ajoute aux anciennes demandes sans mode explicite.
          ...(data.locationMode === 'physical' || data.locationMode === 'city'
            ? {
                locationMode: data.locationMode,
                city: String(data.city || '').trim(),
                postalCode: String(data.postalCode || '').trim(),
                ...(cityOnly ? { hasPublicLocation: false, publicAddress: '' } : {}),
              }
            : {}),


          phoneNumber:
            data.phone,

          email:
            data.email,

          website:
            data.website ||
            '',

          facebookUrl:
            data.facebook ||
            '',

          instagramUrl:
            data.instagram ||
            '',

          imgUrl:
            data.imageUrl ||
            '',

          googleMapsUrl:
            cityOnly ? '' : (data.googleMapsUrl || ''),

          horaires:
            data.horaires ||
            {},

          info:
            data.info ||
            data.description ||
            '',

          latitude:
            resolvedCoords.lat,

          longitude:
            resolvedCoords.lng,

          geohash:
            encodeGeohash(
              resolvedCoords.lat,
              resolvedCoords.lng,
              9
            ),

          slug:
            generatedSlug,

          isClaimed:
            Boolean(data.requestedByUid),

          ownerUid:
            data.requestedByUid || null,

          claimStatus:
            data.requestedByUid ? 'approved' : 'unclaimed',

          claimedAt:
            data.requestedByUid ? new Date() : null,

          claimedByEmail:
            data.requestedByEmail || data.email || '',

          publishedAt:
            new Date(),

          submissionId:
            data.id,
        };

        if (!isUpdate) {
          publishedData.rating =
            "0";

          publishedData.ratingNumber =
            0;

          publishedData.reviewCount =
            0;

          publishedData.currentStatus =
            'OPERATIONAL';
        }
      }

      // Une soumission rattachée à une fiche existante ne doit jamais
      // écraser sa propriété. La revendication d'une fiche existante passe
      // exclusivement par le workflow /pro/revendiquer.
      if (isUpdate) {
        delete publishedData.isClaimed;
        delete publishedData.ownerUid;
        delete publishedData.claimStatus;
        delete publishedData.claimedAt;
        delete publishedData.claimedByEmail;
      }

      /*
       * =====================================================
       * 4. INDEX CARTE LIVE
       * =====================================================
       */

      Object.assign(publishedData, resolvedGeography);

      const mapPointLive = {
        kind:
          'map_point_live',

        sourceCollection:
          targetCol,

        id:
          publishedDocId,

        lat:
          resolvedCoords.lat,

        lng:
          resolvedCoords.lng,

        t:
          String(
            publishedData.title ||
            publishedDocId
          ),

        s:
          String(
            publishedData.slug ||
            publishedDocId
          ),

        a:
          String(
            publishedData.appSection ||
            'shopping'
          ),

        c:
          String(
            publishedData.category ||
            'concession'
          ),

        r:
          publishedData.rating ??
          null,

        i:
          publishedData.imgUrl ||
          publishedData.photoUrl ||
          null,

        addr:
          String(
            publishedData.address ||
            data.addressRaw ||
            ''
          ),

        b:
          Array.isArray(
            publishedData.brands
          )
            ? publishedData.brands
            : [],

        d: publishedData.departement,
        country: publishedData.country,

        // PHASE2B1_LOCATION_METADATA : indicateur dans le cache live.
        ...(data.type !== 'creator' &&
          (data.locationMode === 'physical' || data.locationMode === 'city')
          ? { lm: data.locationMode }
          : {}),

        updatedAt:
          new Date(),
      };

      /*
       * =====================================================
       * 5. ECRITURE ATOMIQUE
       * =====================================================
       *
       * Fiche + index carte + soumission.
       * Aucun état partiel possible.
       */

      const batch =
        writeBatch(
          firestore
        );

      batch.set(
        doc(
          firestore,
          targetCol,
          publishedDocId
        ),
        publishedData,
        {
          merge:
            true,
        }
      );

      batch.set(
        doc(
          firestore,
          'cache',
          `map-live-${targetCol}-${publishedDocId}`
        ),
        mapPointLive,
        {
          merge:
            true,
        }
      );

      // Une nouvelle fiche créée par un utilisateur vérifié devient sa fiche
      // uniquement après cette validation admin.
      if (!isUpdate && data.requestedByUid) {
        batch.set(
          doc(firestore, 'users', data.requestedByUid),
          {
            role: 'pro',
            onboardingComplete: true,
            updatedAt: new Date(),
          },
          { merge: true }
        );

        batch.set(
          doc(firestore, 'professionalProfiles', data.requestedByUid),
          {
            id: data.requestedByUid,
            email: data.requestedByEmail || data.email || '',
            companyName: publishedData.title || '',
            updatedAt: new Date(),
          },
          { merge: true }
        );
      }

      batch.update(
        doc(
          firestore,
          'listing_submissions',
          data.id
        ),
        {
          status:
            'published',

          publishedAt:
            new Date(),

          publishedCollection:
            targetCol,

          publishedDocId:
            publishedDocId,

          publishedData:
            publishedData,

          publishTargetId: deleteField(),
          publishTargetCollection: deleteField(),

          adminDraft:
            buildAdminDraftSnapshot(data),

          reviewedBy:
            user?.uid,

          reviewedAt:
            new Date(),

          updatedAt:
            new Date(),
        }
      );

      const historyEntry = {
        listingKey: `${targetCol}/${publishedDocId}`,
        targetCollection: targetCol,
        targetId: publishedDocId,
        targetTitle: publishedData.title || data.businessName || data.displayName || publishedDocId,
        eventType: data.mergeSourceId ? 'merge_new_published' : isUpdate ? 'submission_update_published' : 'listing_created',
        indexSyncStatus: 'pending',
        indexSyncRequestedAt: new Date(),
        summary: isUpdate
          ? 'Soumission corrigée puis publiée par Label Moto'
          : 'Fiche créée et publiée par Label Moto',
        submissionId: data.id,
        requestedByUid: data.requestedByUid || '',
        actorType: 'admin',
        actorUid: user?.uid || '',
        ...(data.mergeSourceId ? { sourceCollection:data.mergeSourceCollection,sourceId:data.mergeSourceId,
          sourceTitle:data.mergeSourceTitle || data.mergeSourceId,
          oldRemovalRequested:data.mergeRemoveSource===true,
          oldRemovalStatus:data.mergeRemoveSource===true?'pending':'not_requested',
          mergeChoices:data.mergeChoicesSnapshot || {} } : {}),
        createdAt: new Date(),
      };

      // L'historique appartient au même commit que la publication : aucune
      // publication avec demande de suppression ne peut perdre son journal.
      const publicationHistoryRef=doc(collection(firestore,'listing_history'));
      batch.set(publicationHistoryRef,historyEntry);
      await batch.commit();

      if (data.mergeRemoveSource === true && data.mergeSourceId && data.mergeSourceCollection) {
        try {
          const token = await user?.getIdToken();
          if (!token) throw new Error('Session administrateur expirée');
          const response = await fetch('/api/admin/fusion-retire',{
            method:'POST',headers:{'Content-Type':'application/json',Authorization:`Bearer ${token}`},
            body:JSON.stringify({submissionId:data.id,historyId:publicationHistoryRef.id}),
          });
          const result=await response.json();
          if (!response.ok || !result.ok) throw new Error(result.error || 'Retrait non confirmé');
        } catch (removalError) {
          toast({variant:'destructive',title:'Nouvelle fiche publiée, suppression en attente',
            description:'L’ancienne fiche n’a pas été certifiée supprimée. Consulte l’historique avant toute nouvelle tentative.'});
          console.error('[LabelMoto] Retrait ancien doublon en attente',removalError);
          setIsDetailOpen(false);
          return;
        }
      }

      // La publication Firestore est terminée. Une erreur Storage ne peut pas
      // annuler le commit ; l'historique garde indexSyncStatus='pending'.
      const indexSyncResult = await syncPublicIndexAfterPublish(user, publicationHistoryRef.id);
      if (!indexSyncResult.synced) {
        toast({ title: 'Fiche publiée — index public en attente',
          description: 'Synchronisation ciblée non confirmée. Historique conservé ; ne lance pas une reconstruction générale.',
          variant: 'destructive' });
      }

      toast({
        title:
          isUpdate
            ? "Fiche mise à jour !"
            : "Nouvelle fiche publiée !",

        description:
          `Cible : ${targetCol}/${publishedDocId}`
      });

      setIsDetailOpen(
        false
      );
    }
    catch (e: any) {
      toast({
        variant:
          "destructive",

        title:
          "Erreur de publication",

        description:
          e?.message ||
          "La publication a échoué."
      });
    }
    finally {
      setIsPublishing(
        false
      );
    }
  };

  const handleLinkToDuplicate = async (dup: any) => {
    if (!firestore || !editDraft || mergeBusy) return;
    if (!ADMIN_PRO_COLLECTIONS.includes(dup.col)) {
      toast({title:'Collection inconnue',variant:'destructive'}); return;
    }
    setMergeBusy(true);
    try {
      // Une lecture ciblée uniquement : l'index ne contient pas tous les champs.
      const snap = await getDoc(doc(firestore, dup.col, dup.id));
      if (!snap.exists()) throw new Error('La fiche existante a été retirée.');
      setMergePreview({candidate:dup, existing:snap.data()});
      setMergeDestination('existing');
      setRemoveOldAfterMerge(false);
      setMergeChoices({title:'existing',description:'existing',website:'existing',email:'existing',
        phoneNumber:'existing',instagramUrl:'existing',facebookUrl:'existing',googleMapsUrl:'existing'});
    } catch (error) {
      toast({title:'Comparaison impossible',description:error instanceof Error?error.message:'Erreur de lecture',variant:'destructive'});
    } finally {setMergeBusy(false);}
  };

  const handleApplyMerge = async () => {
    if (!mergePreview || !editDraft || !firestore || !user || mergeBusy) return;
    setMergeBusy(true);
    try {
      const {candidate, existing} = mergePreview;
      const values: Partial<Record<MergeField,string>> = {};
      for (const {key} of MERGE_FIELDS) {
        const oldValue=mergeValue(existing,key,false);
        const newValue=mergeValue(editDraft,key,true);
        const choice=mergeChoices[key];
        values[key]=choice==='existing' ? (oldValue || newValue) : choice==='submission' ? (newValue || oldValue) :
          (oldValue && newValue && oldValue!==newValue ? `${oldValue}\n\n${newValue}` : oldValue || newValue);
      }
      if (mergeDestination==='new') {
        // Préremplir la soumission sans publier ni effacer l'ancienne fiche.
        setEditDraft(old=>old?{
          ...old,publishTargetId:undefined,publishTargetCollection:undefined,
          title:values.title || '',displayName:values.title || '',businessName:values.title || '',
          info:values.description,description:values.description,
          website:values.website || '',email:values.email || '',phone:values.phoneNumber || '',phoneNumber:values.phoneNumber || '',
          instagram:values.instagramUrl,instagramUrl:values.instagramUrl,
          facebook:values.facebookUrl,facebookUrl:values.facebookUrl,
          googleMapsUrl:values.googleMapsUrl,
          mergeSourceCollection:candidate.col,
          mergeSourceId:candidate.id,
          mergeSourceTitle:String(candidate.title || candidate.id),
          mergeRemoveSource:removeOldAfterMerge,
          mergeChoicesSnapshot:{...mergeChoices},
        }:old);
        setMergePreview(null);
        toast({title:'Nouvelle fiche préparée',description:'Vérifie les champs puis publie. La fiche existante est conservée.'});
        return;
      }
      const chosenFields=MERGE_FIELDS.filter(({key})=>mergeChoices[key]!=='existing').map(({label})=>label);
      if (!window.confirm(`Transférer ${chosenFields.join(', ')} vers « ${candidate.title || candidate.id} » ?\n\nLa fiche existante ne sera pas supprimée et son identité sera conservée.`)) return;
      const targetRef=doc(firestore,candidate.col,candidate.id);
      const submissionRef=doc(firestore,'listing_submissions',editDraft.id);
      const cacheRef=doc(firestore,'cache',`map-live-${candidate.col}-${candidate.id}`);
      const updates:Record<string,string>={};
      for (const {key} of MERGE_FIELDS) {
        if (mergeChoices[key]==='existing') continue;
        if (key==='description') {
          updates.info=values[key] || ''; updates.description=values[key] || '';
        } else {
          updates[key]=values[key] || '';
        }
      }
      if (Object.keys(updates).length===0) throw new Error('Choisis au moins une information à transférer.');
      await runTransaction(firestore,async tx=>{
        const [fresh,submission,cache]=await Promise.all([tx.get(targetRef),tx.get(submissionRef),tx.get(cacheRef)]);
        if (!fresh.exists() || !submission.exists() || !['pending','in_review'].includes(String(submission.data().status)))
          throw new Error('Une fiche a changé de statut : recharge la comparaison.');
        // Refuser les anciennes sélections si une valeur comparée a changé.
        for (const {key} of MERGE_FIELDS) {
          if (mergeChoices[key]!=='existing' && mergeValue(fresh.data(),key,false)!==mergeValue(existing,key,false))
            throw new Error('La fiche existante a été modifiée : recharge la comparaison.');
        }
        tx.update(targetRef,updates);
        if (cache.exists()) {
          if (updates.title!==undefined) tx.update(cacheRef,{t:updates.title,updatedAt:new Date()});
          else tx.update(cacheRef,{updatedAt:new Date()});
        }
        tx.update(submissionRef,{
          status:'published',publishedAt:new Date(),publishedCollection:candidate.col,
          publishedDocId:candidate.id,reviewedBy:user.uid,reviewedAt:new Date(),
          mergeAudit:{sourceSubmissionId:editDraft.id,targetCollection:candidate.col,targetId:candidate.id,
            before:fresh.data(),applied:updates,choices:mergeChoices,actorUid:user.uid,createdAt:new Date()},
          updatedAt:new Date(),
        });
        tx.set(doc(collection(firestore,'listing_history')),{listingKey:`${candidate.col}/${candidate.id}`,
          targetCollection:candidate.col,targetId:candidate.id,
          targetTitle:updates.title || String(fresh.data().title || candidate.id),
          sourceSubmissionId:editDraft.id,sourceTitle:String(editDraft.businessName || editDraft.id),
          eventType:'merge_existing_updated',summary:'Informations transférées vers une fiche existante',
          modifiedFields:Object.keys(updates),actorType:'admin',actorUid:user.uid,createdAt:new Date()});
      });
      setMergePreview(null);
      setIsDetailOpen(false);
      toast({title:'Informations transférées',description:'La fiche existante est conservée. Sauvegarde avant fusion dans la soumission.'});
    } catch(error) {
      toast({title:'Fusion annulée',description:error instanceof Error?error.message:'Erreur',variant:'destructive'});
    } finally {setMergeBusy(false);}
  };

  const handleDelete = () => {
    if (!selectedId || !firestore) return;
    if (!window.confirm("Supprimer cette soumission définitivement ?")) return;
    
    deleteDocumentNonBlocking(doc(firestore, 'listing_submissions', selectedId));
    setIsDetailOpen(false);
    setSelectedId(null);
    setEditDraft(null);
    toast({ title: "Soumission supprimée" });
  };

  const formatDate = (timestamp: any) => {
    if (!timestamp) return 'Date inconnue';
    const date = timestamp.seconds ? new Date(timestamp.seconds * 1000) : new Date(timestamp);
    return formatDistanceToNow(date, { addSuffix: true, locale: fr });
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast({ title: "Copié dans le presse-papier" });
  };

  if (isUserLoading || !user || profile?.role !== 'admin') {
    return (
      <div className="flex h-screen w-full items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-4">
            <Loader2 className="h-10 w-10 animate-spin text-brand" />
            <p className="font-black uppercase tracking-widest text-[10px] animate-pulse">Vérification des accès...</p>
        </div>
      </div>
    );
  }

  if (listingEditTarget) {
    return (
      <div className="min-h-screen bg-muted/20">
        <header className="bg-background border-b shadow-sm sticky top-0 z-50">
          <div className="container mx-auto p-4 flex items-center justify-between">
            <div className="w-40 md:w-60"><LabelMotoLogo noBubble /></div>
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="rounded-full"
              onClick={() => setListingEditTarget(null)}
            >
              <ArrowLeft className="mr-2 h-4 w-4" /> Retour aux archives
            </Button>
          </div>
        </header>

        <main className="container mx-auto p-4 sm:p-8">
          <div className="max-w-3xl mx-auto">
            <ListingsManager
              editorOnly
              initialEditTarget={listingEditTarget}
              onEditorClose={() => setListingEditTarget(null)}
            />
          </div>
        </main>
      </div>
    );
  }

  const submissionCreatedAtMs = (submission: Submission) => {
    const createdAt = submission.createdAt as any;
    if (!createdAt) return 0;
    if (typeof createdAt.toMillis === 'function') return createdAt.toMillis();
    if (typeof createdAt.toDate === 'function') return createdAt.toDate().getTime();
    if (typeof createdAt.seconds === 'number') return createdAt.seconds * 1000;
    const parsed = new Date(createdAt).getTime();
    return Number.isFinite(parsed) ? parsed : 0;
  };

  const submissionsById = new Map<string, Submission>();
  for (const submission of serverSubmissions) {
    submissionsById.set(submission.id, submission);
  }
  for (const submission of submissions || []) {
    submissionsById.set(submission.id, submission);
  }
  const visibleSubmissions = Array.from(submissionsById.values());

  const pendingSubs = visibleSubmissions
    .filter(s => s.status === 'pending' || s.status === 'in_review' || s.status === 'approved')
    .sort((a, b) => submissionCreatedAtMs(b) - submissionCreatedAtMs(a));

  const processedSubs = visibleSubmissions
    .filter(s => s.status === 'published' || s.status === 'rejected')
    .sort((a, b) => submissionCreatedAtMs(b) - submissionCreatedAtMs(a));

  const dashboardSubmissionsCount = dashboardCounts?.submissions ?? 0;
  const dashboardCommentsCount = dashboardCounts?.comments ?? 0;
  const dashboardModifsCount = dashboardCounts?.modifs ?? 0;

  const pendingCommentsCount =
    activeTab === 'comments'
      ? (pendingComments || []).length
      : dashboardCommentsCount;

  const pendingModifsCount =
    activeTab === 'modifs'
      ? (pendingModifs || []).length
      : dashboardModifsCount;

  const totalToProcess =
    dashboardSubmissionsCount +
    dashboardCommentsCount +
    dashboardModifsCount;

  const dashboardInteractionsCount =
    dashboardCounts?.interactions ?? 0;

  const dashboardFichesCount =
    dashboardCounts?.fiches ?? 0;

  const dashboardMapGapCount =
    dashboardCounts?.mapGap ?? 0;

  const dashboardTelCount =
    dashboardCounts?.tel ?? 0;

  const dashboardWebCount =
    dashboardCounts?.web ?? 0;

  const dashboardInstagramCount =
    dashboardCounts?.instagram ?? 0;

  const dashboardItineraireCount =
    dashboardCounts?.itineraire ?? 0;
  const dashboardVuesCount =
    dashboardCounts?.vues ?? 0;
  const isRequestsSection = [
    'submissions',
    'history',
    'modifs',
    'comments',
    'messages',
    'images',
  ].includes(activeTab);

  const isProfessionalsSection = [
    'listings',
    'add',
  ].includes(activeTab);

  return (
    <div className="min-h-screen bg-muted/40">
      <header className="bg-background border-b shadow-sm sticky top-0 z-50">
        <div className="container mx-auto p-4 flex items-center justify-between">
          <div className="w-40 md:w-60"><LabelMotoLogo noBubble /></div>
          <Button asChild variant="outline" size="sm" className="rounded-full">
            <Link href="/"><ArrowLeft className="mr-2 h-4 w-4" /> Retour au site</Link>
          </Button>
        </div>
      </header>

      <main className="container mx-auto p-4 md:p-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          {(process.env.NODE_ENV === 'development' || process.env.NEXT_PUBLIC_MOTARO_V2_ENABLED === 'true') ? (
            <AdminV2Navigation activeTab={activeTab} onChange={setActiveTab} />
          ) : (
          <div className="mb-8">
            <div className="space-y-3 mb-8">

  <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-2 p-2 bg-muted/60 rounded-2xl shadow-inner">

    <Button
      type="button"
      variant="ghost"
      onClick={() => setActiveTab('dashboard')}
      className={cn(
        "h-16 rounded-xl flex flex-col items-center justify-center gap-1 font-black uppercase text-[9px] tracking-widest",
        activeTab === 'dashboard' &&
          "bg-white shadow-sm text-foreground"
      )}
    >
      <AdminDashboardIcon className="h-5 w-5" />
      Dashboard
    </Button>

    <Button
      type="button"
      variant="ghost"
      onClick={() => setActiveTab('submissions')}
      className={cn(
        "h-16 rounded-xl flex flex-col items-center justify-center gap-1 font-black uppercase text-[9px] tracking-widest",
        isRequestsSection &&
          "bg-white shadow-sm text-foreground"
      )}
    >
      <AdminRequestsIcon className="h-5 w-5" />
      <span className="inline-flex items-center gap-1.5">
        Demandes
        <AdminSupportUnreadBadge />
      </span>
    </Button>

    <Button
      type="button"
      variant="ghost"
      onClick={() => setActiveTab('listings')}
      className={cn(
        "h-16 rounded-xl flex flex-col items-center justify-center gap-1 font-black uppercase text-[9px] tracking-widest",
        isProfessionalsSection &&
          "bg-white shadow-sm text-foreground"
      )}
    >
      <AdminProfessionalsIcon className="h-5 w-5" />
      Professionnels
    </Button>

    <Button
      type="button"
      variant="ghost"
      onClick={() => setActiveTab('stats')}
      className={cn(
        "h-16 rounded-xl flex flex-col items-center justify-center gap-1 font-black uppercase text-[9px] tracking-widest",
        activeTab === 'stats' &&
          "bg-white shadow-sm text-foreground"
      )}
    >
      <AdminStatsIcon className="h-5 w-5" />
      Statistiques
    </Button>

    <Button
      type="button"
      variant="ghost"
      onClick={() => setActiveTab('prospection')}
      className={cn(
        "h-16 rounded-xl flex flex-col items-center justify-center gap-1 font-black uppercase text-[9px] tracking-widest",
        activeTab === 'prospection' &&
          "bg-white shadow-sm text-foreground"
      )}
    >
      <AdminProspectIcon className="h-5 w-5" />
      Prospection
    </Button>

    <Button
      type="button"
      variant="ghost"
      onClick={() => setActiveTab('users')}
      className={cn(
        "h-16 rounded-xl flex flex-col items-center justify-center gap-1 font-black uppercase text-[9px] tracking-widest",
        activeTab === 'users' &&
          "bg-white shadow-sm text-foreground"
      )}
    >
      <AdminToolsIcon className="h-5 w-5" />
      Comptes
    </Button>

  </div>

  {isRequestsSection && (
    <div className="flex flex-wrap items-center gap-2 px-1">
      <Button
        type="button"
        size="sm"
        variant={activeTab === 'submissions' ? 'default' : 'outline'}
        onClick={() => setActiveTab('submissions')}
        className="rounded-full font-black uppercase text-[9px] tracking-widest"
      >
        Demandes
      </Button>

      <Button
        type="button"
        size="sm"
        variant={activeTab === 'history' ? 'default' : 'outline'}
        onClick={() => setActiveTab('history')}
        className="rounded-full font-black uppercase text-[9px] tracking-widest"
      >
        Archives
      </Button>

      <Button
        type="button"
        size="sm"
        variant={activeTab === 'modifs' ? 'default' : 'outline'}
        onClick={() => setActiveTab('modifs')}
        className="rounded-full font-black uppercase text-[9px] tracking-widest"
      >
        Revendications & modifs
      </Button>

      <Button
        type="button"
        size="sm"
        variant={activeTab === 'comments' ? 'default' : 'outline'}
        onClick={() => setActiveTab('comments')}
        className="rounded-full font-black uppercase text-[9px] tracking-widest"
      >
        Avis
      </Button>

      <Button
        type="button"
        size="sm"
        variant={activeTab === 'messages' ? 'default' : 'outline'}
        onClick={() => setActiveTab('messages')}
        className="rounded-full font-black uppercase text-[9px] tracking-widest"
      >
        <span className="inline-flex items-center gap-1.5">
          Messages
          <AdminSupportUnreadBadge />
        </span>
      </Button>

      <Button
        type="button"
        size="sm"
        variant={activeTab === 'images' ? 'default' : 'outline'}
        onClick={() => setActiveTab('images')}
        className="rounded-full font-black uppercase text-[9px] tracking-widest"
      >
        Images
      </Button>
    </div>
  )}

  {isProfessionalsSection && (
    <div className="flex flex-wrap items-center gap-2 px-1">
      <Button
        type="button"
        size="sm"
        variant={activeTab === 'listings' ? 'default' : 'outline'}
        onClick={() => setActiveTab('listings')}
        className="rounded-full font-black uppercase text-[9px] tracking-widest"
      >
        Fiches
      </Button>

      <Button
        type="button"
        size="sm"
        variant={activeTab === 'add' ? 'default' : 'outline'}
        onClick={() => setActiveTab('add')}
        className="rounded-full font-black uppercase text-[9px] tracking-widest"
      >
        Ajouter
      </Button>
    </div>
  )}

</div>
          </div>
          )}
          <TabsContent value="dashboard" className="mt-0">
            <div className="space-y-8">

              <div>
                <p className="text-[10px] font-black uppercase tracking-[0.25em] text-muted-foreground mb-2">
                  Vue d'ensemble
                </p>

                <h1 className="text-3xl md:text-4xl font-black uppercase tracking-tight">
                  Tableau de bord
                </h1>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">

                <Card className="bg-brand text-white border-none shadow-lg rounded-3xl">
                  <CardHeader className="pb-3">
                    <CardDescription className="text-white/70 font-black uppercase text-[9px] tracking-widest">
                      À traiter
                    </CardDescription>

                    <CardTitle className="text-4xl font-black">
                      <AdminSupportUnreadBadge mode="number" baseCount={dashboardCounts ? totalToProcess : null} />
                    </CardTitle>
                  </CardHeader>
                </Card>

                <Card className="bg-white border-none shadow-lg rounded-3xl">
                  <CardHeader className="pb-3">
                    <CardDescription className="font-black uppercase text-[9px] tracking-widest text-muted-foreground">
                      Interactions
                    </CardDescription>

                    <CardTitle className="text-4xl font-black">
                      {dashboardCounts ? dashboardInteractionsCount : '—'}
                    </CardTitle>

                    <p className="text-[9px] font-bold text-muted-foreground">
                      Cumul historique
                    </p>
                  </CardHeader>
                </Card>

                <Card className="bg-white border-none shadow-lg rounded-3xl">
                  <CardHeader className="pb-3">
                    <CardDescription className="font-black uppercase text-[9px] tracking-widest text-muted-foreground">
                      Fiches pros
                    </CardDescription>

                    <CardTitle className="text-4xl font-black">
                      {dashboardCounts ? dashboardFichesCount : '—'}
                    </CardTitle>
                  </CardHeader>
                </Card>

                <Card className="bg-white border-2 border-dashed border-orange-200 shadow-lg rounded-3xl">
                  <CardHeader className="pb-3">
                    <CardDescription className="font-black uppercase text-[9px] tracking-widest text-orange-600">
                      Écart carte
                    </CardDescription>

                    <CardTitle className="text-4xl font-black flex items-center gap-2">
                      <AlertTriangle className="h-5 w-5 text-orange-500" />
                      {dashboardCounts ? dashboardMapGapCount : '—'}
                    </CardTitle>

                    <p className="text-[9px] font-bold text-muted-foreground">
                      Fiches absentes du cache ou IDs dupliqués
                    </p>
                  </CardHeader>
                </Card>

              </div>

              <Card className="rounded-3xl border-none shadow-lg bg-white">
                <CardHeader>
                  <CardTitle className="text-lg font-black uppercase tracking-tight">
                    Interactions professionnelles
                  </CardTitle>

                  <CardDescription>
                    Clics cumulés générés vers les professionnels.
                  </CardDescription>
                </CardHeader>

                <CardContent className="grid grid-cols-2 lg:grid-cols-4 xl:grid-cols-7 gap-3">

                  <div className="rounded-2xl border bg-muted/20 p-4">
                    <div className="flex items-center gap-2 mb-3">
                      <Phone className="h-4 w-4 text-brand" />
                      <span className="text-[9px] font-black uppercase tracking-widest text-muted-foreground">
                        Téléphone
                      </span>
                    </div>

                    <p className="text-3xl font-black">
                      {dashboardCounts ? dashboardTelCount : '—'}
                    </p>
                  </div>

                  <div className="rounded-2xl border bg-muted/20 p-4">
                    <div className="flex items-center gap-2 mb-3">
                      <Globe className="h-4 w-4 text-blue-600" />
                      <span className="text-[9px] font-black uppercase tracking-widest text-muted-foreground">
                        Site web
                      </span>
                    </div>

                    <p className="text-3xl font-black">
                      {dashboardCounts ? dashboardWebCount : '—'}
                    </p>
                  </div>

                  <div className="rounded-2xl border bg-muted/20 p-4">
                    <div className="flex items-center gap-2 mb-3">
                      <MapPin className="h-4 w-4 text-orange-500" />
                      <span className="text-[9px] font-black uppercase tracking-widest text-muted-foreground">
                        Itinéraire
                      </span>
                    </div>

                    <p className="text-3xl font-black">
                      {dashboardCounts ? dashboardItineraireCount : '—'}
                    </p>
                  </div>

                  <div className="rounded-2xl border bg-muted/20 p-4">
                    <div className="flex items-center gap-2 mb-3">
                      <Instagram className="h-4 w-4 text-pink-500" />
                      <span className="text-[9px] font-black uppercase tracking-widest text-muted-foreground">
                        Instagram
                      </span>
                    </div>

                    <p className="text-3xl font-black">
                      {dashboardCounts ? dashboardInstagramCount : '—'}
                    </p>
                  </div>

                  <div className="rounded-2xl border bg-muted/20 p-4">
                    <div className="flex items-center gap-2 mb-3"><span className="font-black text-brand">f</span><span className="text-[9px] font-black uppercase tracking-widest text-muted-foreground">Facebook</span></div>
                    <p className="text-3xl font-black">{dashboardCounts ? dashboardCounts.facebook : '—'}</p>
                  </div>
                  <div className="rounded-2xl border bg-muted/20 p-4">
                    <div className="flex items-center gap-2 mb-3"><Mail className="h-4 w-4 text-brand" /><span className="text-[9px] font-black uppercase tracking-widest text-muted-foreground">E-mail</span></div>
                    <p className="text-3xl font-black">{dashboardCounts ? dashboardCounts.email : '—'}</p>
                  </div>
                  <div className="rounded-2xl border bg-muted/20 p-4">
                    <div className="flex items-center gap-2 mb-3">
                      <Eye className="h-4 w-4 text-violet-600" />
                      <span className="text-[9px] font-black uppercase tracking-widest text-muted-foreground">
                        Vues de fiche
                      </span>
                    </div>

                    <p className="text-3xl font-black">
                      {dashboardCounts ? dashboardVuesCount : '—'}
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card className="rounded-3xl border-none shadow-lg bg-white">
                <CardHeader>
                  <CardTitle className="text-lg font-black uppercase tracking-tight">
                    Priorités
                  </CardTitle>

                  <CardDescription>
                    Accès direct aux éléments qui demandent une action.
                  </CardDescription>
                </CardHeader>

                <CardContent className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-3">

                  <Button
                    variant="outline"
                    onClick={() => setActiveTab('submissions')}
                    className="h-16 rounded-2xl justify-between px-5 font-black uppercase text-xs"
                  >
                    Demandes

                    <span className="text-brand">
                      {dashboardCounts ? dashboardSubmissionsCount : '—'}
                    </span>
                  </Button>

                  <Button
                    variant="outline"
                    onClick={() => setActiveTab('modifs')}
                    className="h-16 rounded-2xl justify-between px-5 font-black uppercase text-xs"
                  >
                    Revendications & modifs

                    <span className="text-orange-500">
                      {dashboardCounts ? dashboardModifsCount : '—'}
                    </span>
                  </Button>

                  <Button
                    variant="outline"
                    onClick={() => setActiveTab('comments')}
                    className="h-16 rounded-2xl justify-between px-5 font-black uppercase text-xs"
                  >
                    Avis

                    <span>
                      {dashboardCounts ? dashboardCommentsCount : '—'}
                    </span>
                  </Button>

                  <Button
                    variant="outline"
                    onClick={() => setActiveTab('messages')}
                    className="h-16 rounded-2xl justify-between px-5 font-black uppercase text-xs"
                  >
                    Messages
                    <span className="text-brand">
                      <AdminSupportUnreadBadge mode="number" baseCount={0} />
                    </span>
                  </Button>

                </CardContent>
              </Card>

              <div className="flex justify-end">
                <Button
                  variant="ghost"
                  onClick={() => setActiveTab('stats')}
                  className="rounded-full font-black uppercase text-[10px] tracking-widest"
                >
                  Ouvrir les statistiques
                  <ChevronRight className="ml-2 h-4 w-4" />
                </Button>
              </div>

            </div>
          </TabsContent>
          <TabsContent value="submissions">
            {isLoadingSubmissions ? (
                <div className="flex justify-center py-20"><Loader2 className="h-8 w-8 animate-spin text-brand" /></div>
            ) : pendingSubs.length === 0 ? (
              <div className="text-center py-20 bg-background rounded-[2.5rem] border-2 border-dashed">
                <CheckCircle className="mx-auto h-12 w-12 text-green-500 mb-4 opacity-20" />
                <h2 className="text-xl font-black uppercase text-muted-foreground">Tout est à jour !</h2>
              </div>
            ) : (
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {pendingSubs.map(sub => (
                  <Card key={sub.id} className={cn("flex flex-col border-2 transition-all hover:border-brand cursor-pointer shadow-sm hover:shadow-xl rounded-3xl", sub.status === 'in_review' && "border-blue-400 bg-blue-50/5")} onClick={() => handleOpenDetail(sub)}>
                    <CardHeader>
                      <div className="flex justify-between items-start gap-2">
                        <CardTitle className="text-lg font-black uppercase tracking-tight line-clamp-1">{sub.businessName}</CardTitle>
                        <Badge variant={sub.status === 'in_review' ? 'default' : 'outline'} className="text-[8px] uppercase tracking-widest shrink-0">{sub.status}</Badge>
                      </div>
                      <CardDescription className="text-[10px] font-bold">Soumis {formatDate(sub.createdAt)}</CardDescription>
                    </CardHeader>
                    <CardContent className="flex-grow space-y-3">
                      <div className="flex items-start gap-2 text-xs"><MapPin className="h-3 w-3 text-brand mt-0.5" /> <p className="font-bold text-muted-foreground line-clamp-2">{sub.addressRaw}</p></div>
                      <div className="flex items-center gap-2 text-[9px] font-black text-indigo-600 uppercase tracking-widest bg-indigo-50 px-3 py-1 rounded-full w-fit">
                        <Store className="h-3 w-3" /> {sub.appSectionRequested}
                      </div>
                    </CardContent>
                    <CardFooter className="bg-muted/30 p-3 border-t">
                      <Button variant="ghost" size="sm" className="w-full font-black uppercase text-[9px] tracking-widest">Examiner la fiche <ChevronRight className="ml-2 h-3 w-3" /></Button>
                    </CardFooter>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="listings">
            <ListingsManager separateMaintenance={process.env.NODE_ENV === 'development' || process.env.NEXT_PUBLIC_MOTARO_V2_ENABLED === 'true'} />
          </TabsContent>
          <TabsContent value="add">
            <AddListing />
          </TabsContent>
          <TabsContent value="modifs">
            <ModificationRequests />
          </TabsContent>
          {(process.env.NODE_ENV === 'development' || process.env.NEXT_PUBLIC_MOTARO_V2_ENABLED === 'true') && <TabsContent value="indexes"><AdminIndexDifferences maintenance/></TabsContent>}
          <TabsContent value="migration">
            <div className="space-y-8 animate-in fade-in duration-500">
              <section className="bg-white p-10 rounded-[2.5rem] shadow-xl border-2 border-dashed border-muted-foreground/20">
                <div className="flex flex-col md:flex-row justify-between items-center gap-8">
                  <div className="space-y-2 text-center md:text-left">
                    <h2 className="text-3xl font-black uppercase tracking-tighter flex items-center gap-3">
                      <Database className="h-8 w-8 text-orange-500" /> Réconciliation CLI
                    </h2>
                    <p className="text-muted-foreground font-bold max-w-xl">
                      Utilisez le script CLI pour effectuer la migration réelle. L'audit ci-dessous est un Dry Run visuel.
                    </p>
                  </div>
                  <Button 
                    onClick={runAudit} 
                    disabled={isAuditing}
                    className="bg-foreground hover:bg-brand text-white font-black uppercase tracking-widest text-xs h-16 px-10 rounded-full shadow-2xl transition-all hover:scale-105 shrink-0"
                  >
                    {isAuditing ? <Loader2 className="mr-2 h-5 w-5 animate-spin" /> : <FileSearch className="mr-2 h-5 w-5" />}
                    Actualiser l'audit
                  </Button>
                </div>
              </section>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-1 space-y-6">
                  <Card className="bg-white rounded-3xl shadow-lg overflow-hidden h-fit border-none">
                    <CardHeader className="bg-indigo-600 text-white">
                      <CardTitle className="text-sm font-black uppercase tracking-widest flex items-center gap-2">
                        <Terminal className="h-4 w-4" /> Commandes CLI
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="p-6 space-y-4">
                      <div className="space-y-3">
                        <p className="text-[10px] font-black uppercase text-muted-foreground">1. Tester la migration (Dry)</p>
                        <div className="bg-black text-green-400 p-3 rounded-xl font-mono text-[10px] flex justify-between items-center group">
                          <code>npm run reconcile:dry</code>
                          <Button variant="ghost" size="icon" className="h-6 w-6 text-green-400 opacity-0 group-hover:opacity-100" onClick={() => copyToClipboard("npm run reconcile:dry")}><Copy className="h-3 w-3" /></Button>
                        </div>
                      </div>
                      <div className="space-y-3 pt-2">
                        <p className="text-[10px] font-black uppercase text-muted-foreground">2. Appliquer réellement</p>
                        <div className="bg-black text-orange-400 p-3 rounded-xl font-mono text-[10px] flex justify-between items-center group">
                          <code>npm run reconcile:apply</code>
                          <Button variant="ghost" size="icon" className="h-6 w-6 text-orange-400 opacity-0 group-hover:opacity-100" onClick={() => copyToClipboard("npm run reconcile:apply")}><Copy className="h-3 w-3" /></Button>
                        </div>
                      </div>
                      <div className="bg-muted/50 p-4 rounded-xl border border-dashed mt-4">
                        <div className="flex gap-2 text-orange-600 items-start">
                          <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5" />
                          <p className="text-[9px] font-bold leading-relaxed italic">
                            Les modifications via CLI ignorent les Security Rules et sont immédiates. Vérifiez l'audit avant d'appliquer.
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {migrationStats && (
                    <Card className="bg-white rounded-3xl shadow-lg overflow-hidden h-fit border-none animate-in fade-in slide-in-from-left-4 duration-500">
                      <CardHeader className="bg-muted/50 border-b">
                        <CardTitle className="text-sm font-black uppercase tracking-widest">État de l'audit</CardTitle>
                      </CardHeader>
                      <CardContent className="p-6 space-y-4">
                        <div className="flex justify-between items-center pb-2 border-b">
                          <span className="text-[10px] font-black uppercase text-muted-foreground">Noyaux (users/)</span>
                          <span className="text-xl font-black">{migrationStats.usersCount}</span>
                        </div>
                        <div className="flex justify-between items-center p-3 bg-orange-50 rounded-xl border border-orange-100">
                          <span className="text-[10px] font-black uppercase text-orange-700">À RÉCONCILIER</span>
                          <span className="text-2xl font-black text-orange-600">{migrationStats.toMigrate.length}</span>
                        </div>
                      </CardContent>
                    </Card>
                  )}
                </div>

                <Card className="lg:col-span-2 bg-white rounded-3xl shadow-lg border-none overflow-hidden">
                  <CardHeader className="bg-muted/50 border-b">
                    <CardTitle className="text-sm font-black uppercase tracking-widest">Liste des comptes orphelins (Dry Run)</CardTitle>
                  </CardHeader>
                  <CardContent className="p-0">
                    <ScrollArea className="h-[550px]">
                      {migrationStats && migrationStats.toMigrate.length > 0 ? (
                        <div className="divide-y">
                          {migrationStats.toMigrate.map((item, i) => (
                            <div key={i} className="p-6 flex items-center justify-between group hover:bg-muted/30 transition-colors">
                              <div className="space-y-1">
                                <p className="font-black text-sm uppercase">{item.name}</p>
                                <div className="flex items-center gap-3">
                                  <code className="text-[8px] text-muted-foreground bg-muted px-1.5 py-0.5 rounded">{item.uid}</code>
                                  <Badge variant="outline" className="text-[7px] uppercase font-black">{item.source}</Badge>
                                </div>
                              </div>
                              <Badge className="bg-blue-100 text-blue-700 text-[8px] border-none uppercase font-black">Prêt</Badge>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div className="flex flex-col items-center justify-center h-full py-32 opacity-30">
                          <CheckCircle className="h-12 w-12 text-green-500 mb-4" />
                          <p className="font-black uppercase text-xs">Aucun orphelin détecté.</p>
                        </div>
                      )}
                    </ScrollArea>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

                    <TabsContent value="history">
            <div className="mb-6"><AdminMergeHistory /></div>
            <AdminListingArchive
              onModify={(collectionName, id) =>
                setListingEditTarget({
                  collection: collectionName,
                  id,
                })
              }
            />
          </TabsContent>
          
          <TabsContent value="comments">
             <Card className="shadow-lg rounded-3xl bg-white border-none overflow-hidden">
               <CardContent className="p-0">
                 <ScrollArea className="h-[600px]">
                   {(pendingComments || []).length === 0 ? (
                     <div className="text-center py-20">
                        <Info className="mx-auto h-12 w-12 text-muted-foreground mb-4 opacity-20" />
                        <p className="font-black uppercase text-muted-foreground tracking-widest text-xs">Aucun avis en attente de modération.</p>
                     </div>
                   ) : (
                     (pendingComments || []).map((c: any) => (
                       <div key={c.id} className="p-6 border-b last:border-0 flex items-center justify-between group hover:bg-muted/30 transition-colors">
                          <div className="space-y-1 flex-1 min-w-0">
                            <div className="flex items-center gap-3 flex-wrap">
                              <p className="font-black text-base uppercase tracking-tight">{c.userName}</p>
                              <Badge variant="outline" className="text-[8px] font-black uppercase">{c.targetType === 'motorcycle_sheet' ? 'Fiche moto' : 'Concession'}</Badge>
                              <Badge variant="outline" className="text-[8px] font-black uppercase">★ {c.rating}</Badge>
                            </div>
                            <p className="text-[10px] text-muted-foreground font-bold">{c.dealershipName}</p>
                            <p className="text-xs text-foreground/80 mt-2 line-clamp-2">{c.content}</p>
                          </div>
                          <div className="flex items-center gap-2 shrink-0 ml-4">
                             <Button variant="outline" size="sm" className="rounded-full text-[10px] font-black uppercase" onClick={() => handleRejectComment(c)}>Rejeter</Button>
                             <Button size="sm" className="rounded-full text-[10px] font-black uppercase bg-brand hover:bg-brand/90" onClick={() => handleApproveComment(c)}>Valider</Button>
                          </div>
                       </div>
                     ))
                   )}
                 </ScrollArea>
               </CardContent>
             </Card>
          </TabsContent>
          {(process.env.NODE_ENV === 'development' || process.env.NEXT_PUBLIC_MOTARO_V2_ENABLED === 'true') && <TabsContent value="commercial">{process.env.NODE_ENV === 'production' ? <MotaroConnectedMarketing tab="commercial"/> : <AdminCommercial/>}</TabsContent>}
          {(process.env.NODE_ENV === 'development' || process.env.NEXT_PUBLIC_MOTARO_V2_ENABLED === 'true') && <TabsContent value="communication">{process.env.NODE_ENV === 'production' ? <MotaroConnectedMarketing tab="communication"/> : <AdminCommunication/>}</TabsContent>}
          {(process.env.NODE_ENV === 'development' || process.env.NEXT_PUBLIC_MOTARO_V2_ENABLED === 'true') && <TabsContent value="reports">{process.env.NODE_ENV === 'production' ? <MotaroConnectedMarketing tab="reports"/> : <AdminReports/>}</TabsContent>}
          <TabsContent value="prospection">
            <AdminProspection />
          </TabsContent>
          <TabsContent value="stats">
            {process.env.NODE_ENV === 'production' && process.env.NEXT_PUBLIC_MOTARO_V2_ENABLED === 'true' ? <MotaroConnectedMarketing tab="stats"/> : <AdminStats/>}
          </TabsContent>
          <TabsContent value="messages">
            <AdminContactMessages />
          </TabsContent>

          <TabsContent value="images">
            <AdminImageRequests />
          </TabsContent>

          <TabsContent value="users">
            <AdminUsers />
          </TabsContent>
        </Tabs>
      </main>

      <Dialog open={isDetailOpen} onOpenChange={setIsDetailOpen}>
        <DialogContent className="max-w-5xl max-h-[95vh] overflow-y-auto rounded-[2.5rem] p-0 border-none shadow-2xl flex flex-col z-[3000]">
          {editDraft && (
            <>
              <DialogHeader className="bg-brand text-white p-8 shrink-0">
                <div className="flex justify-between items-center">
                  <div className="space-y-1">
                    <div className="flex items-center gap-3">
                        <Badge className="bg-white/20 text-white uppercase text-[8px] tracking-widest border-none">{editDraft.status}</Badge>
                        <DialogTitle className="text-3xl font-black uppercase tracking-tighter">
                            {editDraft.type === 'creator'
                              ? (
                                  editDraft.displayName ||
                                  editDraft.title ||
                                  'Créateur'
                                )
                              : editDraft.businessName}
                        </DialogTitle>
                    </div>
                    <DialogDescription className="text-white/80 font-bold text-xs uppercase tracking-widest">Demande reçue {formatDate(editDraft.createdAt)}</DialogDescription>
                  </div>
                  <Button variant="ghost" className="text-white hover:bg-white/10 rounded-full h-12 w-12 p-0" onClick={() => setIsDetailOpen(false)}><X className="h-6 w-6" /></Button>
                </div>
              </DialogHeader>

              <div className="flex-grow">
                <div className="p-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
                    <div className="lg:col-span-8 space-y-10">
                        <section className="space-y-6">
                            <div className="flex items-center gap-3 border-b pb-2">
                                <Info className="h-4 w-4 text-brand" />
                                <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-muted-foreground">Identité Publique (MAPPING)</h3>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <Label className="text-[9px] uppercase font-black tracking-widest text-muted-foreground ml-1">Nom (mappe vers title)</Label>
                                    <Input
                                        value={
                                          editDraft.type === 'creator'
                                            ? (
                                                editDraft.displayName ||
                                                editDraft.title ||
                                                ''
                                              )
                                            : editDraft.businessName
                                        }
                                        onChange={e => {
                                          if (editDraft.type === 'creator') {
                                            setEditDraft({
                                              ...editDraft,
                                              displayName: e.target.value,
                                              title: e.target.value,
                                              businessName: e.target.value,
                                            });

                                            return;
                                          }

                                          setEditDraft({
                                            ...editDraft,
                                            businessName: e.target.value,
                                          });
                                        }}
                                        className="font-bold rounded-xl h-12 border-2"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label className="text-[9px] uppercase font-black tracking-widest text-muted-foreground ml-1">Section App (Cible Collection)</Label>
                                    {editDraft.type === 'creator' ? (
                                        <Input
                                            value="Créateur"
                                            disabled
                                            className="font-bold h-12 rounded-xl border-2 bg-muted/40"
                                        />
                                    ) : (
                                        <Select
                                            value={editDraft.appSectionRequested}
                                            onValueChange={(v) =>
                                                setEditDraft({
                                                    ...editDraft,
                                                    appSectionRequested: v as any,
                                                })
                                            }
                                        >
                                            <SelectTrigger className="font-bold h-12 rounded-xl border-2">
                                                <SelectValue />
                                            </SelectTrigger>
                                            <SelectContent className="rounded-xl border-2 z-[3200]">
                                                <SelectItem value="shopping">Concessionnaire</SelectItem>
                                                <SelectItem value="service">Atelier / Garage</SelectItem>
                                                <SelectItem value="both">Vente & Service</SelectItem>
                                                <SelectItem value="association">Association</SelectItem>
                                                <SelectItem value="relais">Relais Motard</SelectItem>
                                            </SelectContent>
                                        </Select>
                                    )}
                                </div>
                            </div>
                            <div className="space-y-2">
                                <Label className="text-[9px] uppercase font-black tracking-widest text-muted-foreground ml-1">
                                    Métier / catégorie
                                </Label>

                                {editDraft.type !== 'creator' &&
                                (
                                    editDraft.appSectionRequested === 'association' ||
                                    editDraft.appSectionRequested === 'relais'
                                ) ? (
                                    <Input
                                        value={editDraft.categoryRequested || ''}
                                        onChange={e =>
                                            setEditDraft({
                                                ...editDraft,
                                                categoryRequested: e.target.value,
                                            })
                                        }
                                        className="font-bold rounded-xl h-12 border-2"
                                    />
                                ) : (
                                    <Select
                                        value={resolveProfessionalCategoryValue(editDraft)}
                                        onValueChange={value => {
                                            if (editDraft.type === 'creator') {
                                                setEditDraft({
                                                    ...editDraft,
                                                    creatorType: value,
                                                    category: value,
                                                    activite: value,
                                                });

                                                return;
                                            }

                                            setEditDraft({
                                                ...editDraft,
                                                categoryRequested: value,
                                            });
                                        }}
                                    >
                                        <SelectTrigger className="font-bold h-12 rounded-xl border-2">
                                            <SelectValue placeholder="Sélectionner un métier" />
                                        </SelectTrigger>

                                        <SelectContent className="rounded-xl border-2 z-[3200]">
                                            {PROFESSIONAL_CATEGORIES.map(category => (
                                                <SelectItem
                                                    key={category.slug}
                                                    value={category.mapSearch}
                                                >
                                                    {category.singular}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                )}
                            </div>

                            {editDraft.type === 'creator' && (
                                <div className="space-y-5 rounded-2xl border-2 border-brand/10 bg-brand/[0.03] p-5">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div className="space-y-2 md:col-span-2">
                                            <Label className="text-[9px] uppercase font-black tracking-widest text-muted-foreground ml-1">
                                                Spécialités
                                            </Label>

                                            <Input
                                                value={
                                                    Array.isArray(editDraft.specialties)
                                                        ? editDraft.specialties.join(', ')
                                                        : (
                                                            editDraft.specialite ||
                                                            ''
                                                        )
                                                }
                                                onChange={e => {
                                                    const value =
                                                        e.target.value;

                                                    setEditDraft({
                                                        ...editDraft,
                                                        specialties:
                                                            value
                                                                .split(',')
                                                                .map(item => item.trim())
                                                                .filter(Boolean),
                                                        specialite:
                                                            value,
                                                    });
                                                }}
                                                className="font-bold rounded-xl h-12 border-2"
                                            />
                                        </div>

                                        <div className="space-y-2">
                                            <Label className="text-[9px] uppercase font-black tracking-widest text-muted-foreground ml-1">
                                                Ville de base
                                            </Label>

                                            <Input
                                                value={
                                                    editDraft.city ||
                                                    editDraft.ville ||
                                                    ''
                                                }
                                                onChange={e =>
                                                    setEditDraft({
                                                        ...editDraft,
                                                        city: e.target.value,
                                                        ville: e.target.value,
                                                        publicLocationLabel: e.target.value,
                                                    })
                                                }
                                                className="font-bold rounded-xl h-12 border-2"
                                            />
                                        </div>

                                        <div className="space-y-2">
                                            <Label className="text-[9px] uppercase font-black tracking-widest text-muted-foreground ml-1">
                                                Département
                                            </Label>

                                            <Input
                                                value={editDraft.departement || ''}
                                                onChange={e =>
                                                    setEditDraft({
                                                        ...editDraft,
                                                        departement: e.target.value,
                                                    })
                                                }
                                                className="font-bold rounded-xl h-12 border-2"
                                            />
                                        </div>

                                        <div className="space-y-2 md:col-span-2">
                                            <Label className="text-[9px] uppercase font-black tracking-widest text-muted-foreground ml-1">
                                                Zone d'intervention
                                            </Label>

                                            <Input
                                                value={editDraft.serviceArea || ''}
                                                onChange={e =>
                                                    setEditDraft({
                                                        ...editDraft,
                                                        serviceArea: e.target.value,
                                                    })
                                                }
                                                className="font-bold rounded-xl h-12 border-2"
                                            />
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <div className="flex items-center justify-between gap-3">
                                            <Label className="text-[9px] uppercase font-black tracking-widest text-muted-foreground ml-1">
                                                Localisation publique
                                            </Label>

                                            <Badge
                                                variant="outline"
                                                className="text-[8px] font-black uppercase"
                                            >
                                                {editDraft.hasPublicLocation
                                                    ? 'Adresse publique'
                                                    : 'Ville uniquement'}
                                            </Badge>
                                        </div>

                                        {editDraft.hasPublicLocation ? (
                                            <Textarea
                                                value={
                                                    editDraft.publicAddress ||
                                                    editDraft.address ||
                                                    ''
                                                }
                                                onChange={e =>
                                                    setEditDraft({
                                                        ...editDraft,
                                                        publicAddress: e.target.value,
                                                        address: e.target.value,
                                                    })
                                                }
                                                className="font-bold rounded-xl min-h-[80px] border-2"
                                            />
                                        ) : (
                                            <div className="rounded-xl bg-muted/40 px-4 py-3 text-xs font-bold text-muted-foreground">
                                                Aucune adresse publique : seule la ville de base sera affichée.
                                            </div>
                                        )}
                                    </div>

                                    <div className="space-y-2">
                                        <Label className="text-[9px] uppercase font-black tracking-widest text-muted-foreground ml-1">
                                            Présentation
                                        </Label>

                                        <Textarea
                                            value={
                                                editDraft.info ||
                                                editDraft.description ||
                                                ''
                                            }
                                            onChange={e =>
                                                setEditDraft({
                                                    ...editDraft,
                                                    info: e.target.value,
                                                    description: e.target.value,
                                                })
                                            }
                                            className="font-bold rounded-xl min-h-[120px] border-2"
                                        />
                                    </div>
                                </div>
                            )}

                            {editDraft.type !== 'creator' && (
                                <div className="space-y-2">
                                    <Label className="text-[9px] uppercase font-black tracking-widest text-muted-foreground ml-1">Adresse (mappe vers address)</Label>
                                    <Textarea value={editDraft.addressRaw} onChange={e => setEditDraft({...editDraft, addressRaw: e.target.value})} className="font-bold rounded-xl min-h-[80px] border-2" />
                                    {editDraft.needsGeocoding && <p className="text-[8px] text-orange-500 font-black uppercase tracking-widest ml-1 animate-pulse">⚠️ Géocodage requis ou à vérifier.</p>}
                                </div>
                            )}

                            {editDraft.type !== 'creator' && (
                                <div className="space-y-2">
                                    <Label className="text-[9px] uppercase font-black tracking-widest text-muted-foreground ml-1">Présentation rédigée par le professionnel</Label>
                                    <Textarea
                                        value={editDraft.info || editDraft.description || ''}
                                        onChange={e => setEditDraft({ ...editDraft, info: e.target.value, description: e.target.value })}
                                        className="font-bold rounded-xl min-h-[120px] border-2"
                                        placeholder="Texte de présentation de la fiche"
                                    />
                                </div>
                            )}
                        </section>

                        <section className="space-y-6">
                            <div className="flex items-center gap-3 border-b pb-2">
                                <Globe className="h-4 w-4 text-brand" />
                                <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-muted-foreground">Contacts & Réseaux</h3>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                <div className="space-y-2">
                                    <Label className="text-[9px] uppercase font-black ml-1">Téléphone</Label>
                                    <Input
                                        value={
                                            editDraft.type === 'creator'
                                                ? (
                                                    editDraft.phoneNumber ||
                                                    editDraft.phone ||
                                                    ''
                                                )
                                                : (
                                                    editDraft.phone ||
                                                    ''
                                                )
                                        }
                                        onChange={e => {
                                            if (editDraft.type === 'creator') {
                                                setEditDraft({
                                                    ...editDraft,
                                                    phoneNumber: e.target.value,
                                                    phone: e.target.value,
                                                });

                                                return;
                                            }

                                            setEditDraft({
                                                ...editDraft,
                                                phone: e.target.value,
                                            });
                                        }}
                                        className="font-bold border-2 rounded-xl"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label className="text-[9px] uppercase font-black ml-1">Site Web</Label>
                                    <Input value={editDraft.website} onChange={e => setEditDraft({...editDraft, website: e.target.value})} className="font-bold border-2 rounded-xl" />
                                </div>
                                <div className="space-y-2">
                                    <Label className="text-[9px] uppercase font-black ml-1">E-mail</Label>
                                    <Input value={editDraft.email} onChange={e => setEditDraft({...editDraft, email: e.target.value})} className="font-bold border-2 rounded-xl" />
                                </div>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label className="text-[9px] uppercase font-black ml-1">Instagram</Label>
                                    <Input
                                        value={
                                            editDraft.instagramUrl ||
                                            editDraft.instagram ||
                                            ''
                                        }
                                        onChange={e =>
                                            setEditDraft({
                                                ...editDraft,
                                                instagram: e.target.value,
                                                instagramUrl: e.target.value,
                                            })
                                        }
                                        placeholder="https://instagram.com/..."
                                        className="font-bold border-2 rounded-xl"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label className="text-[9px] uppercase font-black ml-1">Facebook</Label>
                                    <Input
                                        value={
                                            editDraft.facebookUrl ||
                                            editDraft.facebook ||
                                            ''
                                        }
                                        onChange={e =>
                                            setEditDraft({
                                                ...editDraft,
                                                facebook: e.target.value,
                                                facebookUrl: e.target.value,
                                            })
                                        }
                                        placeholder="https://facebook.com/..."
                                        className="font-bold border-2 rounded-xl"
                                    />
                                </div>
                            </div>
                        </section>

                        <section className="space-y-6">
                            <div className="flex items-center gap-3 border-b pb-2">
                                <Globe className="h-4 w-4 text-brand" />
                                <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-muted-foreground">Médias & Liens</h3>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label className="text-[9px] uppercase font-black ml-1">Photo URL</Label>
                                    <Input
                                        value={
                                            editDraft.photoUrl ||
                                            editDraft.imageUrl ||
                                            editDraft.imgUrl ||
                                            ''
                                        }
                                        onChange={e =>
                                            setEditDraft({
                                                ...editDraft,
                                                photoUrl: e.target.value,
                                                imageUrl: e.target.value,
                                                imgUrl: e.target.value,
                                            })
                                        }
                                        placeholder="https://..."
                                        className="font-bold border-2 rounded-xl"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label className="text-[9px] uppercase font-black ml-1">Google Maps URL</Label>
                                    <Input value={editDraft.googleMapsUrl || ''} onChange={e => setEditDraft({...editDraft, googleMapsUrl: e.target.value})} placeholder="https://maps.google.com/..." className="font-bold border-2 rounded-xl" />
                                    {editDraft.googleMapsUrl && <a href={editDraft.googleMapsUrl} target="_blank" rel="noreferrer" className="text-[9px] text-brand font-black underline ml-1">Ouvrir dans Google Maps →</a>}
                                </div>
                            </div>
                            {editDraft.horaires && Object.keys(editDraft.horaires).length > 0 && (
                                <div className="space-y-2">
                                    <Label className="text-[9px] uppercase font-black ml-1">Horaires déclarés</Label>
                                    <div className="grid grid-cols-2 gap-2">
                                        {Object.entries(editDraft.horaires).map(([jour, h]) => (
                                            <div key={jour} className="flex items-center gap-2 bg-muted/30 px-3 py-2 rounded-lg">
                                                <span className="text-[9px] font-black uppercase w-20 text-muted-foreground capitalize">{jour}</span>
                                                <span className="text-[10px] font-bold">{h || 'Fermé'}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </section>

                        <section className="space-y-6">
                            <div className="flex items-center gap-3 border-b pb-2">
                                <History className="h-4 w-4 text-brand" />
                                <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-muted-foreground">Notes Internes & Audit</h3>
                            </div>
                            <Textarea 
                                placeholder="Ajouter une note de modération..." 
                                value={editDraft.notesAdmin} 
                                onChange={e => setEditDraft({...editDraft, notesAdmin: e.target.value})} 
                                className="font-bold rounded-xl min-h-[100px] bg-muted/20 border-2" 
                            />
                            {editDraft.publishedAt && (
                                <div className="bg-green-50 p-4 rounded-xl border border-green-200">
                                    <p className="text-[10px] font-black text-green-700 uppercase tracking-widest">PUBLIÉ LE {formatDate(editDraft.publishedAt)}</p>
                                    <p className="text-[8px] font-bold text-green-600 mt-1">DOC ID: {editDraft.publishedDocId} | COLL: {editDraft.publishedCollection}</p>
                                </div>
                            )}
                        </section>
                    </div>

                    <div className="lg:col-span-4 space-y-8">
                        <Card className="bg-muted/30 border-2 border-dashed rounded-3xl overflow-hidden shadow-sm">
                            <CardHeader className="bg-white/50 border-b py-4 px-6">
                                <h3 className="text-[10px] font-black uppercase tracking-widest flex items-center gap-2 text-foreground"><Search className="h-4 w-4 text-brand" /> Détection Doublons</h3>
                            </CardHeader>
                            <CardContent className="p-4 space-y-4">
                                {duplicates.length > 0 ? (
                                    duplicates.map(d => {
                                        const isLinked = editDraft.publishTargetId === d.id && (!editDraft.publishTargetCollection || editDraft.publishTargetCollection === d.col);
                                        const isVeryLikely = d.matchConfidence === 'very_likely';
                                        const confidence = isVeryLikely ? 'Très probable' : d.matchConfidence === 'possible' ? 'À vérifier' : 'Probable';

                                        return (
                                          <div key={`${d.col}/${d.id}`} className="bg-white p-3 rounded-xl border-2 flex flex-col gap-2 shadow-sm">
                                              <div className="flex justify-between items-start gap-2">
                                                  <div className="min-w-0">
                                                      <p className="font-black text-[10px] uppercase truncate text-foreground">{d.title || d.id}</p>
                                                      {!!d.address && <p className="text-[8px] text-muted-foreground line-clamp-2 font-bold mt-1">{d.address}</p>}
                                                      {!!d.phoneNumber && <p className="text-[8px] text-muted-foreground truncate font-bold mt-1">{d.phoneNumber}</p>}
                                                  </div>
                                                  <div className="flex flex-col items-end gap-1 shrink-0">
                                                    <Badge className="bg-orange-100 text-orange-700 text-[7px] uppercase border-none font-black">{d.col}</Badge>
                                                    <span className={cn('text-[7px] font-black uppercase', isVeryLikely ? 'text-red-600' : 'text-amber-600')}>{confidence}</span>
                                                  </div>
                                              </div>
                                              {Array.isArray(d.matchReasons) && d.matchReasons.length > 0 && (
                                                <div className="flex flex-wrap gap-1">
                                                  {d.matchReasons.map((reason: string) => (
                                                    <span key={reason} className="rounded-full bg-orange-50 px-2 py-1 text-[7px] font-black uppercase text-orange-700 border border-orange-100">
                                                      {reason}
                                                    </span>
                                                  ))}
                                                </div>
                                              )}
                                              <Button
                                                variant="secondary"
                                                size="sm"
                                                className={cn("h-8 text-[8px] font-black uppercase rounded-lg border", isLinked ? "bg-brand text-white border-brand" : "bg-muted text-muted-foreground")}
                                                onClick={() => handleLinkToDuplicate(d)}
                                                disabled={mergeBusy}
                                              >
                                                {mergeBusy ? 'Chargement...' : isLinked ? 'Comparer avant transfert' : 'Comparer les deux fiches'}
                                              </Button>
                                          </div>
                                        );
                                    })
                                ) : (
                                    <div className="text-center py-6">
                                        <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground opacity-50 italic">Aucun doublon trouvé</p>
                                    </div>
                                )}
                            </CardContent>
                        </Card>

                        <section className="space-y-4">
                            <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground px-1">Actions de Modération</h3>
                            <div className="grid grid-cols-2 gap-2">
                                <Button variant="outline" className={cn("rounded-xl text-[9px] font-black uppercase h-12 border-2", editDraft.status === 'in_review' && "bg-blue-50 border-blue-400 text-blue-600")} onClick={() => handleUpdateStatus('in_review')} disabled={editDraft.status === 'in_review'}>🔘 {editDraft.status === 'in_review' ? 'En cours' : 'Examiner'}</Button>
                                <Button variant="outline" className="rounded-xl text-[9px] font-black uppercase h-12 text-destructive hover:bg-destructive/10 border-2" onClick={() => handleUpdateStatus('rejected')} disabled={editDraft.status === 'rejected'}>❌ {editDraft.status === 'rejected' ? 'Rejeté' : 'Rejeter'}</Button>
                            </div>
                            <Button variant="secondary" className="w-full rounded-xl text-[9px] font-black uppercase h-12 border-2" onClick={handleSaveDraft}>
                                <Save className="mr-2 h-4 w-4" /> Enregistrer sans publier
                            </Button>
                            <div className="pt-4">
                                <Button className="w-full bg-indigo-600 hover:bg-indigo-700 text-white rounded-full text-xs font-black uppercase tracking-widest h-16 shadow-xl transition-all hover:scale-105 active:scale-95" onClick={handlePublish} disabled={isPublishing || editDraft.status === 'published'}>
                                    {isPublishing ? <Loader2 className="mr-2 h-5 w-5 animate-spin" /> : <Zap className="mr-2 h-5 w-5 fill-white" />}
                                    {editDraft.publishTargetId ? "Mettre à jour la fiche liée" : "Valider & Publier la fiche"}
                                </Button>
                                {editDraft.status === 'published' && (
                                    <p className="text-center text-green-600 text-[10px] font-black uppercase tracking-[0.3em] mt-4 flex items-center justify-center gap-2">
                                        <CheckCircle className="h-3 w-3" /> Fiche publiée
                                    </p>
                                )}
                            </div>
                        </section>

                        <div className="pt-10">
                            <Button variant="ghost" className="w-full text-muted-foreground hover:text-destructive text-[10px] font-black uppercase tracking-widest flex items-center justify-center gap-2 transition-colors h-12 rounded-xl" onClick={handleDelete}>
                                <Trash2 className="h-4 w-4" /> Supprimer la soumission
                            </Button>
                        </div>
                    </div>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>

      <Dialog open={Boolean(mergePreview)} onOpenChange={open => {if (!open && !mergeBusy) setMergePreview(null);}}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto z-[3200]">
          <DialogHeader>
            <DialogTitle>Comparer et réunir les informations</DialogTitle>
            <DialogDescription>
              Le transfert vers une fiche existante ne supprime rien. Le retrait de l'ancienne fiche est facultatif et réservé à la création d'une nouvelle fiche.
            </DialogDescription>
          </DialogHeader>
          {mergePreview && editDraft && (
            <div className="space-y-5">
              <div className="rounded-xl border p-3 space-y-2">
                <Label>Dans quelle fiche conserver les informations ?</Label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <Button type="button" variant={mergeDestination==='existing'?'default':'outline'} onClick={()=>{
                    setMergeDestination('existing');
                    setRemoveOldAfterMerge(false);
                    setMergeChoices({title:'existing',description:'existing',website:'existing',email:'existing',
                      phoneNumber:'existing',instagramUrl:'existing',facebookUrl:'existing',googleMapsUrl:'existing'});
                  }}>
                    Fiche existante : {mergePreview.candidate.title || mergePreview.candidate.id}
                  </Button>
                  <Button type="button" variant={mergeDestination==='new'?'default':'outline'} onClick={()=>{
                    setMergeDestination('new');
                    setMergeChoices({title:'submission',description:'submission',website:'submission',email:'submission',
                      phoneNumber:'submission',instagramUrl:'submission',facebookUrl:'submission',googleMapsUrl:'submission'});
                  }}>
                    Nouvelle fiche : {editDraft.displayName || editDraft.businessName || editDraft.title}
                  </Button>
                </div>
                <p className="text-xs text-muted-foreground">
                  {mergeDestination==='existing'
                    ? 'Les champs sélectionnés enrichiront la fiche existante. La demande sera classée publiée.'
                    : 'Les champs sélectionnés prérempliront la nouvelle demande. Tu pourras les vérifier avant de publier.'}
                </p>
              </div>
              {mergeDestination==='new' && (
                <label className="flex items-start gap-3 rounded-xl border border-orange-200 bg-orange-50 p-4 text-sm">
                  <input type="checkbox" checked={removeOldAfterMerge} onChange={event=>setRemoveOldAfterMerge(event.target.checked)} className="mt-1" />
                  <span><strong>Supprimer l'ancienne fiche après publication</strong><br />
                    <span className="text-xs">La suppression sera demandée uniquement si la nouvelle fiche est publiée. En cas d'échec, l'ancienne fiche restera en attente de traitement dans l'historique.</span>
                  </span>
                </label>
              )}
              <div className="space-y-3">
                {MERGE_FIELDS.map(({key,label})=>{
                  const existingValue=mergeValue(mergePreview.existing,key,false);
                  const newValue=mergeValue(editDraft,key,true);
                  return (
                    <div key={key} className="rounded-xl border p-3 space-y-2">
                      <p className="text-xs font-black uppercase">{label}</p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                        <div className="rounded-lg bg-muted/40 p-2 break-words"><strong>Existante :</strong> {existingValue || 'Non renseigné'}</div>
                        <div className="rounded-lg bg-muted/40 p-2 break-words"><strong>Nouvelle :</strong> {newValue || 'Non renseigné'}</div>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        <Button type="button" size="sm" variant={mergeChoices[key]==='existing'?'default':'outline'} onClick={()=>setMergeChoices(old=>({...old,[key]:'existing'}))}>Garder l'existante</Button>
                        <Button type="button" size="sm" variant={mergeChoices[key]==='submission'?'default':'outline'} onClick={()=>setMergeChoices(old=>({...old,[key]:'submission'}))}>Prendre la nouvelle</Button>
                        {key==='description' && <Button type="button" size="sm" variant={mergeChoices[key]==='both'?'default':'outline'} onClick={()=>setMergeChoices(old=>({...old,[key]:'both'}))}>Cumuler les deux textes</Button>}
                      </div>
                    </div>
                  );
                })}
              </div>
              <div className="rounded-xl bg-amber-50 border border-amber-200 p-3 text-xs text-amber-900">
                Le retrait de l'ancienne fiche nécessite une confirmation et un nettoyage sécurisé.
                {mergeDestination==='existing' && ' Une copie des valeurs avant transfert sera conservée dans la soumission.'}
              </div>
              <div className="flex flex-wrap gap-2 justify-end">
                <Button variant="outline" disabled={mergeBusy} onClick={()=>setMergePreview(null)}>Annuler</Button>
                <Button disabled={mergeBusy || (mergeDestination==='existing' && !MERGE_FIELDS.some(({key})=>mergeChoices[key]!=='existing'))}
                  onClick={handleApplyMerge}>
                  {mergeBusy ? 'Vérification...' : mergeDestination==='existing'?'Confirmer le transfert vers la fiche existante':'Préremplir la nouvelle fiche'}
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
