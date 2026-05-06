import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

@Component({
  selector: 'app-capacity-bar',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="capacity-bar">
      <div class="cap-fill" [style.width.%]="pct()" [style.background]="color()"></div>
      <div class="cap-marker" style="left: 80%"></div>
    </div>
  `,
  styleUrl: './capacity-bar.scss',
})
export class CapacityBar {
  readonly value = input.required<number>();
  readonly max = input.required<number>();

  protected readonly pct = computed(() => {
    const max = this.max();
    return max > 0 ? Math.min(100, (this.value() / max) * 100) : 0;
  });

  protected readonly color = computed(() => {
    const p = this.pct();
    if (p >= 95) return '#810038';
    if (p >= 80) return '#ff9602';
    return '#003E3D';
  });
}
