import { ParcelSize } from '../enums/parcel-size.enum';
import { RelayStatus } from '../enums/relay-status.enum';

export interface RelayPoint {
  id: string;
  name: string;
  address: string;
  city: string;
  postal: string;
  status: RelayStatus;
  capacity: number;
  max: number;
  hours: string;
  phone: string;
  manager: string;
  lastActivity: string;
  weeklyVolume: number;
  // Map coordinates as percentages on the simplified France SVG (0-100).
  x: number;
  y: number;
  type: string;
  openedSince: string;
  rating: number;
  weeklyTrend: number[];
}

export interface RecentParcel {
  id: string;
  recipient: string;
  status: 'À retirer' | 'Retiré';
  arrived: string;
  size: ParcelSize;
}
