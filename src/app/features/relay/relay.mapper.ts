import { ParcelSize } from './enums/parcel-size.enum';
import { RelayStatus } from './enums/relay-status.enum';
import { RecentParcelDto, RelayPointDto } from './dto/relay-point.dto';
import { RecentParcel, RelayPoint } from './models/relay-point.model';

export function toRelayPoint(dto: RelayPointDto): RelayPoint {
  return { ...dto, status: dto.status as RelayStatus };
}

export function toRecentParcel(dto: RecentParcelDto): RecentParcel {
  return { ...dto, size: dto.size as ParcelSize };
}
