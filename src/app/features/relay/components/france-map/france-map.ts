import { ChangeDetectionStrategy, Component, computed, input, output, signal } from '@angular/core';

import { RelayStatus } from '../../enums/relay-status.enum';
import { RelayPoint } from '../../models/relay-point.model';

interface MarkerVm {
  relay: RelayPoint;
  color: string;
  isSelected: boolean;
  isHovered: boolean;
  ringRadius: number;
  outerRadius: number;
  outerStroke: number;
  showSelectionRing: boolean;
}

interface LabelVm {
  city: string;
  x: number;
  y: number;
}

interface TooltipVm {
  relay: RelayPoint;
  x: number;
  y: number;
}

// Hand-traced France silhouette in 0..100 SVG coordinates (kept verbatim from
// the design prototype — replacing it with real geo data would diverge from
// the agreed look).
const FRANCE_PATH =
  'M 28,8 L 38,5 L 48,4 L 56,6 L 62,9 L 68,12 L 74,14 L 82,16 L 88,22 L 90,30 L 88,38 L 86,46 L 88,52 L 92,58 L 92,66 L 88,72 L 82,76 L 76,82 L 70,86 L 64,89 L 56,90 L 50,88 L 44,86 L 38,84 L 32,82 L 26,78 L 22,72 L 18,66 L 14,58 L 12,50 L 12,42 L 14,34 L 16,26 L 20,18 L 24,12 Z';

const LABELLED_CITIES = new Set([
  'Paris',
  'Lyon',
  'Marseille',
  'Bordeaux',
  'Lille',
  'Toulouse',
  'Nantes',
  'Strasbourg',
  'Nice',
  'Rennes',
]);

function statusColor(s: RelayStatus): string {
  switch (s) {
    case RelayStatus.Open:
      return '#003E3D';
    case RelayStatus.Full:
      return '#ff9602';
    case RelayStatus.Closed:
      return '#810038';
  }
}

