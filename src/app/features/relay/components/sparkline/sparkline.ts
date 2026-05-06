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
  templateUrl: './sparkline.html',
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
