import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';

@Component({
  selector: 'app-topbar',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './topbar.html',
  styleUrl: './topbar.scss',
})
export class Topbar {
  readonly title = input.required<string>();
  readonly breadcrumb = input<string>('');
  readonly breadcrumbLeaf = input<string>('');
  readonly search = input<string>('');
  readonly searchPlaceholder = input<string>('Rechercher…');

  readonly searchChange = output<string>();

  protected onInput(event: Event): void {
    this.searchChange.emit((event.target as HTMLInputElement).value);
  }
}
