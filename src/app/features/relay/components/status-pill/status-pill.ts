import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

import { RelayStatus } from '../../enums/relay-status.enum';

interface PillSpec {
  label: string;
  color: string;
  bg: string;
}

const PILLS: Record<RelayStatus, PillSpec> = {
  [RelayStatus.Open]: { label: 'Ouvert', color: '#003E3D', bg: '#e0f0ee' },
  [RelayStatus.Full]: { label: 'Saturé', color: '#ff9602', bg: '#fff3e0' },
  [RelayStatus.Closed]: { label: 'Fermé', color: '#810038', bg: '#fbe6ee' },
};

@Component({
  selector: 'app-status-pill',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <span
      class="status-pill"
      [class.lg]="large()"
      [style.color]="spec().color"
      [style.background]="spec().bg"
      [style.borderColor]="spec().color"
    >
      <i class="pill-dot" [style.background]="spec().color"></i>{{ spec().label }}
    </span>
  `,
  styleUrl: './status-pill.scss',
})
export class StatusPill {
  readonly status = input.required<RelayStatus>();
  readonly large = input(false);

  protected readonly spec = computed<PillSpec>(() => PILLS[this.status()]);
}
