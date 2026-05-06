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
  templateUrl: './filters-bar.html',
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
