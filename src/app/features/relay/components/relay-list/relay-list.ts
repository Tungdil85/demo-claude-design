import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';

import { RelayPoint } from '../../models/relay-point.model';
import { StatusPill } from '../status-pill/status-pill';

@Component({
  selector: 'app-relay-list',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [StatusPill],
  template: `
    <div class="relay-list">
      <div class="rl-header">
        <span>Nom & adresse</span>
        <span>Statut</span>
        <span>Capacité</span>
      </div>
      <div class="rl-scroll">
        @if (relays().length === 0) {
          <div class="rl-empty">
            <div class="rl-empty-title">Aucun relais ne correspond</div>
            <div class="rl-empty-text">Modifiez vos filtres ou élargissez la recherche.</div>
          </div>
        }
        @for (r of rows(); track r.relay.id) {
          <div
            class="rl-row"
            [class.selected]="r.isSelected"
            [class.hovered]="r.isHovered"
            (click)="select.emit(r.relay)"
            (mouseenter)="hover.emit(r.relay.id)"
            (mouseleave)="hover.emit(null)"
          >
            <div class="rl-main">
              <div class="rl-name">{{ r.relay.name }}</div>
              <div class="rl-addr">{{ r.relay.address }} · {{ r.relay.postal }} {{ r.relay.city }}</div>
              <div class="rl-id">{{ r.relay.id }} · {{ r.relay.type }}</div>
            </div>
            <div class="rl-status">
              <app-status-pill [status]="r.relay.status" />
            </div>
            <div class="rl-cap">
              <div class="rl-cap-num">
                {{ r.relay.capacity }}<span>/{{ r.relay.max }}</span>
              </div>
              <div class="rl-cap-bar">
                <div class="rl-cap-fill" [style.width.%]="r.pct" [style.background]="r.color"></div>
              </div>
              <div class="rl-cap-pct">{{ r.pct }}%</div>
            </div>
          </div>
        }
      </div>
    </div>
  `,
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
