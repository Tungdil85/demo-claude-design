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
  templateUrl: './france-map.html',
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
