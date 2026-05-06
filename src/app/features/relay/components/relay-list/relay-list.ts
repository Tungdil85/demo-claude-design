import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';

import { RelayPoint } from '../../models/relay-point.model';
import { StatusPill } from '../status-pill/status-pill';

@Component({
  selector: 'app-relay-list',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [StatusPill],
  templateUrl: './relay-list.html',
  styleUrl: './relay-list.scss',
})
export class RelayList {
  readonly relays = input.required<readonly RelayPoint[]>();
  readonly selectedId = input<string | null>(null);
  readonly hoveredId = input<string | null>(null);

  readonly select = output<RelayPoint>();
  readonly hover = output<string | null>();

  protected readonly rows = computed(() => {
    const selectedId = this.selectedId();
    const hoveredId = this.hoveredId();
    return this.relays().map((relay) => {
      const pct = relay.max > 0 ? Math.round((relay.capacity / relay.max) * 100) : 0;
      const color = pct >= 95 ? '#810038' : pct >= 80 ? '#ff9602' : '#003E3D';
      return {
        relay,
        pct,
        color,
        isSelected: selectedId === relay.id,
        isHovered: hoveredId === relay.id,
      };
    });
  });
}
