import { TestBed } from '@angular/core/testing';
import { firstValueFrom } from 'rxjs';

import { RelayGateway } from './relay.gateway';
import { RELAY_POINTS_MOCK } from './dto/relay-mock-data';

describe('RelayGateway', () => {
  let gateway: RelayGateway;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    gateway = TestBed.inject(RelayGateway);
  });

  it('returns the full mock relay list', async () => {
    const list = await firstValueFrom(gateway.list());
    expect(list).toHaveLength(RELAY_POINTS_MOCK.length);
    expect(list[0]?.id).toBe('PR-0142');
  });

  it('returns recent parcels for a known relay', async () => {
    const parcels = await firstValueFrom(gateway.recentParcels('PR-0142'));
    expect(parcels.length).toBeGreaterThan(0);
    expect(parcels[0]?.id).toMatch(/^CA/);
  });

  it('returns an empty array for an unknown relay', async () => {
    const parcels = await firstValueFrom(gateway.recentParcels('PR-NOPE'));
    expect(parcels).toEqual([]);
  });
});
