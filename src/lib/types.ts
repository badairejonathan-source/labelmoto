
export interface MapPoint {
  departement?: string;
  country?: string;
  id: string;
  sourceCollection?: 'concessions' | 'associations' | 'relais' | 'creators';
  latitude: number;
  longitude: number;
  category: string;
  appSection: 'shopping' | 'service' | 'both' | 'association' | 'relais' | 'creator';
  title: string;
  slug?: string;
  geohash?: string;
  locationMode?: 'physical' | 'city';
  imgUrl?: string;
  rating?: string | number;
  brands?: string[];
}

export function mapPointKey(point: MapPoint): string {
  const collection = point.sourceCollection || (
    point.appSection === 'association' ? 'associations' :
    point.appSection === 'relais' ? 'relais' :
    point.appSection === 'creator' ? 'creators' : 'concessions'
  );
  return `${collection}/${point.id}`;
}

export function mapPointMatchesSelection(point: MapPoint, selection: string | null): boolean {
  return Boolean(selection && (mapPointKey(point) === selection || point.id === selection));
}

export interface Dealership {
  id: string;
  slug?: string;
  placeUrl?: string;
  plusCode?: string;
  title: string;
  address: string;
  addresss?: string; // Compatibilité triple 's'
  website: string;
  description?: string;
  departement?: string;
  city?: string;
  locationMode?: 'physical' | 'city';
  phoneNumber: string;
  pnoneNumber?: string;
  email: string;
  imgUrl: string;
  img_url?: string;
  image_url?: string;
  imageUrl?: string;
  geohash?: string;
  mardi: string;
  mercredi: string;
  jeudi: string;
  vendredi: string;
  samedi: string;
  dimanche: string;
  lundi: string;
  latitude?: number;
  longitude?: number;
  position?: [number, number];
  rating?: string;
  ratingNumber?: number;
  reviewCount?: number;
  category?: string;
  appSection?: 'shopping' | 'service' | 'both' | 'association' | 'relais' | 'creator';
  brands?: string[];
  isClaimed?: boolean;
  country?: string;
  timestamp?: any;
  publishedAt?: any;
  submissionId?: string;
  currentStatus?: string;
  info?: string;
  emails?: string[];
  facebookUrl?: string;
  instagramUrl?: string;
  allPhoneNumbers?: string[];
  associationType?: string;
  activities?: string[];
  targetAudience?: string[];
  sourceUrl?: string;
  verificationStatus?: string;
  [key: string]: any;
}
