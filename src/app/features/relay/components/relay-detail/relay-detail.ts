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
  template: `
    @let r = relay();
    @if (r) {
      <aside class="detail-panel">
        <div class="dp-header">
          <div class="dp-photo">
            <div class="dp-photo-inner">
              <div class="dp-photo-letter">{{ r.name.charAt(0) }}</div>
              <div class="dp-photo-tag">{{ r.type }}</div>
            </div>
          </div>
          <button type="button" class="dp-close" (click)="close.emit()" aria-label="Fermer">×</button>
        </div>

        <div class="dp-body">
          <div class="dp-id-row">
            <span class="dp-id">{{ r.id }}</span>
            <app-status-pill [status]="r.status" />
          </div>
          <h2 class="dp-name">{{ r.name }}</h2>
          <div class="dp-address">
            {{ r.address }}<br />
            <span class="dp-postal">{{ r.postal }} {{ r.city }}</span>
          </div>

          <div class="dp-section">
            <div class="dp-section-title">
              <span>Capacité</span>
              <span class="dp-pct">{{ r.capacity }} / {{ r.max }} colis</span>
            </div>
            <app-capacity-bar [value]="r.capacity" [max]="r.max" />
            <div class="dp-cap-meta">
              <span>{{ pct() }}% rempli</span>
              <span class="dp-cap-warn">Seuil saturation : 80%</span>
            </div>
          </div>

          <div class="dp-grid">
            <div class="dp-cell">
              <div class="dp-cell-label">Horaires</div>
              <div class="dp-cell-value">{{ r.hours }}</div>
            </div>
            <div class="dp-cell">
              <div class="dp-cell-label">Téléphone</div>
              <div class="dp-cell-value">{{ r.phone }}</div>
            </div>
            <div class="dp-cell">
              <div class="dp-cell-label">Responsable</div>
              <div class="dp-cell-value">{{ r.manager }}</div>
            </div>
            <div class="dp-cell">
              <div class="dp-cell-label">Note</div>
              <div class="dp-cell-value">★ {{ r.rating }} / 5</div>
            </div>
            <div class="dp-cell">
              <div class="dp-cell-label">Dernière activité</div>
              <div class="dp-cell-value">{{ r.lastActivity }}</div>
            </div>
            <div class="dp-cell">
              <div class="dp-cell-label">Ouvert depuis</div>
              <div class="dp-cell-value">{{ r.openedSince }}</div>
            </div>
          </div>

          <div class="dp-section">
            <div class="dp-section-title">
              <span>Activité 7 derniers jours</span>
              <span class="dp-pct">{{ r.weeklyVolume }} colis</span>
            </div>
            <app-sparkline [data]="r.weeklyTrend" color="#AB79FF" />
          </div>

          <div class="dp-section">
            <div class="dp-section-title">
              <span>Colis récents</span>
              <button type="button" class="dp-link">Voir tous →</button>
            </div>
            @if (parcels().length === 0) {
              <div class="dp-empty-row">Aucun colis récent à afficher</div>
            } @else {
              <ul class="parcel-list">
                @for (p of parcels(); track p.id) {
                  <li class="parcel-row">
                    <div class="parcel-icon" [class.petit]="p.size === 'petit'" [class.gros]="p.size === 'gros'" [class.moyen]="p.size === 'moyen'"></div>
                    <div class="parcel-info">
                      <div class="parcel-id">{{ p.id }}</div>
                      <div class="parcel-meta">{{ p.recipient }} · {{ p.arrived }}</div>
                    </div>
                    <div class="parcel-status" [class.done]="p.status === 'Retiré'" [class.pending]="p.status !== 'Retiré'">
                      {{ p.status }}
                    </div>
                  </li>
                }
              </ul>
            }
          </div>

          <div class="dp-actions">
            <button type="button" class="btn btn-primary">
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6">
                <path d="M3 5 L3 13 L13 13 L13 5"></path>
                <path d="M1 5 L8 1 L15 5"></path>
                <path d="M6 13 L6 8 L10 8 L10 13"></path>
              </svg>
              Contacter
            </button>
            <button type="button" class="btn btn-contrast">
              {{ r.status === closedStatus ? 'Rouvrir' : 'Fermer temporairement' }}
            </button>
            <button type="button" class="btn btn-secondary">Modifier la fiche</button>
          </div>
        </div>
      </aside>
    } @else {
      <aside class="detail-panel empty">
        <div class="empty-state">
          <div class="empty-icon">
            <svg viewBox="0 0 48 48" width="48" height="48" fill="none" stroke="#AB79FF" stroke-width="1.4">
              <path d="M24 6 L40 14 L40 34 L24 42 L8 34 L8 14 Z"></path>
              <path d="M8 14 L24 22 L40 14"></path>
              <path d="M24 22 L24 42"></path>
            </svg>
          </div>
          <div class="empty-title">Sélectionnez un relais</div>
          <div class="empty-text">
            Cliquez sur un point de la carte ou un élément de la liste pour afficher les détails et gérer le relais.
          </div>
        </div>
      </aside>
    }
  `,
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
