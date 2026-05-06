import { TestBed } from '@angular/core/testing';

import { RelayStatus } from '../../enums/relay-status.enum';
import { RelayPoint } from '../../models/relay-point.model';
import { KpiCards } from './kpi-cards';

function relay(over: Partial<RelayPoint>): RelayPoint {
  return {
    id: 'PR-X', name: 'X', address: '', city: '', postal: '',
    status: RelayStatus.Open, capacity: 0, max: 100, hours: '', phone: '',
    manager: '', lastActivity: '', weeklyVolume: 0, x: 0, y: 0,
    type: '', openedSince: '', rating: 0, weeklyTrend: [],
    ...over,
  };
}

async function render(relays: RelayPoint[]) {
  const fixture = TestBed.createComponent(KpiCards);
  fixture.componentRef.setInput('relays', relays);
  fixture.detectChanges();
  await fixture.whenStable();
  return fixture.nativeElement as HTMLElement;
}

describe('KpiCards', () => {
  beforeEach(() =>
    TestBed.configureTestingModule({ imports: [KpiCards] }).compileComponents(),
  );

  it('renders five cards', async () => {
    const host = await render([]);
    expect(host.querySelectorAll('.kpi-card')).toHaveLength(5);
  });

  it('counts open / full / closed relays from the input', async () => {
    const list = [
      relay({ id: 'A', status: RelayStatus.Open }),
      relay({ id: 'B', status: RelayStatus.Open }),
      relay({ id: 'C', status: RelayStatus.Full }),
      relay({ id: 'D', status: RelayStatus.Closed }),
    ];
    const host = await render(list);
    const values = [...host.querySelectorAll('.kpi-value')].map((n) => n.textContent?.trim());
    expect(values[0]).toBe('4'); // total
    expect(values[1]).toBe('2'); // open
    expect(values[2]).toBe('1'); // full
    expect(values[3]).toBe('1'); // closed
  });

  it('computes the average fill rate as a percentage', async () => {
    const list = [
      relay({ capacity: 50, max: 100 }),
      relay({ capacity: 30, max: 100 }),
    ];
    const host = await render(list);
    const values = [...host.querySelectorAll('.kpi-value')].map((n) => n.textContent?.trim());
    expect(values[4]).toBe('40%'); // 80 / 200
  });
});
