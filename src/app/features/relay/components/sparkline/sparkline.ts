import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

interface Plot {
  polyline: string;
  area: string;
  points: { x: number; y: number }[];
}

const W = 200;
const H = 48;

@Component({
  selector: 'app-sparkline',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (empty()) {
      <div class="sparkline-empty">Aucune activité</div>
    } @else {
      <svg
        class="sparkline"
        [attr.viewBox]="'0 0 ' + W + ' ' + H"
        preserveAspectRatio="none"
      >
        <polygon [attr.points]="plot().area" [attr.fill]="color()" opacity="0.12"></polygon>
        <polyline [attr.points]="plot().polyline" fill="none" [attr.stroke]="color()" stroke-width="1.5"></polyline>
        @for (p of plot().points; track $index) {
          <circle [attr.cx]="p.x" [attr.cy]="p.y" r="1.8" [attr.fill]="color()"></circle>
        }
      </svg>
    }
  `,
  styleUrl: './sparkline.scss',
})
export class Sparkline {
  readonly data = input.required<readonly number[]>();
  readonly color = input<string>('#AB79FF');

  protected readonly W = W;
  protected readonly H = H;

  protected readonly empty = computed(() => {
    const d = this.data();
    return !d.length || d.every((v) => v === 0);
  });

  protected readonly plot = computed<Plot>(() => {
    const d = this.data();
    const max = Math.max(...d, 1);
    const step = W / (d.length - 1);
    const points = d.map((v, i) => ({ x: i * step, y: H - (v / max) * (H - 4) - 2 }));
    const polyline = points.map((p) => `${p.x},${p.y}`).join(' ');
    const area = `0,${H} ${polyline} ${W},${H}`;
    return { polyline, area, points };
  });
}
