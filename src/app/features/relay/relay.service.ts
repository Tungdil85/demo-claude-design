import { Injectable, inject } from '@angular/core';
import { Observable, map } from 'rxjs';

import { RelayGateway } from './relay.gateway';
import { toRecentParcel, toRelayPoint } from './relay.mapper';
import { RecentParcel, RelayPoint } from './models/relay-point.model';

@Injectable({ providedIn: 'root' })
export class RelayService {
  private readonly gateway = inject(RelayGateway);

  list(): Observable<RelayPoint[]> {
    return this.gateway.list().pipe(map((dtos) => dtos.map(toRelayPoint)));
  }

  recentParcels(relayId: string): Observable<RecentParcel[]> {
    return this.gateway.recentParcels(relayId).pipe(map((dtos) => dtos.map(toRecentParcel)));
  }
}