@Component({
  selector: 'app-france-map',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="map-frame">
      <div class="map-header">
        <div class="map-title-row">
          <div class="map-title">Carte des relais · France</div>
          <div class="map-legend">
            <span class="lg"><i class="dot" style="background:#003E3D"></i>Ouvert</span>
            <span class="lg"><i class="dot" style="background:#ff9602"></i>Saturé</span>
            <span class="lg"><i class="dot" style="background:#810038"></i>Fermé</span>
          </div>
        </div>
        <div class="map-controls">
          <button type="button" class="map-ctrl" aria-label="Zoom avant">+</button>
          <button type="button" class="map-ctrl" aria-label="Zoom arrière">−</button>
          <button type="button" class="map-ctrl small-text">Recentrer</button>
        </div>
      </div>

      <div class="map-canvas">
        <svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid meet" class="france-svg">
          <defs>
            <pattern id="grid" width="4" height="4" patternUnits="userSpaceOnUse">
              <path d="M 4 0 L 0 0 0 4" fill="none" stroke="#e8e2f4" stroke-width="0.15"></path>
            </pattern>
            <radialGradient id="france-fill" cx="50%" cy="40%">
              <stop offset="0%" stop-color="#f5efff"></stop>
              <stop offset="100%" stop-color="#ece4fd"></stop>
            </radialGradient>
            <filter id="marker-shadow" x="-50%" y="-50%" width="200%" height="200%">
              <feDropShadow dx="0" dy="0.3" stdDeviation="0.4" flood-color="#450c69" flood-opacity="0.35"></feDropShadow>
            </filter>
          </defs>

          <rect width="100" height="100" fill="url(#grid)"></rect>

          <path [attr.d]="francePath" fill="url(#france-fill)" stroke="#450c69" stroke-width="0.4" stroke-linejoin="round"></path>

          <g opacity="0.25" stroke="#AB79FF" stroke-width="0.15" fill="none">
            <path d="M 50,28 Q 60,45 56,84"></path>
            <path d="M 25,51 Q 50,55 81,84"></path>
          </g>

          <g class="city-labels">
            @for (l of labels(); track l.city) {
              <text [attr.x]="l.x" [attr.y]="l.y" font-size="2" fill="#7f7f7f" font-weight="500">{{ l.city }}</text>
            }
          </g>

          @for (m of markers(); track m.relay.id) {
            <g
              (click)="select.emit(m.relay)"
              (mouseenter)="onMarkerEnter(m.relay)"
              (mouseleave)="onMarkerLeave()"
              style="cursor: pointer"
            >
              @if (m.showSelectionRing) {
                <circle [attr.cx]="m.relay.x" [attr.cy]="m.relay.y" r="3.5" [attr.fill]="m.color" opacity="0.18">
                  <animate attributeName="r" values="2.5;4.5;2.5" dur="2s" repeatCount="indefinite"></animate>
                </circle>
              }
              <circle
                [attr.cx]="m.relay.x"
                [attr.cy]="m.relay.y"
                [attr.r]="m.outerRadius"
                [attr.fill]="m.color"
                stroke="#fff"
                [attr.stroke-width]="m.outerStroke"
                filter="url(#marker-shadow)"
                class="marker-dot"
              ></circle>
              @if (m.isSelected) {
                <circle [attr.cx]="m.relay.x" [attr.cy]="m.relay.y" [attr.r]="m.ringRadius" fill="none" [attr.stroke]="m.color" stroke-width="0.3"></circle>
              }
            </g>
          }
        </svg>

        @let tt = tooltip();
        @if (tt) {
          <div class="map-tooltip" [style.left.%]="tt.x" [style.top.%]="tt.y">
            <div class="tt-name">{{ tt.relay.name }}</div>
            <div class="tt-meta">{{ tt.relay.city }} · {{ tt.relay.capacity }}/{{ tt.relay.max }} colis</div>
          </div>
        }

        <div class="map-stats">
          <div class="map-stat">
            <span class="ms-label">Relais visibles</span>
            <span class="ms-value">{{ relays().length }}</span>
          </div>
        </div>
      </div>
    </div>
  `,
  styleUrl: './france-map.scss',
})
export class FranceMap {
  readonly relays = input.required<readonly RelayPoint[]>();
  readonly selectedId = input<string | null>(null);
  readonly hoveredId = input<string | null>(null);

  readonly select = output<RelayPoint>();
  readonly hover = output<string | null>();

  protected readonly francePath = FRANCE_PATH;
  private readonly tooltipRelay = signal<RelayPoint | null>(null);

  protected readonly markers = computed<MarkerVm[]>(() => {
    const selectedId = this.selectedId();
    const hoveredId = this.hoveredId();
    return this.relays().map((relay) => {
      const isSelected = selectedId === relay.id;
      const isHovered = hoveredId === relay.id;
      return {
        relay,
        color: statusColor(relay.status),
        isSelected,
        isHovered,
        ringRadius: 2.4,
        outerRadius: isSelected ? 1.6 : 1.1,
        outerStroke: isSelected ? 0.5 : 0.35,
        showSelectionRing: isSelected || isHovered,
      };
    });
  });

  protected readonly labels = computed<LabelVm[]>(() => {
    const seen = new Set<string>();
    const out: LabelVm[] = [];
    for (const r of this.relays()) {
      if (!LABELLED_CITIES.has(r.city) || seen.has(r.city)) continue;
      seen.add(r.city);
      out.push({ city: r.city, x: r.x + 2, y: r.y - 1.8 });
    }
    return out;
  });

  protected readonly tooltip = computed<TooltipVm | null>(() => {
    const r = this.tooltipRelay();
    return r ? { relay: r, x: r.x, y: r.y } : null;
  });

  protected onMarkerEnter(relay: RelayPoint): void {
    this.hover.emit(relay.id);
    this.tooltipRelay.set(relay);
  }

  protected onMarkerLeave(): void {
    this.hover.emit(null);
    this.tooltipRelay.set(null);
  }
}
