import { TestBed } from '@angular/core/testing';

import { RelayStatus } from '../../enums/relay-status.enum';
import { RelayPoint } from '../../models/relay-point.model';
import { FranceMap } from './france-map';

function relay(over: Partial<RelayPoint> = {}): RelayPoint {
  return {
    id: 'PR-1', name: 'Foo', address: '', city: 'Paris', postal: '',
    status: RelayStatus.Open, capacity: 0, max: 100, hours: '', phone: '',
    manager: '', lastActivity: '', weeklyVolume: 0, x: 50, y: 50,
    type: '', openedSince: '', rating: 0, weeklyTrend: [],
    ...over,
  };
}

async function render(relays: RelayPoint[], selectedId: string | null = null) {
  const fixture = TestBed.createComponent(FranceMap);
  fixture.componentRef.setInput('relays', relays);
  fixture.componentRef.setInput('selectedId', selectedId);
  fixture.detectChanges();
  await fixture.whenStable();
  return fixture;
}

describe('FranceMap', () => {
  beforeEach(() =>
    TestBed.configureTestingModule({ imports: [FranceMap] }).compileComponents(),
  );

  it('shows the count of visible relays in the stats overlay', async () => {
    const f = await render([relay({ id: 'A' }), relay({ id: 'B' }), relay({ id: 'C' })]);
    expect(f.nativeElement.querySelector('.ms-value')?.textContent).toBe('3');
  });

  it('renders one marker group per relay', async () => {
    const f = await render([relay({ id: 'A' }), relay({ id: 'B' })]);
    // Each marker group contains a circle.marker-dot — one per relay.
    const dots = f.nativeElement.querySelectorAll('circle.marker-dot');
    expect(dots).toHaveLength(2);
  });

  it('emits hover with the relay id on marker enter, then null on leave', async () => {
    const f = await render([relay({ id: 'PR-X' })]);
    const events: (string | null)[] = [];
    f.componentInstance.hover.subscribe((v) => events.push(v));

    const group = f.nativeElement.querySelector('.france-svg g[style]') as SVGGElement;
    group.dispatchEvent(new MouseEvent('mouseenter'));
    group.dispatchEvent(new MouseEvent('mouseleave'));
    expect(events).toEqual(['PR-X', null]);
  });

  it('shows the city label for major cities', async () => {
    const f = await render([relay({ id: 'A', city: 'Paris' })]);
    const labels = [...f.nativeElement.querySelectorAll('.city-labels text')].map((n: Element) => n.textContent);
    expect(labels).toContain('Paris');
  });
});
