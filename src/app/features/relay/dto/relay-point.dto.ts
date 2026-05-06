// Backend contract — internal to the feature, never exposed via the façade.

export interface RelayPointDto {
  id: string;
  name: string;
  address: string;
  city: string;
  postal: string;
  status: 'open' | 'full' | 'closed';
  capacity: number;
  max: number;
  hours: string;
  phone: string;
  manager: string;
  lastActivity: string;
  weeklyVolume: number;
  x: number;
  y: number;
  type: string;
  openedSince: string;
  rating: number;
  weeklyTrend: number[];
}

export interface RecentParcelDto {
  id: string;
  recipient: string;
  status: 'À retirer' | 'Retiré';
  arrived: string;
  size: 'petit' | 'moyen' | 'gros';
}
