import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

import { RelayStatus } from '../../enums/relay-status.enum';
import { RelayPoint } from '../../models/relay-point.model';

interface KpiCard {
  label: string;
  value: string | number;
  sub: string;
  color: string;
  trend: string;
}

@Component({
  selector: 'app-kpi-cards',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="kpi-row">
      @for (c of cards(); track c.label) {
        <div class="kpi-card">
          <div class="kpi-bar" [style.background]="c.color"></div>
          <div class="kpi-body">
            <div class="kpi-label">{{ c.label }}</div>
            <div class="kpi-value">{{ c.value }}</div>
            <div class="kpi-sub">
              <span>{{ c.sub }}</span>
              <span class="kpi-trend">{{ c.trend }}</span>
            </div>
          </div>
        </div>
      }
    </div>
  `,
  styleUrl: './kpi-cards.scss',
})
export class KpiCards {
  readonly relays = input.required<readonly RelayPoint[]>();

  protected readonly cards = computed<KpiCard[]>(() => {
    const list = this.relays();
    const total = list.length;
    const open = list.filter((r) => r.status === RelayStatus.Open).length;
    const full = list.filter((r) => r.status === RelayStatus.Full).length;
    const closed = list.filter((r) => r.status === RelayStatus.Closed).length;
    const totalCapacity = list.reduce((s, r) => s + r.capacity, 0);
    const totalMax = list.reduce((s, r) => s + r.max, 0);
    const avgFill = totalMax > 0 ? Math.round((totalCapacity / totalMax) * 100) : 0;

    return [
      { label: 'Total relais', value: total, sub: 'réseau actif', color: '#450c69', trend: '+2 ce mois' },
      { label: 'Ouverts', value: open, sub: `sur ${total}`, color: '#003E3D', trend: total > 0 ? `${Math.round((open / total) * 100)}%` : '0%' },
      { label: 'Saturés', value: full, sub: '≥ 95% capacité', color: '#ff9602', trend: 'à surveiller' },
      { label: 'Fermés', value: closed, sub: 'indisponibles', color: '#810038', trend: closed > 0 ? 'intervention' : 'tout OK' },
      { label: 'Taux remplissage', value: `${avgFill}%`, sub: `${totalCapacity} / ${totalMax} colis`, color: '#AB79FF', trend: 'moyenne réseau' },
    ];
  });
}
