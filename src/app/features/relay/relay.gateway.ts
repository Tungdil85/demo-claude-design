import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

import { RecentParcelDto, RelayPointDto } from './dto/relay-point.dto';
import { RECENT_PARCELS_MOCK, RELAY_POINTS_MOCK } from './dto/relay-mock-data';

// Single source for relay HTTP. Swap `of(...)` for `httpClient.get<...>(url)`
// when the backend lands; the rest of the feature won't change.
@Injectable({ providedIn: 'root' })
export class RelayGateway {
  list(): Observable<RelayPointDto[]> {
    return of(RELAY_POINTS_MOCK);
  }

  recentParcels(relayId: string): Observable<RecentParcelDto[]> {
    return of(RECENT_PARCELS_MOCK[relayId] ?? []);
  }
}
