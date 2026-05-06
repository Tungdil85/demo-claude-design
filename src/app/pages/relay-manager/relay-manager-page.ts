import { ChangeDetectionStrategy, Component, computed, effect, inject, signal } from '@angular/core';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { of, switchMap } from 'rxjs';

import {
  FiltersBar,
  FranceMap,
  KpiCards,
  RelayDetail,
  RelayList,
  RelayPoint,
  RelayService,
  RelaySort,
  RelayStatusFilter,
} from '@features/relay';

import { Sidebar } from '../../components/sidebar/sidebar';
import { Topbar } from '../../components/topbar/topbar';

@Component({
  selector: 'app-relay-manager-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Sidebar, Topbar, KpiCards, FiltersBar, RelayList, FranceMap, RelayDetail],
  template: `
    <div class="app-shell">
      <app-sidebar active="relays" />
      <main class="main">
        <app-topbar
          title="Points relais"
          breadcrumb="Logistique"
          breadcrumbLeaf="Réseau"
          searchPlaceholder="Rechercher par nom, ville, ID, code postal…"
          [search]="search()"
          (searchChange)="search.set($event)"
        />
        <div class="main-scroll">
          <app-kpi-cards [relays]="relays()" />
          <app-filters-bar
            [statusFilter]="statusFilter()"
            [cityFilter]="cityFilter()"
            [sortBy]="sortBy()"
            [cities]="cities()"
            [results]="filtered().length"
            [total]="relays().length"
            (statusFilterChange)="statusFilter.set($event)"
            (cityFilterChange)="cityFilter.set($event)"
            (sortByChange)="sortBy.set($event)"
            (reset)="resetFilters()"
          />
          <div class="workspace">
            <app-relay-list
              [relays]="filtered()"
              [selectedId]="selectedId()"
              [hoveredId]="hoveredId()"
              (select)="selectedId.set($event.id)"
              (hover)="hoveredId.set($event)"
            />
            <app-france-map
              [relays]="filtered()"
              [selectedId]="selectedId()"
              [hoveredId]="hoveredId()"
              (select)="selectedId.set($event.id)"
              (hover)="hoveredId.set($event)"
            />
            <app-relay-detail
              [relay]="selectedRelay()"
              [parcels]="parcels()"
              (close)="selectedId.set(null)"
            />
          </div>
        </div>
      </main>
    </div>
  `,
  styleUrl: './relay-manager-page.scss',
})
export class RelayManagerPage {
  private readonly relayService = inject(RelayService);

  protected readonly search = signal('');
  protected readonly statusFilter = signal<RelayStatusFilter>('all');
  protected readonly cityFilter = signal<string>('all');
  protected readonly sortBy = signal<RelaySort>('name');
  protected readonly selectedId = signal<string | null>(null);
  protected readonly hoveredId = signal<string | null>(null);

  protected readonly relays = toSignal(this.relayService.list(), { initialValue: [] as RelayPoint[] });

  protected readonly cities = computed(() =>
    [...new Set(this.relays().map((r) => r.city))].sort((a, b) => a.localeCompare(b)),
  );

  protected readonly filtered = computed(() => {
    const status = this.statusFilter();
    const city = this.cityFilter();
    const q = this.search().trim().toLowerCase();
    const sortBy = this.sortBy();

    const list = this.relays().filter((r) => {
      if (status !== 'all' && r.status !== status) return false;
      if (city !== 'all' && r.city !== city) return false;
      if (q && !`${r.name} ${r.address} ${r.city} ${r.postal} ${r.id}`.toLowerCase().includes(q)) return false;
      return true;
    });

    return [...list].sort((a, b) => {
      switch (sortBy) {
        case 'name':
          return a.name.localeCompare(b.name);
        case 'capacity':
          return b.capacity / b.max - a.capacity / a.max;
        case 'activity':
          return activityRank(a.lastActivity) - activityRank(b.lastActivity);
        case 'volume':
          return b.weeklyVolume - a.weeklyVolume;
      }
    });
  });

  protected readonly selectedRelay = computed<RelayPoint | null>(() => {
    const id = this.selectedId();
    if (!id) return null;
    return this.relays().find((r) => r.id === id) ?? null;
  });

  protected readonly parcels = toSignal(
    toObservable(this.selectedId).pipe(
      switchMap((id) => (id ? this.relayService.recentParcels(id) : of([]))),
    ),
    { initialValue: [] },
  );

  constructor() {
    effect(() => {
      const list = this.relays();
      if (!this.selectedId() && list.length > 0) {
        this.selectedId.set(list[0]!.id);
      }
    });
  }

  protected resetFilters(): void {
    this.statusFilter.set('all');
    this.cityFilter.set('all');
    this.search.set('');
  }
}

function activityRank(label: string): number {
  if (label.includes('min')) return 0;
  if (label.includes('h')) return 1;
  return 2;
}
