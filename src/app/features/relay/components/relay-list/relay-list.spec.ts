import { TestBed } from '@angular/core/testing';

import { RelayStatus } from '../../enums/relay-status.enum';
import { RelayPoint } from '../../models/relay-point.model';
import { RelayList } from './relay-list';

function relay(over: Partial<RelayPoint> = {}): RelayPoint {
  return {
    id: 'PR-1', name: 'Tabac Foo', address: '1 rue', city: 'Paris', postal: '75001',
    status: RelayStatus.Open, capacity: 50, max: 100, hours: '', phone: '',
    manager: '', lastActivity: '', weeklyVolume: 0, x: 0, y: 0,
    type: 'Tabac', openedSince: '', rating: 0, weeklyTrend: [],
    ...over,
  };
}

async function render(relays: RelayPoint[], selectedId: string | null = null) {
  const fixture = TestBed.createComponent(RelayList);
  fixture.componentRef.setInput('relays', relays);
  fixture.componentRef.setInput('selectedId', selectedId);
  fixture.detectChanges();
  await fixture.whenStable();
  return fixture;
}

describe('RelayList', () => {
  beforeEach(() =>
    TestBed.configureTestingModule({ imports: [RelayList] }).compileComponents(),
  );

  it('renders an empty-state row when the list is empty', async () => {
    const f = await render([]);
    expect(f.nativeElement.querySelector('.rl-empty-title')).not.toBeNull();
    expect(f.nativeElement.querySelectorAll('.rl-row')).toHaveLength(0);
  });

  it('renders one row per relay', async () => {
    const f = await render([relay({ id: 'A' }), relay({ id: 'B' })]);
    expect(f.nativeElement.querySelectorAll('.rl-row')).toHaveLength(2);
  });

  it('marks the selected row with the "selected" class', async () => {
    const f = await render([relay({ id: 'A' }), relay({ id: 'B' })], 'B');
    const rows = f.nativeElement.querySelectorAll('.rl-row');
    expect(rows[0].classList.contains('selected')).toBe(false);
    expect(rows[1].classList.contains('selected')).toBe(true);
  });

  it('emits select with the clicked relay', async () => {
    const r = relay({ id: 'CLICKED' });
    const f = await render([r]);
    let emitted: RelayPoint | undefined;
    f.componentInstance.select.subscribe((v) => (emitted = v));

    (f.nativeElement.querySelector('.rl-row') as HTMLElement).click();
    expect(emitted?.id).toBe('CLICKED');
  });
});
