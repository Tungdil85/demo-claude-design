import { TestBed } from '@angular/core/testing';
import { firstValueFrom, of } from 'rxjs';

import { RelayGateway } from './relay.gateway';
import { RelayService } from './relay.service';
import { RelayStatus } from './enums/relay-status.enum';
import { ParcelSize } from './enums/parcel-size.enum';
import { RecentParcelDto, RelayPointDto } from './dto/relay-point.dto';

describe('RelayService', () => {
  let service: RelayService;
  let gateway: { list: ReturnType<typeof vi.fn>; recentParcels: ReturnType<typeof vi.fn> };

  beforeEach(() => {
    gateway = {
      list: vi.fn(),
      recentParcels: vi.fn(),
    };
    TestBed.configureTestingModule({
      providers: [{ provide: RelayGateway, useValue: gateway }],
    });
    service = TestBed.inject(RelayService);
  });

  it('runs DTOs through the mapper to produce RelayPoint models', async () => {
    const dto: RelayPointDto = {
      id: 'PR-1', name: 'A', address: '', city: '', postal: '',
      status: 'full', capacity: 1, max: 1, hours: '', phone: '',
      manager: '', lastActivity: '', weeklyVolume: 0, x: 0, y: 0,
      type: '', openedSince: '', rating: 0, weeklyTrend: [],
    };
    gateway.list.mockReturnValue(of([dto]));

    const list = await firstValueFrom(service.list());
    expect(list).toHaveLength(1);
    expect(list[0]?.status).toBe(RelayStatus.Full);
  });

  it('runs parcel DTOs through the mapper', async () => {
    const dto: RecentParcelDto = {
      id: 'CA1', recipient: 'M.', status: 'À retirer', arrived: 'now', size: 'gros',
    };
    gateway.recentParcels.mockReturnValue(of([dto]));

    const parcels = await firstValueFrom(service.recentParcels('PR-1'));
    expect(parcels[0]?.size).toBe(ParcelSize.Gros);
    expect(gateway.recentParcels).toHaveBeenCalledWith('PR-1');
  });
});
