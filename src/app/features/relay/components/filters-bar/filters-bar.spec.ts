import { TestBed } from '@angular/core/testing';

import { RelayStatus } from '../../enums/relay-status.enum';
import { FiltersBar, RelaySort, RelayStatusFilter } from './filters-bar';

async function render(over: Partial<{
  statusFilter: RelayStatusFilter; cityFilter: string; sortBy: RelaySort;
  cities: readonly string[]; results: number; total: number;
}> = {}) {
  const fixture = TestBed.createComponent(FiltersBar);
  fixture.componentRef.setInput('statusFilter', over.statusFilter ?? 'all');
  fixture.componentRef.setInput('cityFilter', over.cityFilter ?? 'all');
  fixture.componentRef.setInput('sortBy', over.sortBy ?? 'name');
  fixture.componentRef.setInput('cities', over.cities ?? ['Paris', 'Lyon']);
  fixture.componentRef.setInput('results', over.results ?? 10);
  fixture.componentRef.setInput('total', over.total ?? 15);
  fixture.detectChanges();
  await fixture.whenStable();
  return fixture;
}

describe('FiltersBar', () => {
  beforeEach(() =>
    TestBed.configureTestingModule({ imports: [FiltersBar] }).compileComponents(),
  );

  it('emits statusFilterChange when a segment is clicked', async () => {
    const fixture = await render();
    let emitted: RelayStatusFilter | undefined;
    fixture.componentInstance.statusFilterChange.subscribe((v) => (emitted = v));

    const segs = fixture.nativeElement.querySelectorAll('.fb-seg') as NodeListOf<HTMLButtonElement>;
    segs[1]?.click(); // "Ouverts"
    expect(emitted).toBe(RelayStatus.Open);
  });

  it('emits cityFilterChange when the city select changes', async () => {
    const fixture = await render();
    let emitted: string | undefined;
    fixture.componentInstance.cityFilterChange.subscribe((v) => (emitted = v));

    const select = fixture.nativeElement.querySelector('#city-filter') as HTMLSelectElement;
    select.value = 'Paris';
    select.dispatchEvent(new Event('change'));
    expect(emitted).toBe('Paris');
  });

  it('emits sortByChange casted to RelaySort', async () => {
    const fixture = await render();
    let emitted: RelaySort | undefined;
    fixture.componentInstance.sortByChange.subscribe((v) => (emitted = v));

    const select = fixture.nativeElement.querySelector('#sort') as HTMLSelectElement;
    select.value = 'volume';
    select.dispatchEvent(new Event('change'));
    expect(emitted).toBe('volume');
  });

  it('shows the reset link only when filters are active', async () => {
    const inactive = await render({ statusFilter: 'all', cityFilter: 'all' });
    expect(inactive.nativeElement.querySelector('.fb-reset')).toBeNull();

    const active = await render({ statusFilter: RelayStatus.Open, cityFilter: 'all' });
    expect(active.nativeElement.querySelector('.fb-reset')).not.toBeNull();
  });

  it('emits reset when the reset link is clicked', async () => {
    const fixture = await render({ statusFilter: RelayStatus.Open });
    let called = false;
    fixture.componentInstance.reset.subscribe(() => (called = true));

    (fixture.nativeElement.querySelector('.fb-reset') as HTMLButtonElement).click();
    expect(called).toBe(true);
  });
});
