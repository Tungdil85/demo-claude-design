import { TestBed } from '@angular/core/testing';

import { RelayStatus } from '../../enums/relay-status.enum';
import { RelayPoint } from '../../models/relay-point.model';
import { RelayDetail } from './relay-detail';

function relay(over: Partial<RelayPoint> = {}): RelayPoint {
  return {
    id: 'PR-42', name: 'Tabac Foo', address: '1 rue', city: 'Paris', postal: '75001',
    status: RelayStatus.Open, capacity: 50, max: 100, hours: '08-18', phone: '0123',
    manager: 'M', lastActivity: 'il y a 4 min', weeklyVolume: 100,
    x: 0, y: 0, type: 'Tabac-Presse', openedSince: 'Mars 2021',
    rating: 4.5, weeklyTrend: [10, 20, 30],
    ...over,
  };
}

async function render(value: RelayPoint | null) {
  const fixture = TestBed.createComponent(RelayDetail);
  fixture.componentRef.setInput('relay', value);
  fixture.componentRef.setInput('parcels', []);
  fixture.detectChanges();
  await fixture.whenStable();
  return fixture;
}

describe('RelayDetail', () => {
  beforeEach(() =>
    TestBed.configureTestingModule({ imports: [RelayDetail] }).compileComponents(),
  );

  it('renders the empty state when relay is null', async () => {
    const f = await render(null);
    expect(f.nativeElement.querySelector('.detail-panel.empty')).not.toBeNull();
    expect(f.nativeElement.querySelector('.empty-title')?.textContent).toContain('Sélectionnez');
  });

  it('renders the relay name and id when a relay is provided', async () => {
    const f = await render(relay());
    expect(f.nativeElement.querySelector('.dp-name')?.textContent).toContain('Tabac Foo');
    expect(f.nativeElement.querySelector('.dp-id')?.textContent).toContain('PR-42');
  });

  it('shows "Fermer temporairement" for an open relay', async () => {
    const f = await render(relay({ status: RelayStatus.Open }));
    const buttons = [...f.nativeElement.querySelectorAll('.btn-contrast')].map((n: Element) => n.textContent?.trim());
    expect(buttons[0]).toContain('Fermer temporairement');
  });

  it('shows "Rouvrir" for a closed relay', async () => {
    const f = await render(relay({ status: RelayStatus.Closed }));
    const buttons = [...f.nativeElement.querySelectorAll('.btn-contrast')].map((n: Element) => n.textContent?.trim());
    expect(buttons[0]).toContain('Rouvrir');
  });

  it('emits close when the × button is clicked', async () => {
    const f = await render(relay());
    let called = false;
    f.componentInstance.close.subscribe(() => (called = true));

    (f.nativeElement.querySelector('.dp-close') as HTMLButtonElement).click();
    expect(called).toBe(true);
  });
});
