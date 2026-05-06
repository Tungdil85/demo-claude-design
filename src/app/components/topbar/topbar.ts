import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';

@Component({
  selector: 'app-topbar',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <header class="topbar">
      <div class="tb-left">
        <h1 class="tb-title">{{ title() }}</h1>
        <span class="tb-breadcrumb">
          {{ breadcrumb() }}
          <span class="tb-bc-sep">/</span>
          {{ breadcrumbLeaf() }}
        </span>
      </div>
      <div class="tb-search">
        <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="#7f7f7f" stroke-width="1.6">
          <circle cx="7" cy="7" r="5"></circle>
          <path d="M11 11 L15 15"></path>
        </svg>
        <input
          type="text"
          [placeholder]="searchPlaceholder()"
          [value]="search()"
          (input)="onInput($event)"
          aria-label="Recherche"
        />
        @if (search()) {
          <button type="button" class="tb-clear" (click)="searchChange.emit('')" aria-label="Effacer">×</button>
        }
      </div>
      <div class="tb-actions">
        <button type="button" class="btn btn-ghost">
          <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6">
            <path d="M2 4 L14 4 M4 8 L12 8 M6 12 L10 12"></path>
          </svg>
          Exporter
        </button>
        <button type="button" class="btn btn-primary">
          <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8">
            <path d="M8 2 L8 14 M2 8 L14 8"></path>
          </svg>
          Nouveau relais
        </button>
      </div>
    </header>
  `,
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
