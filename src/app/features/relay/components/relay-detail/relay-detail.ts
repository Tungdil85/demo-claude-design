import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';

import { RelayStatus } from '../../enums/relay-status.enum';
import { RecentParcel, RelayPoint } from '../../models/relay-point.model';
import { CapacityBar } from '../capacity-bar/capacity-bar';
import { Sparkline } from '../sparkline/sparkline';
import { StatusPill } from '../status-pill/status-pill';

@Component({
  selector: 'app-relay-detail',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CapacityBar, Sparkline, StatusPill],
  templateUrl: './relay-detail.html',
  styleUrl: './relay-detail.scss',
})
export class RelayDetail {
  readonly relay = input<RelayPoint | null>(null);
  readonly parcels = input<readonly RecentParcel[]>([]);
  readonly close = output<void>();

  protected readonly closedStatus = RelayStatus.Closed;

  protected readonly pct = computed(() => {
    const r = this.relay();
    if (!r || r.max <= 0) return 0;
    return Math.round((r.capacity / r.max) * 100);
  });
}
