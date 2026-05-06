import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';

import { RelayStatus } from '../../enums/relay-status.enum';

export type RelayStatusFilter = RelayStatus | 'all';
export type RelaySort = 'name' | 'capacity' | 'activity' | 'volume';

interface StatusOption {
  id: RelayStatusFilter;
  label: string;
  color?: string;
}

@Component({
  selector: 'app-filters-bar',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="filters-bar">
      <div class="fb-segment">
        @for (s of statusOptions(); track s.id) {
          <button
            type="button"
            class="fb-seg"
            [class.active]="statusFilter() === s.id"
            (click)="statusFilterChange.emit(s.id)"
          >
            @if (s.color) { <i class="fb-dot" [style.background]="s.color"></i> }
            {{ s.label }}
          </button>
        }
      </div>
      <div class="fb-divider"></div>
      <div class="fb-field">
        <label for="city-filter">Ville</label>
        <select
          id="city-filter"
          [value]="cityFilter()"
          (change)="onCityChange($event)"
        >
          <option value="all">Toutes les villes</option>
          @for (c of cities(); track c) {
            <option [value]="c">{{ c }}</option>
          }
        </select>
      </div>
      <div class="fb-field">
        <label for="sort">Tri</label>
        <select
          id="sort"
          [value]="sortBy()"
          (change)="onSortChange($event)"
        >
          <option value="name">Nom (A→Z)</option>
          <option value="capacity">Capacité (% rempli)</option>
          <option value="activity">Dernière activité</option>
          <option value="volume">Volume hebdomadaire</option>
        </select>
      </div>
      <div class="fb-spacer"></div>
      <div class="fb-results">
        <span class="fb-count">{{ results() }}</span> relais affichés
        @if (filtersActive()) {
          <button type="button" class="fb-reset" (click)="reset.emit()">Réinitialiser</button>
        }
      </div>
    </div>
  `,
  styleUrl: './filters-bar.scss',
})
export class FiltersBar {
  readonly statusFilter = input.required<RelayStatusFilter>();
  readonly cityFilter = input.required<string>();
  readonly sortBy = input.required<RelaySort>();
  readonly cities = input.required<readonly string[]>();
  readonly results = input.required<number>();
  readonly total = input.required<number>();

  readonly statusFilterChange = output<RelayStatusFilter>();
  readonly cityFilterChange = output<string>();
  readonly sortByChange = output<RelaySort>();
  readonly reset = output<void>();

  protected readonly statusOptions = computed<StatusOption[]>(() => [
    { id: 'all', label: 'Tous' },
    { id: RelayStatus.Open, label: 'Ouverts', color: '#003E3D' },
    { id: RelayStatus.Full, label: 'Saturés', color: '#ff9602' },
    { id: RelayStatus.Closed, label: 'Fermés', color: '#810038' },
  ]);

  protected readonly filtersActive = computed(
    () => this.statusFilter() !== 'all' || this.cityFilter() !== 'all',
  );

  protected onCityChange(event: Event): void {
    this.cityFilterChange.emit((event.target as HTMLSelectElement).value);
  }

  protected onSortChange(event: Event): void {
    this.sortByChange.emit((event.target as HTMLSelectElement).value as RelaySort);
  }
}
